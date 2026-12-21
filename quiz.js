// ==================== 题库与考试模块（学生端只答题，老师端导入/编辑） ====================
// 1. 题库使用全局 localStorage（key: harmony_question_bank），不分学生、老师端共享；
// 2. 学生答题结果按用户隔离（key: harmony_quiz_records_学校|班级|姓名）；
// 3. 依赖 app.js 的全局 pageManager / appState / textbookChapters。

const Quiz = (function () {
    const BANK_KEY = 'harmony_question_bank';
    const BANK_VER_KEY = 'harmony_question_bank_version';   // 本机题库已同步到的发布版本号
    const BANK_DIRTY_KEY = 'harmony_question_bank_dirty';   // '1' = 本机有尚未导出到 bank-data.js 的修改
    const BANK_PATCH_KEY = 'harmony_question_bank_patch_v1'; // 轻量增量补丁：只存本地修改，避免整库 4.7MB 撑爆 localStorage
    const RECORD_PREFIX = 'harmony_quiz_records_';
    const DRAFT_PREFIX = 'harmony_quiz_draft_';
    const TYPES = { choice: '选择题', judge: '判断题', link: '连接题', analysis: '分析题', harmonize: '配和声' };

    let bank = [];            // 题库数组（按需累积已加载章节的题目）
    let manageChapter = 4;    // 管理页当前章节
    let session = null;       // 答题会话 { chapterId, questions, index, answers, submitted }
    let editState = null;     // 编辑弹窗状态 { id, imageDataUrl, judgeAnswer, xmlText, autoKey }
    let xmlRenderSeq = 0;     // 学生端谱例异步渲染序号（切题时丢弃过期结果）
    let bankIndex = null;         // 章节索引 { version, chapters:[{id,count}] }
    let loadedChapters = {};      // 已加载章节 id -> true
    let publishedBaseline = [];   // 发布基线（所有已加载章节的原始题目，供增量补丁对比）

    // ==================== 工具 ====================
    function escapeHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function genId() {
        return 'q' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    }
    function chapters() {
        return (typeof textbookChapters !== 'undefined') ? textbookChapters : [];
    }
    function chapterTitle(id) {
        const ch = chapters().find(c => Number(c.id) === Number(id));
        return ch ? ch.title : ('第' + id + '章');
    }
    function $(id) { return document.getElementById(id); }
    function recordKey() {
        const ui = (typeof appState !== 'undefined' && appState.userInfo) ? appState.userInfo : {};
        const parts = [ui.school, ui.majorClass, ui.name].map(s => (s || '').trim());
        return parts.every(p => p) ? (RECORD_PREFIX + parts.join('|')) : '';
    }
    // ==================== 考试作答暂存（防刷新/关闭浏览器丢失） ====================
    function quizDraftKey() {
        const rk = recordKey();
        return rk ? (DRAFT_PREFIX + rk.slice(RECORD_PREFIX.length)) : (DRAFT_PREFIX + 'anon');
    }
    function quizSaveDraft() {
        if (!session || session.submitted) return;
        try {
            localStorage.setItem(quizDraftKey(), JSON.stringify({
                chapterId: session.chapterId,
                index: session.index,
                answers: session.answers || {},
                savedAt: Date.now()
            }));
        } catch (e) { /* 存储不可用时静默降级 */ }
    }
    function quizReadDraft() {
        try {
            const raw = localStorage.getItem(quizDraftKey());
            if (!raw) return null;
            const d = JSON.parse(raw);
            if (!d || typeof d !== 'object') return null;
            if (!d.chapterId) return null;
            return d;
        } catch (e) { return null; }
    }
    function quizClearDraft() {
        try { localStorage.removeItem(quizDraftKey()); } catch (e) { }
    }

    // ==================== 存储 ====================
    // 题库版本号：导出时写进 bank-data.js（window.__BANK_DATA_VERSION__）。
    // 学生端开页时若发现发布版本与本机记录不同（且本机没有未导出的修改），
    // 就自动改用发布题库——只动题库，不碰学习进度和答题成绩。
    function bankStamp() {
        const d = new Date(), p = n => String(n).padStart(2, '0');
        return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes());
    }
    // ==================== 题库本地增量补丁（避免整库写入 localStorage 超配额） ====================
    function readBankPatch() {
        try {
            const raw = localStorage.getItem(BANK_PATCH_KEY);
            if (!raw) return null;
            const p = JSON.parse(raw);
            if (!p || typeof p !== 'object') return null;
            return p;
        } catch (e) { return null; }
    }
    function bankPatchHasChanges(patch) {
        if (!patch) return false;
        return (patch.updated && Object.keys(patch.updated).length > 0)
            || (Array.isArray(patch.added) && patch.added.length > 0)
            || (Array.isArray(patch.deleted) && patch.deleted.length > 0);
    }
    function cloneBankArray(arr) {
        try { if (typeof structuredClone === 'function') return structuredClone(arr || []); } catch (e) { }
        return JSON.parse(JSON.stringify(arr || []));
    }
    function applyBankPatch(fileBank, patch) {
        // 深拷贝发布题库，避免后续编辑直接改到 window.__BANK_DATA__ 基线（否则无法正确计算增量补丁）
        let arr = cloneBankArray(fileBank || []);
        if (patch && patch.updated && typeof patch.updated === 'object') {
            Object.keys(patch.updated).forEach(id => {
                const diff = patch.updated[id];
                if (!diff || typeof diff !== 'object') return;
                const idx = arr.findIndex(q => q && q.id === id);
                if (idx >= 0) arr[idx] = Object.assign({}, arr[idx], diff);
            });
        }
        if (patch && Array.isArray(patch.deleted) && patch.deleted.length) {
            const del = new Set(patch.deleted);
            arr = arr.filter(q => q && !del.has(q.id));
        }
        if (patch && Array.isArray(patch.added)) {
            patch.added.forEach(q => {
                if (!q || !q.id) return;
                const idx = arr.findIndex(x => x && x.id === q.id);
                if (idx >= 0) arr[idx] = Object.assign({}, q);
                else arr.push(Object.assign({}, q));
            });
        }
        return arr;
    }
    function buildBankPatch() {
        const base = publishedBaseline.length ? publishedBaseline : bank;
        const baseMap = new Map(base.map(q => [q.id, q]));
        const curIds = new Set(bank.map(q => q && q.id));
        const updated = {}, added = [], deleted = [];
        base.forEach(q => { if (q && q.id && !curIds.has(q.id)) deleted.push(q.id); });
        bank.forEach(q => {
            if (!q || !q.id) return;
            const b = baseMap.get(q.id);
            if (!b) { added.push(q); return; }
            if (q === b) return;
            const diff = {};
            let changed = false;
            const keys = new Set(Object.keys(b).concat(Object.keys(q)));
            keys.forEach(k => {
                const bv = b[k], qv = q[k];
                if (bv === qv) return;
                if ((typeof bv === 'object' && bv !== null) || (typeof qv === 'object' && qv !== null)) {
                    try { if (JSON.stringify(bv) === JSON.stringify(qv)) return; } catch (e) { }
                }
                diff[k] = qv;
                changed = true;
            });
            if (changed) updated[q.id] = diff;
        });
        return {
            baseVersion: (bankIndex && bankIndex.version) || (typeof window.__BANK_DATA_VERSION__ === 'string' ? window.__BANK_DATA_VERSION__ : ''),
            updated: updated, added: added, deleted: deleted
        };
    }
    // 动态加载一个脚本（用于按章节懒加载题库文件）
    function injectScript(src, onload, onerror) {
        const s = document.createElement('script');
        s.src = src;
        s.async = false;
        s.onload = onload || function () { };
        s.onerror = onerror || function () { };
        document.head.appendChild(s);
    }

    // 把加载到的题目合并进 bank（按 id 去重）
    function mergeQuestions(arr) {
        if (!Array.isArray(arr)) return;
        const ids = new Set(bank.map(q => q && q.id));
        arr.forEach(q => { if (q && q.id && !ids.has(q.id)) { bank.push(q); ids.add(q.id); } });
    }

    // 只加载极小的章节索引（版本号 + 各章题目数），用于列出「综合考试」的章节清单
    function loadBankIndex(onReady) {
        if (bankIndex) { if (onReady) onReady(); return; }
        if (window.__BANK_INDEX__ && Array.isArray(window.__BANK_INDEX__.chapters)) {
            bankIndex = window.__BANK_INDEX__;
            if (onReady) onReady();
            return;
        }
        const ver = (typeof window.__BANK_DATA_VERSION__ === 'string') ? window.__BANK_DATA_VERSION__ : '';
        injectScript('bank-index.js?v=' + ver, () => {
            bankIndex = (window.__BANK_INDEX__ && Array.isArray(window.__BANK_INDEX__.chapters))
                ? window.__BANK_INDEX__ : { version: '', chapters: [] };
            if (onReady) onReady();
        }, () => {
            bankIndex = { version: '', chapters: [] };
            if (onReady) onReady();
        });
    }

    // 按需加载某一章的题目（没点过的章节不会下载）
    function ensureChapterLoaded(chapterId, onReady) {
        if (loadedChapters[chapterId]) { if (onReady) onReady(); return; }
        const ver = (bankIndex && bankIndex.version)
            || (typeof window.__BANK_DATA_VERSION__ === 'string' ? window.__BANK_DATA_VERSION__ : '');
        const key = '__BANK_DATA_CH' + chapterId + '__';
        const finish = () => {
            if (Array.isArray(window[key])) mergeQuestions(window[key]);
            loadedChapters[chapterId] = true;
            if (onReady) onReady();
        };
        injectScript('bank-ch' + chapterId + '.js?v=' + ver, finish, finish);
    }

    // 加载全部章节（教师管理 / 组卷用），并应用本机未导出的增量补丁
    function loadBank(onReady) {
        loadBankIndex(() => {
            const ids = (bankIndex.chapters || []).map(c => String(c.id));
            let i = 0;
            const next = () => {
                if (i >= ids.length) {
                    publishedBaseline = cloneBankArray(bank);
                    const patch = readBankPatch();
                    if (bankPatchHasChanges(patch)) bank = applyBankPatch(bank, patch);
                    if (onReady) onReady();
                    return;
                }
                ensureChapterLoaded(ids[i++], next);
            };
            next();
        });
    }

    function saveBank() {
        try {
            const patch = buildBankPatch();
            if (bankPatchHasChanges(patch)) {
                localStorage.setItem(BANK_PATCH_KEY, JSON.stringify(patch));
                localStorage.setItem(BANK_DIRTY_KEY, '1');
            } else {
                localStorage.removeItem(BANK_PATCH_KEY);
                localStorage.removeItem(BANK_DIRTY_KEY);
            }
            // 清理旧版整库缓存（约 4.7MB），释放 localStorage 配额
            localStorage.removeItem(BANK_KEY);
            return true;
        } catch (e) {
            console.error('题库保存失败：', e);
            alert('题库保存失败：本机存储空间不足。\n\n当前修改仍在页面内存中，请立即点击「📤 导出题库文件」保存到文件，或清理浏览器存储后重试。');
            return false;
        }
    }
    // 清除本机题库缓存（学生自助修复"题库不更新"）：只删题库相关键，不动进度与成绩
    function clearLocalBank() {
        if (!confirm('将清除本机保存的题库缓存（只删除题库，不影响学习进度和答题成绩）。\n\n清除后会重新加载服务器上的最新题库，确定继续？')) return;
        try {
            localStorage.removeItem(BANK_KEY);
            localStorage.removeItem(BANK_VER_KEY);
            localStorage.removeItem(BANK_DIRTY_KEY);
            localStorage.removeItem(BANK_PATCH_KEY);
        } catch (e) { }
        location.replace(location.pathname + '?fresh=' + Date.now());
    }

    // 导出题库为 bank-data.js（老师提交到代码库后，学生端即可加载到最新题库）
    function exportBankFile() {
        if (!bank.length) { alert('题库为空，无法导出'); return; }
        const ver = bankStamp();
        const data = 'window.__BANK_DATA_VERSION__ = ' + JSON.stringify(ver) + ';\n'
            + 'window.__BANK_DATA__ = ' + JSON.stringify(bank) + ';\n';
        downloadText(data, 'bank-data.js', 'text/javascript');
        try {
            localStorage.setItem(BANK_VER_KEY, ver);
            localStorage.removeItem(BANK_DIRTY_KEY);
        } catch (e) { }
        setHint('✅ 已导出 bank-data.js（版本 ' + ver + '）：请覆盖项目根目录同名文件，然后运行 '
            + '`python3 tools/build_bank.py` 重新生成分章题库，并把 index.html 里的 quiz.js?v= 版本号 +1 后提交推送；'
            + '学生端即可按章节按需加载最新题库');
    }

    // ==================== docx 解析 ====================
    // 把 docx 解析为段落块：[{ text, images: [dataUrl] }]
    async function parseDocxToBlocks(file) {
        if (typeof JSZip === 'undefined') throw new Error('JSZip 未加载');
        const zip = await JSZip.loadAsync(file);
        const docXml = await zip.file('word/document.xml').async('string');

        // 解析 relationships：rId -> media 路径
        let ridMap = {};
        try {
            const relsXml = await zip.file('word/_rels/document.xml.rels').async('string');
            const rdoc = new DOMParser().parseFromString(relsXml, 'application/xml');
            Array.from(rdoc.getElementsByTagName('Relationship')).forEach(rel => {
                ridMap[rel.getAttribute('Id')] = rel.getAttribute('Target');
            });
        } catch (e) { }

        const doc = new DOMParser().parseFromString(docXml, 'application/xml');
        const ps = doc.getElementsByTagName('w:p');
        const blocks = [];
        for (const p of ps) {
            let text = '';
            Array.from(p.getElementsByTagName('w:t')).forEach(t => { text += (t.textContent || ''); });
            text = text.replace(/\u00a0/g, ' ').trim();

            const imgDefs = [];
            Array.from(p.getElementsByTagName('a:blip')).forEach(b => {
                const rid = b.getAttribute('r:embed');
                const target = ridMap[rid];
                if (!target) return;
                const relPath = target.replace(/^\//, '').replace(/^word\//, '');
                const path = 'word/' + relPath;
                const ext = (relPath.split('.').pop() || 'png').toLowerCase();
                const mime = ext === 'png' ? 'image/png' : (ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/gif');
                const f = zip.file(path);
                if (f) imgDefs.push({ mime, file: f });
            });
            const imgUrls = [];
            for (const im of imgDefs) {
                try {
                    const base64 = await im.file.async('base64');
                    imgUrls.push('data:' + im.mime + ';base64,' + base64);
                } catch (e) { }
            }

            if (text || imgUrls.length) blocks.push({ text, images: imgUrls });
        }
        return blocks;
    }

    // 解析题型标题中的"每题分值"（如"每小题2分/每题10分/40分"）
    function parseSectionScore(text) {
        const m1 = text.match(/(?:每小题|每题|每[小题])\s*(\d+(?:\.\d+)?)\s*分/);
        if (m1) return parseFloat(m1[1]);
        const m2 = text.match(/(\d+(?:\.\d+)?)\s*分/);
        if (m2) return parseFloat(m2[1]);
        return null;
    }

    function makeQuestion(chapterId, type, score, text) {
        let answer;
        if (type === 'judge') answer = true;
        else if (type === 'analysis') answer = { key: '', measures: ['', '', '', ''] };
        else answer = '';
        return {
            id: genId(), chapter: Number(chapterId), type, score: score || 2,
            text: text || '', image: '', options: [], answer, answerImage: ''
        };
    }

    // 解析试题：识别题型标题 + 题干 + 选项 + 图片
    function parseQuestions(blocks, chapterId) {
        const questions = [];
        let section = null;
        let sectionScore = 2;
        let current = null;

        for (const b of blocks) {
            const text = b.text;

            // 题型标题行：一、选择题 / 二、判断题 ...
            if (/^[一二三四五六七八九十]+[、.．]\s*/.test(text) && /(选择题|判断题|连接题|分析题|配和声|填空)/.test(text)) {
                if (text.includes('选择题')) section = 'choice';
                else if (text.includes('判断题')) section = 'judge';
                else if (text.includes('连接题')) section = 'link';
                else if (text.includes('分析题')) section = 'analysis';
                else if (text.includes('配和声')) section = 'harmonize';
                else section = null;
                sectionScore = parseSectionScore(text) || 2;

                // 配和声题通常无独立题干行，标题即题干
                if (section === 'harmonize') {
                    if (current) questions.push(current);
                    const title = text.replace(/^[一二三四五六七八九十]+[、.．]\s*/, '').replace(/（[^）]*）/g, '').trim();
                    current = makeQuestion(chapterId, 'harmonize', sectionScore, title);
                }
                continue;
            }
            if (!section) continue;

            // 配和声题：后续文本行（如"要求：1、…"）追加到题干
            if (section === 'harmonize' && current && text) {
                current.text += '；' + text.trim();
                continue;
            }

            // 题干：1、xxx / 2.xxx / 1．xxx
            const qm = text.match(/^(\d+)[、.．\s]+(.+)$/);
            if (qm && section !== 'harmonize') {
                if (current) questions.push(current);
                current = makeQuestion(chapterId, section, sectionScore, qm[2].trim());
                continue;
            }

            if (!current) continue;

            // 图片段落：题干谱例
            if (!text && b.images.length) {
                if (!current.image) current.image = b.images[0];
                continue;
            }

            // 选择题选项：A.xxx / B.xxx
            if (current.type === 'choice') {
                const om = text.match(/^([A-Z])[.．、\)]\s*(.+)$/);
                if (om) { current.options.push({ label: om[1], text: om[2].trim() }); continue; }
            }
        }
        if (current) questions.push(current);
        return questions;
    }

    // 解析答案：返回 { choice:[字母], judge:[bool], link:[图], analysis:[图], harmonize:[图] }
    function parseAnswers(blocks) {
        const result = { choice: [], judge: [], link: [], analysis: [], harmonize: [] };
        let section = null;
        for (const b of blocks) {
            const text = b.text;
            if (/^[一二三四五六七八九十]+[、.．]\s*/.test(text)) {
                if (text.includes('选择题')) section = 'choice';
                else if (text.includes('判断题')) section = 'judge';
                else if (text.includes('连接题')) section = 'link';
                else if (text.includes('分析题')) section = 'analysis';
                else if (text.includes('配和声')) section = 'harmonize';
                else section = null;
                continue;
            }
            if (!section) continue;

            if (section === 'choice') {
                if (!text) continue;
                const letters = text.replace(/[^A-Za-z]/g, '');
                if (letters) result.choice = letters.split('').map(c => c.toUpperCase());
            } else if (section === 'judge') {
                if (!text) continue;
                const tokens = text.split(/[\s,，、;；]+/).filter(Boolean);
                result.judge = result.judge.concat(tokens.map(t => {
                    if (/^(对|正确|√|✓|T|t|true|是)$/.test(t)) return true;
                    if (/^(错|错误|×|X|F|f|false|否)$/.test(t)) return false;
                    return true;
                }));
            } else {
                // 主观题（连接/分析/配和声）：答案以图片（参考谱例）形式给出
                if (b.images.length) result[section].push(b.images[0]);
            }
        }
        return result;
    }

    function applyAnswers(questions, answers) {
        const counters = { choice: 0, judge: 0, link: 0, analysis: 0, harmonize: 0 };
        questions.forEach(q => {
            const idx = counters[q.type]++;
            if (q.type === 'choice') q.answer = (answers.choice && answers.choice[idx]) || '';
            else if (q.type === 'judge') q.answer = !!(answers.judge && answers.judge[idx] === true);
            else q.answerImage = (answers[q.type] && answers[q.type][idx]) || '';
        });
        return questions;
    }

    // 单文件（试题+答案合并）：识别「答案」标记，拆分为试题部分与答案部分
    function splitCombinedDocx(blocks) {
        const mark = ['答案', '参考答案', '答案与解析', '试题答案', '答案及解析', '参考答案及评分标准'];
        let answerStart = -1;
        for (let i = 0; i < blocks.length; i++) {
            const t = blocks[i].text.replace(/[\s【】]/g, '').replace(/[:：]$/, '');
            if (mark.includes(t)) { answerStart = i; break; }
        }
        if (answerStart < 0) return { timuBlocks: blocks, daanBlocks: [] };
        return { timuBlocks: blocks.slice(0, answerStart), daanBlocks: blocks.slice(answerStart + 1) };
    }

    // 导入入口：兼容「试题+答案分开的两个文件」和「合并的单个文件」
    async function importFromFiles(files) {
        setHint('⏳ 正在解析 Word 文档，请稍候…');
        try {
            let timuBlocks, daanBlocks;

            if (files.length >= 2) {
                let timuFile = null, daanFile = null;
                for (const f of files) {
                    const n = f.name;
                    if (/答案/.test(n)) daanFile = f;
                    else if (/试题|题目|试卷|习题/.test(n)) timuFile = f;
                }
                if (!timuFile || !daanFile) {
                    setHint('⚠️ 请选择「试题」和「答案」两个文档，或只选一个合并文档');
                    return;
                }
                timuBlocks = await parseDocxToBlocks(timuFile);
                daanBlocks = await parseDocxToBlocks(daanFile);
            } else {
                const split = splitCombinedDocx(await parseDocxToBlocks(files[0]));
                timuBlocks = split.timuBlocks;
                daanBlocks = split.daanBlocks;
                if (!daanBlocks.length) {
                    setHint('⚠️ 未在文档中识别到「答案」部分（需有「答案/参考答案」标题），或改为分别上传试题、答案两个文件');
                    return;
                }
            }

            const answers = parseAnswers(daanBlocks);
            let questions = parseQuestions(timuBlocks, manageChapter);
            questions = applyAnswers(questions, answers);

            if (!questions.length) {
                setHint('⚠️ 未解析到题目，请确认文档格式或章节选择是否正确');
                return;
            }

            // 重复检测：同一章节内、题干相同的题视为重复
            const dupes = [];
            const fresh = [];
            questions.forEach(q => {
                const dup = bank.some(b => Number(b.chapter) === Number(q.chapter) && (b.text || '').trim() === (q.text || '').trim());
                (dup ? dupes : fresh).push(q);
            });
            if (dupes.length) {
                if (!fresh.length) {
                    setHint('⚠️ 这批题与本章已有题库完全重复（' + dupes.length + ' 题），未导入');
                    return;
                }
                if (!confirm('检测到 ' + dupes.length + ' 道题与本章已有题库重复（题干相同）。\n\n点「确定」只导入 ' + fresh.length + ' 道新题（跳过重复）；\n点「取消」则本次不导入。')) {
                    setHint('已取消导入');
                    return;
                }
                questions = fresh;
            }

            const prevBank = bank;
            bank = bank.concat(questions);
            if (!saveBank()) { bank = prevBank; setHint('❌ 保存到本机失败：本机存储空间不足，请先导出题库文件或清理浏览器存储'); return; }
            renderQuestionList();
            updateBankScoreBar();
            const stat = {};
            questions.forEach(q => { stat[q.type] = (stat[q.type] || 0) + 1; });
            const desc = Object.keys(stat).map(k => TYPES[k] + ' ' + stat[k] + ' 题').join('、');
            setHint('✅ 成功导入 ' + questions.length + ' 道题（' + desc + '）到「' + chapterTitle(manageChapter) + '」');
        } catch (e) {
            console.error(e);
            setHint('❌ 解析失败：' + (e && e.message ? e.message : '请确认是 .docx 格式'));
        }
    }

    function setHint(html) {
        const el = $('bank-import-hint');
        if (el) el.innerHTML = html;
    }
    let quizToastTimer = null;
    function quizToast(msg) {
        let el = document.getElementById('quiz-save-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'quiz-save-toast';
            el.className = 'quiz-save-toast';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(quizToastTimer);
        quizToastTimer = setTimeout(() => el.classList.remove('show'), 1800);
    }

    // ==================== 管理页渲染 ====================
    function renderChapterSelect() {
        const sel = $('bank-chapter-select');
        if (!sel) return;
        sel.innerHTML = chapters().map(c =>
            `<option value="${c.id}" ${Number(c.id) === Number(manageChapter) ? 'selected' : ''}>${c.title}</option>`
        ).join('');
    }

    function renderQuestionList() {
        const list = $('bank-question-list');
        if (!list) return;
        const qs = bank.filter(q => Number(q.chapter) === Number(manageChapter));
        if (!qs.length) {
            list.innerHTML = '<div class="bank-empty">本章暂无题目。<br>点击「📥 导入 Word 题库」或「＋ 新增题目」。</div>';
            return;
        }
        list.innerHTML = qs.map(q => {
            const typeLabel = TYPES[q.type] || q.type;
            const optText = q.type === 'choice' ? q.options.map(o => o.label + '.' + o.text).join('　') : '';
            const ansText = q.type === 'choice' ? q.answer
                : q.type === 'judge' ? (q.answer ? '对' : '错')
                : q.type === 'analysis' ? (q.answer || '（未设置文本答案）')
                : (q.answerImage ? '主观题（含参考图）' : '主观题（五线谱作答）');
            // 谱例状态：有 MusicXML / 有图片 / 需要谱例但缺失
            const needsScore = (q.type === 'link' || q.type === 'analysis' || q.type === 'harmonize');
            const hasXml = !!q.musicxml;
            const keyText = (typeof q.autoKey === 'number' && q.autoKey >= 0) ? quizKeyLabel(q.autoKey) : '';
            const scoreInfo = hasXml
                ? '🎼 MusicXML 谱例' + (keyText ? '（' + escapeHtml(keyText) + '）' : '') + (q.image ? ' · 另有题目图片（学生端不再显示）' : '')
                : (q.image ? '🖼 题目图片' : (needsScore ? '⚠ 缺谱例：学生点「去作答」会看不到谱面' : '— 不需要谱例'));
            const missing = !hasXml && !q.image && needsScore;
            return `<div class="bank-item" data-id="${q.id}">
                <div class="bank-item-head">
                    <span class="bank-item-type">${typeLabel}</span>
                    <span class="bank-item-score">${q.score} 分</span>
                </div>
                <div class="bank-item-text">${escapeHtml(q.text)}</div>
                ${q.image ? `<img class="bank-item-img" src="${q.image}" alt="题目图片">` : ''}
                <div class="bank-item-score-info${missing ? ' missing' : ''}">${scoreInfo}</div>
                ${q.type === 'choice' ? `<div class="bank-item-opt">选项：${escapeHtml(optText)}</div>` : ''}
                <div class="bank-item-ans">答案：${escapeHtml(ansText)}</div>
                <div class="bank-item-actions">
                    ${needsScore ? `<button class="btn btn-small" data-act="score">${hasXml ? '🎼 换谱例' : '🎼 贴谱例'}</button>` : ''}
                    <button class="btn btn-small" data-act="edit">编辑</button>
                    <button class="btn btn-small warning" data-act="del">删除</button>
                </div>
            </div>`;
        }).join('');
        updateBankScoreBar();
    }

    // 计算并显示当前章节总分（目标 100 分）
    function updateBankScoreBar() {
        const el = $('bank-total-score');
        if (!el) return;
        const qs = bank.filter(q => Number(q.chapter) === Number(manageChapter));
        const total = qs.reduce((s, q) => s + (Number(q.score) || 0), 0);
        el.textContent = Math.round(total * 10) / 10;
        const bar = $('bank-score-bar');
        if (bar) bar.classList.toggle('over', total > 100);
    }

    // 自动按当前分值比例缩放到总分 100（保持各题型权重）
    function autoScoreTo100() {
        const qs = bank.filter(q => Number(q.chapter) === Number(manageChapter));
        if (!qs.length) { alert('本章暂无题目'); return; }
        const total = qs.reduce((s, q) => s + (Number(q.score) || 0), 0);
        if (total <= 0) { alert('本章题目分值总和为 0，请先为题目设置分值'); return; }
        const factor = 100 / total;
        let assigned = 0;
        const prevScores = qs.map(q => q.score);
        qs.forEach((q, i) => {
            if (i === qs.length - 1) q.score = Math.round((100 - assigned) * 10) / 10;
            else { q.score = Math.round(Number(q.score) * factor * 10) / 10; assigned += q.score; }
        });
        if (!saveBank()) {
            qs.forEach((q, i) => { q.score = prevScores[i]; });
            setHint('❌ 保存到本机失败：本机存储空间不足，请先导出题库文件或清理浏览器存储');
            return;
        }
        renderQuestionList();
        setHint('✅ 已按比例调整，本章总分 = 100 分');
    }

    // ==================== 直接从题库列表给某道题贴/换谱例 ====================
    let scoreTargetId = null;
    function pickScoreForQuestion(id) {
        scoreTargetId = id;
        const inp = $('bank-score-file');
        if (inp) { inp.value = ''; inp.click(); }
    }
    // 把 MusicXML 绑定到指定题目：存内联文本 + 自动识别调 + 顺手补答案
    async function attachScoreToQuestion(id, file) {
        const q = bank.find(b => b.id === id);
        if (!q) return;
        if (typeof readMusicXmlFile !== 'function') throw new Error('谱例读取器未就绪');
        const xml = await readMusicXmlFile(file);
        const parsed = quizParseXml(xml);
        if (!parsed.measures.length) throw new Error('没有解析到小节，请确认是 MusicXML 文件');
        const backup = JSON.parse(JSON.stringify(q));
        q.musicxml = xml;
        q.musicxmlName = file.name;
        q.autoKey = parsed.keyIndex;
        let keyNote = '';
        if (q.type === 'analysis') {
            const std = (q.answer && typeof q.answer === 'object') ? q.answer : { key: '', measures: ['', '', '', ''] };
            if (!(std.key || '').trim()) std.key = quizKeyLabel(parsed.keyIndex);
            q.answer = std;
        } else if (q.type === 'harmonize') {
            // 以谱例识别出的调为准（避免旧的答案调性与新谱例不一致）
            const oldKey = (typeof q.answerKey === 'number' && q.answerKey >= 0) ? q.answerKey : null;
            q.answerKey = parsed.keyIndex;
            if (oldKey !== null && oldKey !== parsed.keyIndex) {
                keyNote = '<br>💡 参考答案调性已由 ' + escapeHtml(quizKeyLabel(oldKey)) + ' 更新为 ' + escapeHtml(quizKeyLabel(parsed.keyIndex)) + '（以谱例为准）。';
            }
        }
        if (!saveBank()) {
            Object.keys(q).forEach(k => { delete q[k]; });
            Object.assign(q, backup);
            setHint('❌ 保存到本机失败：本机存储空间不足，请先导出题库文件或清理浏览器存储');
            return;
        }
        renderQuestionList();
        setHint('✅ 已绑定谱例：' + escapeHtml((q.text || '').slice(0, 14)) + '… ｜ '
            + escapeHtml(quizKeyLabel(parsed.keyIndex)) + ' · ' + escapeHtml(parsed.timeSig) + ' · ' + parsed.measures.length + ' 小节'
            + (q.image ? '<br>💡 原题目图片仍保留（学生端已优先显示五线谱）；想减小题库体积可点「编辑 → 移除图片」。' : '')
            + keyNote);
    }

    // ==================== 批量贴谱例 ====================
    let batchFiles = [];       // [{ name, xml, parsed, error, targetId }]
    function chapterBankQuestions() {
        return bank.filter(q => Number(q.chapter) === Number(manageChapter));
    }
    function needsScoreType(t) { return t === 'link' || t === 'analysis' || t === 'harmonize'; }
    // 从文件名提取题号：3.musicxml / 第3题.musicxml / 03_xxx.musicxml
    function fileNumberFromName(name) {
        const s = String(name || '');
        let m = s.match(/第\s*(\d+)\s*题/);
        if (m) return parseInt(m[1], 10);
        m = s.match(/(\d+)/);
        return m ? parseInt(m[1], 10) : null;
    }
    function openBatchScoreModal() {
        batchFiles = [];
        const modal = $('bank-batch-modal');
        if (!modal) return;
        if ($('bank-batch-mode')) $('bank-batch-mode').value = 'number';
        renderBatchList();
        modal.style.display = 'flex';
    }
    function closeBatchScoreModal() {
        const m = $('bank-batch-modal');
        if (m) m.style.display = 'none';
        batchFiles = [];
    }
    async function addBatchFiles(fileList) {
        const arr = Array.from(fileList || []);
        for (const f of arr) {
            try {
                const xml = await readMusicXmlFile(f);
                const parsed = quizParseXml(xml);
                if (!parsed.measures.length) throw new Error('未解析到小节');
                batchFiles.push({ name: f.name, xml: xml, parsed: parsed, targetId: '' });
            } catch (e) {
                batchFiles.push({ name: f.name, error: (e && e.message) ? e.message : String(e), targetId: '' });
            }
        }
        autoMatchBatch();
    }
    function autoMatchBatch() {
        const mode = $('bank-batch-mode') ? $('bank-batch-mode').value : 'number';
        const qs = chapterBankQuestions();
        const eligible = qs.filter(q => needsScoreType(q.type));
        const pool = eligible.length ? eligible : qs;
        batchFiles.forEach(b => { b.targetId = ''; });
        if (mode === 'order') {
            let i = 0;
            batchFiles.forEach(b => {
                if (!b.parsed) return;
                if (i < pool.length) b.targetId = pool[i++].id;
            });
        } else {
            batchFiles.forEach(b => {
                if (!b.parsed) return;
                const n = fileNumberFromName(b.name);
                if (n && pool[n - 1]) b.targetId = pool[n - 1].id;
            });
        }
        renderBatchList();
    }
    function renderBatchList() {
        const wrap = $('bank-batch-list');
        if (!wrap) return;
        const qs = chapterBankQuestions();
        const opts = qs.map((q, i) => `<option value="${q.id}">第 ${i + 1} 题 · ${TYPES[q.type] || q.type} · ${escapeHtml((q.text || '').slice(0, 16))}</option>`).join('');
        if (!batchFiles.length) {
            wrap.innerHTML = '<div class="ce-readonly">还没有选择文件。点上方「选择 MusicXML 文件（可多选）」。</div>';
            if ($('bank-batch-count')) $('bank-batch-count').textContent = '';
            return;
        }
        wrap.innerHTML = batchFiles.map((b, i) => {
            const info = b.parsed
                ? ('调：' + escapeHtml(quizKeyLabel(b.parsed.keyIndex) || '未识别') + ' · ' + escapeHtml(b.parsed.timeSig) + ' · ' + b.parsed.measures.length + ' 小节')
                : ('❌ ' + escapeHtml(b.error || '解析失败'));
            return `<div class="ce-block" data-batch-idx="${i}">
                <div class="ce-block-head"><span class="ce-type">${escapeHtml(b.name)}</span><span class="ce-spacer"></span>${b.targetId ? '<span class="ce-xml-status" style="margin:0;">已匹配</span>' : '<span class="ce-xml-status error" style="margin:0;">未匹配</span>'}</div>
                <div class="ce-subhint">${info}</div>
                <select class="ce-input" data-batch-select="${i}" ${b.parsed ? '' : 'disabled'}>
                    <option value="">（不绑定）</option>
                    ${opts}
                </select>
            </div>`;
        }).join('');
        wrap.querySelectorAll('select[data-batch-select]').forEach(sel => {
            const i = parseInt(sel.dataset.batchSelect, 10);
            if (batchFiles[i] && batchFiles[i].targetId) sel.value = batchFiles[i].targetId;
            sel.addEventListener('change', () => {
                if (batchFiles[i]) batchFiles[i].targetId = sel.value;
                renderBatchList();
            });
        });
        const ready = batchFiles.filter(b => b.parsed && b.targetId).length;
        if ($('bank-batch-count')) $('bank-batch-count').textContent = '共 ' + batchFiles.length + ' 个文件，已匹配 ' + ready + ' 个';
    }
    function applyBatchScores() {
        const rows = batchFiles.filter(b => b.parsed && b.targetId);
        if (!rows.length) { alert('还没有可应用的匹配'); return; }
        let applied = 0;
        rows.forEach(b => {
            const q = bank.find(x => x.id === b.targetId);
            if (!q) return;
            q.musicxml = b.xml;
            q.musicxmlName = b.name;
            q.autoKey = b.parsed.keyIndex;
            if (q.type === 'analysis') {
                const std = (q.answer && typeof q.answer === 'object') ? q.answer : { key: '', measures: ['', '', '', ''] };
                if (!(std.key || '').trim()) std.key = quizKeyLabel(b.parsed.keyIndex);
                q.answer = std;
            } else if (q.type === 'harmonize') {
                q.answerKey = b.parsed.keyIndex;
            }
            applied++;
        });
        if (!saveBank()) { setHint('❌ 批量贴谱例保存到本机失败：本机存储空间不足，请先导出题库文件或清理浏览器存储'); return; }
        renderQuestionList();
        closeBatchScoreModal();
        setHint('✅ 批量贴谱例完成：' + applied + ' 道题已绑定 MusicXML（自动识别调、补齐答案）。别忘了「📤 导出题库文件」提交后学生端才生效。');
    }

    // ==================== 题目编辑 ====================
    function openEditModal(q) {
        editState = q ? { id: q.id, imageDataUrl: q.image || '', judgeAnswer: (q.type === 'judge' ? !!q.answer : true) }
                      : { id: null, imageDataUrl: '', judgeAnswer: true };

        $('quiz-edit-title').textContent = q ? '编辑题目' : '新增题目';
        $('quiz-edit-type').value = q ? q.type : 'choice';
        $('quiz-edit-score').value = q ? q.score : 2;
        $('quiz-edit-text').value = q ? q.text : '';
        $('quiz-edit-options').value = q && q.options ? q.options.map(o => o.label + '.' + o.text).join('\n') : '';
        $('quiz-edit-img-file').value = '';
        $('quiz-edit-img-preview').innerHTML = editState.imageDataUrl
            ? `<img src="${editState.imageDataUrl}" alt="预览"><button type="button" class="btn btn-small" id="quiz-edit-img-clear">移除图片</button>`
            : '';

        // MusicXML 谱例（内联文本或仓库路径）
        editState.xmlText = (q && q.musicxml) || '';
        editState.autoKey = (q && typeof q.autoKey === 'number') ? q.autoKey : -1;
        const xmlFileEl = $('quiz-edit-xml-file');
        if (xmlFileEl) xmlFileEl.value = '';
        if ($('quiz-edit-xml-status')) { $('quiz-edit-xml-status').innerHTML = ''; $('quiz-edit-xml-status').className = 'quiz-edit-xml-status'; }
        if ($('quiz-edit-xml-preview')) $('quiz-edit-xml-preview').innerHTML = '';

        const ansObj = (q && q.type === 'analysis' && q.answer && typeof q.answer === 'object') ? q.answer : { key: '', measures: ['', '', '', ''] };
        $('quiz-edit-answer-key').value = ansObj.key || '';
        ['quiz-edit-answer-m1', 'quiz-edit-answer-m2', 'quiz-edit-answer-m3', 'quiz-edit-answer-m4'].forEach((id, i) => {
            $(id).value = (ansObj.measures && ansObj.measures[i]) || '';
        });
        syncEditTypeUI();
        ensureHarmonizeKeyOptions();
        const hkSel = $('quiz-edit-answer-harmonize-key');
        if (hkSel) hkSel.value = (q && typeof q.answerKey === 'number' && q.answerKey >= 0) ? q.answerKey : -1;
        renderAnswerOptions(q ? q.answer : '');
        $('quiz-edit-modal').style.display = 'flex';
        // 弹窗可见后再渲染谱例预览（否则测不到宽度）
        setTimeout(renderXmlEditStatus, 30);
    }

    // 编辑弹窗里的 MusicXML 状态 + 预览
    let xmlStatusSeq = 0;
    function renderXmlEditStatus() {
        const statusEl = $('quiz-edit-xml-status');
        const prevEl = $('quiz-edit-xml-preview');
        if (!statusEl || !prevEl) return;
        const src = (editState && editState.xmlText) ? String(editState.xmlText).trim() : '';
        if (!src) {
            statusEl.innerHTML = '';
            statusEl.className = 'quiz-edit-xml-status';
            prevEl.innerHTML = '';
            return;
        }
        if (src.charAt(0) === '<') { renderXmlPreview(src); return; }
        // 仓库路径（musicxml/xxx.musicxml）：异步加载后再预览，不把路径改写成内联文本
        const token = ++xmlStatusSeq;
        statusEl.className = 'quiz-edit-xml-status';
        statusEl.textContent = '⏳ 正在加载谱例…';
        prevEl.innerHTML = '';
        loadMusicXmlText(src).then(xml => {
            if (token !== xmlStatusSeq || !editState) return;
            const parsed = quizParseXml(xml);
            if (typeof editState.autoKey !== 'number' || editState.autoKey < 0) editState.autoKey = parsed.keyIndex;
            fillKeyFromXml(parsed);
            renderXmlPreview(xml);
        }).catch(err => {
            if (token !== xmlStatusSeq) return;
            statusEl.className = 'quiz-edit-xml-status error';
            statusEl.textContent = '❌ 谱例加载失败：' + (err && err.message ? err.message : '请检查路径');
        });
    }
    function renderXmlPreview(xmlText) {
        const statusEl = $('quiz-edit-xml-status');
        const prevEl = $('quiz-edit-xml-preview');
        if (!statusEl || !prevEl) return;
        try {
            const parsed = quizParseXml(xmlText);
            if (!parsed.measures.length) throw new Error('未解析到小节');
            statusEl.innerHTML = '✅ 已加载谱例：调 ' + escapeHtml(quizKeyLabel(parsed.keyIndex) || '未识别')
                + ' · 拍号 ' + escapeHtml(parsed.timeSig) + ' · ' + parsed.measures.length + ' 小节'
                + ' <button type="button" class="btn btn-small" id="quiz-edit-xml-clear">移除谱例</button>';
            statusEl.className = 'quiz-edit-xml-status';
            if (typeof renderParsedMusicXml === 'function') renderParsedMusicXml(prevEl, parsed, { maxWidth: 640, systemH: 180 });
        } catch (e) {
            statusEl.className = 'quiz-edit-xml-status error';
            statusEl.innerHTML = '❌ 谱例解析失败：' + escapeHtml(e && e.message ? e.message : e);
            prevEl.innerHTML = '';
        }
    }

    // 上传 MusicXML 后，把自动识别的调回填到「参考答案调性 / 参考答案调性文本」
    function fillKeyFromXml(parsed) {
        if (!parsed || typeof parsed.keyIndex !== 'number' || parsed.keyIndex < 0) return;
        const label = quizKeyLabel(parsed.keyIndex);
        const type = $('quiz-edit-type').value;
        if (type === 'harmonize') {
            ensureHarmonizeKeyOptions();
            const sel = $('quiz-edit-answer-harmonize-key');
            if (sel) sel.value = String(parsed.keyIndex);
        } else if (type === 'analysis') {
            const inp = $('quiz-edit-answer-key');
            if (inp && (!inp.value || !inp.value.trim())) inp.value = label;
        }
    }

    function closeEditModal() {
        $('quiz-edit-modal').style.display = 'none';
        editState = null;
    }

    function syncEditTypeUI() {
        const type = $('quiz-edit-type').value;
        $('quiz-edit-options-row').style.display = (type === 'choice') ? '' : 'none';
        $('quiz-edit-answer-choice-row').style.display = (type === 'choice') ? '' : 'none';
        $('quiz-edit-answer-judge-row').style.display = (type === 'judge') ? '' : 'none';
        $('quiz-edit-analysis-row').style.display = (type === 'analysis') ? '' : 'none';
        $('quiz-edit-harmonize-row').style.display = (type === 'harmonize') ? '' : 'none';
        updateJudgeButtons();
    }

    function updateJudgeButtons() {
        const t = $('quiz-edit-answer-true'), f = $('quiz-edit-answer-false');
        if (!t || !f) return;
        t.classList.toggle('selected', editState.judgeAnswer === true);
        f.classList.toggle('selected', editState.judgeAnswer === false);
    }

    function renderAnswerOptions(currentAnswer) {
        const sel = $('quiz-edit-answer-choice');
        const optText = $('quiz-edit-options').value;
        const lines = optText.split('\n').map(s => s.trim()).filter(Boolean);
        const opts = lines.map(line => {
            const m = line.match(/^([A-Z])[.．、\)]\s*(.+)$/);
            return m ? { label: m[1], text: m[2].trim() } : { label: line.charAt(0).toUpperCase(), text: line };
        });
        sel.innerHTML = opts.map(o => `<option value="${o.label}">${o.label}. ${escapeHtml(o.text)}</option>`).join('');
        if (currentAnswer && opts.some(o => o.label === currentAnswer)) sel.value = currentAnswer;
    }

    function ensureHarmonizeKeyOptions() {
        const sel = $('quiz-edit-answer-harmonize-key');
        if (!sel || sel.options.length > 0) return;
        const opt = document.createElement('option');
        opt.value = '-1';
        opt.textContent = '（未设置，不判调）';
        sel.appendChild(opt);
        (typeof HW_KEY_OPTIONS !== 'undefined' ? HW_KEY_OPTIONS : []).forEach((k, i) => {
            const o = document.createElement('option');
            o.value = String(i);
            o.textContent = k.letter + k.acc + ' ' + (k.major ? '大调' : '小调');
            sel.appendChild(o);
        });
    }

    function saveEdit() {
        const type = $('quiz-edit-type').value;
        const score = parseFloat($('quiz-edit-score').value);
        if (!isFinite(score) || score <= 0) { alert('分值必须大于 0（每题总分即该题得分上限）'); return; }
        const text = $('quiz-edit-text').value.trim();
        if (!text) { alert('请填写题干'); return; }
        // 题库录入校验：本章总分不能超过 100 分
        const otherTotal = bank
            .filter(b => Number(b.chapter) === Number(manageChapter) && (!editState.id || b.id !== editState.id))
            .reduce((s, b) => s + (Number(b.score) || 0), 0);
        const newTotal = Math.round((otherTotal + score) * 10) / 10;
        if (newTotal > 100.0001) {
            alert('保存后本章总分将为 ' + newTotal + ' 分，超过 100 分上限。请先下调其他题目分值，或使用「自动按 100 分调整」。');
            return;
        }

        const obj = {
            chapter: Number(manageChapter),
            type, score, text,
            image: editState.imageDataUrl || '',
            options: [],
            answer: type === 'judge' ? (editState.judgeAnswer === true) : '',
            answerKey: null,
            musicxml: editState.xmlText || '',
            autoKey: (typeof editState.autoKey === 'number' && editState.autoKey >= 0) ? editState.autoKey : -1
        };
        if (type === 'choice') {
            const optText = $('quiz-edit-options').value;
            obj.options = optText.split('\n').map(s => s.trim()).filter(Boolean).map(line => {
                const m = line.match(/^([A-Z])[.．、\)]\s*(.+)$/);
                return m ? { label: m[1], text: m[2].trim() } : { label: line.charAt(0).toUpperCase(), text: line };
            });
            if (obj.options.length < 2) { alert('选择题至少需要 2 个选项'); return; }
            obj.answer = $('quiz-edit-answer-choice').value;
        } else if (type === 'analysis') {
            obj.answer = {
                key: $('quiz-edit-answer-key').value.trim(),
                measures: ['m1', 'm2', 'm3', 'm4'].map(s => $('quiz-edit-answer-' + s).value.trim())
            };
        } else if (type === 'harmonize') {
            const hk = parseInt($('quiz-edit-answer-harmonize-key').value, 10);
            obj.answerKey = (typeof hk === 'number' && hk >= 0) ? hk : null;
        }

        const prevBank = bank;
        if (editState.id) {
            const idx = bank.findIndex(b => b.id === editState.id);
            if (idx < 0) { alert('未找到要编辑的题目'); return; }
            const nextBank = bank.slice();
            nextBank[idx] = Object.assign({}, nextBank[idx], obj);
            bank = nextBank;
        } else {
            bank = bank.concat([Object.assign({ id: genId() }, obj)]);
        }
        // 保存失败则回滚内存修改，保持弹窗不关闭（saveBank 内部已提示失败原因）
        if (!saveBank()) {
            bank = prevBank;
            return;
        }
        renderQuestionList();
        closeEditModal();
        setHint('✅ 已保存');
        quizToast('✅ 已保存');
    }

    // ==================== 答题流程 ====================
    function quizStart(chapterId) {
        if (typeof initAudio === 'function') initAudio(); // 提前开始加载钢琴采样
        const qs = bank.filter(q => Number(q.chapter) === Number(chapterId));
        if (!qs.length) { alert('该章节暂无题目'); return; }
        // 按答题卡顺序（题型分组 + 组内题库原顺序）作答，不打乱
        const TYPE_ORDER = ['choice', 'judge', 'link', 'analysis', 'harmonize'];
        const ordered = [];
        TYPE_ORDER.forEach(t => { qs.filter(q => q.type === t).forEach(q => ordered.push(q)); });
        qs.forEach(q => { if (TYPE_ORDER.indexOf(q.type) < 0) ordered.push(q); });
        session = {
            chapterId: Number(chapterId),
            questions: ordered,
            index: 0,
            answers: {},       // 题 id -> 作答值（字母/bool/数字得分/文本）
            submitted: false,
            restored: false
        };
        // 有未提交的暂存卷：自动恢复已填答案与题号
        const draft = quizReadDraft();
        if (draft && Number(draft.chapterId) === Number(chapterId) && draft.answers && typeof draft.answers === 'object') {
            session.answers = draft.answers;
            const savedIdx = parseInt(draft.index, 10);
            if (isFinite(savedIdx) && savedIdx >= 0 && savedIdx < ordered.length) session.index = savedIdx;
            session.restored = true;
        }
        $('quiz-chapter-select-wrap').style.display = 'none';
        $('quiz-question-wrap').style.display = '';
        $('quiz-title').textContent = '📝 ' + chapterTitle(chapterId);
        quizRenderQuestion();
    }

    function quizRenderQuestion() {
        if (!session) return;
        const q = session.questions[session.index];
        $('quiz-meta').textContent = '第 ' + (session.index + 1) + ' / ' + session.questions.length + ' 题 · ' + TYPES[q.type] + ' · ' + q.score + ' 分' + (session.restored ? ' · 已恢复上次作答' : '');
        $('quiz-progress').textContent = (session.index + 1) + '/' + session.questions.length;

        const cur = session.answers[q.id];
        let body = '';
        // 有 MusicXML 时优先显示五线谱，不再显示题目图片（避免重复）
        if (q.musicxml) body += '<div class="quiz-q-score"></div>';
        else if (q.image) body += `<img class="quiz-q-img" src="${q.image}" alt="题目图片">`;
        body += `<div class="quiz-q-text">${escapeHtml(q.text)}</div>`;

        if (q.type === 'choice') {
            body += '<div class="quiz-options">' + q.options.map(o => {
                const sel = (cur === o.label) ? ' selected' : '';
                return `<button class="quiz-option${sel}" data-label="${o.label}"><span class="quiz-option-label">${o.label}</span><span>${escapeHtml(o.text)}</span></button>`;
            }).join('') + '</div>';
        } else if (q.type === 'judge') {
            body += '<div class="quiz-options quiz-judge-options">' +
                `<button class="quiz-option${cur === true ? ' selected' : ''}" data-judge="true">✓ 对</button>` +
                `<button class="quiz-option${cur === false ? ' selected' : ''}" data-judge="false">✗ 错</button>` +
                '</div>';
        } else if (q.type === 'link' || q.type === 'harmonize') {
            const got = quizSubjScore(cur);
            body += `<div class="quiz-subj-score">${got != null ? '当前得分：<b>' + got + '</b> / ' + q.score + ' 分' : '尚未作答'}</div>` +
                `<button class="quiz-subj-btn" data-act="open-subj">🎹 去作答（五线谱）</button>`;
        } else if (q.type === 'analysis') {
            const curObj = (cur && typeof cur === 'object') ? cur : { key: '', measures: ['', '', '', ''] };
            body += `<div class="quiz-analysis-row"><label>调式调性</label><input id="quiz-analysis-key" class="quiz-analysis-input" placeholder="如：C大调 / a小调" value="${escapeHtml(curObj.key || '')}"></div>`;
            for (let i = 0; i < 4; i++) {
                body += `<div class="quiz-analysis-row"><label>小节${i + 1} 和弦标记</label><input id="quiz-analysis-m${i + 1}" class="quiz-analysis-input" placeholder="如：T，T，D" value="${escapeHtml((curObj.measures && curObj.measures[i]) || '')}"></div>`;
            }
        }

        $('quiz-question-card').innerHTML = body;

        // MusicXML 谱例：异步加载 + 渲染（切题时用序号丢弃过期结果）
        if (q.musicxml) {
            const holder = $('quiz-question-card').querySelector('.quiz-q-score');
            const token = ++xmlRenderSeq;
            quizLoadXml(q).then(xml => {
                if (token !== xmlRenderSeq || !holder || !holder.isConnected) return;
                if (typeof renderParsedMusicXml !== 'function') return;
                renderParsedMusicXml(holder, quizParseXml(xml), { maxWidth: 900 });
            }).catch(err => {
                if (token !== xmlRenderSeq || !holder) return;
                holder.innerHTML = '<p class="quiz-xml-error">谱例加载失败：' + escapeHtml(err && err.message ? err.message : '') + '</p>';
            });
        }

        if (q.type === 'analysis') {
            const keyInp = $('quiz-analysis-key');
            const setAns = () => {
                const a = session.answers[q.id] || { key: '', measures: ['', '', '', ''] };
                if (keyInp) a.key = keyInp.value;
                for (let i = 0; i < 4; i++) {
                    const m = $('quiz-analysis-m' + (i + 1));
                    if (m) a.measures[i] = m.value;
                }
                session.answers[q.id] = a;
                quizSaveDraft();
            };
            if (keyInp) keyInp.oninput = setAns;
            for (let i = 0; i < 4; i++) {
                const m = $('quiz-analysis-m' + (i + 1));
                if (m) m.oninput = setAns;
            }
        }

        $('quiz-prev-btn').style.display = (session.index === 0) ? 'none' : '';
        const last = session.index >= session.questions.length - 1;
        $('quiz-next-btn').style.display = last ? 'none' : '';
        $('quiz-submit-btn').style.display = last ? '' : 'none';
    }

    function quizSelect(btn) {
        if (!session) return;
        const q = session.questions[session.index];
        if (btn.dataset.act === 'open-subj') { quizOpenSubjective(); return; }
        if (q.type === 'choice') session.answers[q.id] = btn.dataset.label;
        else if (q.type === 'judge') session.answers[q.id] = (btn.dataset.judge === 'true');
        quizSaveDraft();
        quizRenderQuestion();
    }

    // 主观题作答：跳转到作业编辑器（五线谱写音符 + 标和弦），完成后得分回传
    let quizPrevChapter = null;
    function quizOpenSubjective() {
        if (!session) return;
        const q = session.questions[session.index];
        quizPrevChapter = (typeof appState !== 'undefined') ? appState.currentChapter : null;
        if (typeof appState !== 'undefined') appState.currentChapter = null; // 避免 hwRunCheck 计入章节掌握度

        const questionEl = document.getElementById('hw-question');
        if (questionEl) { questionEl.style.display = 'block'; questionEl.innerHTML = '<strong>📝 ' + TYPES[q.type] + '：</strong>' + escapeHtml(q.text); }
        const imgEl = document.getElementById('hw-quiz-img');
        const showImg = !!q.image && !q.musicxml;   // 有 MusicXML 时谱例在编辑器里，不再重复显示图片
        if (imgEl) { imgEl.style.display = showImg ? 'block' : 'none'; imgEl.innerHTML = showImg ? `<img src="${q.image}" alt="题目图片">` : ''; }

        hwResetState();

        // 主观题作答草稿：换题/关闭浏览器后可恢复当前谱面（按章节+题目 id 隔离）
        const draftCtxId = 'quiz_' + session.chapterId + '_' + q.id;
        if (typeof hwSetDraftContext === 'function') hwSetDraftContext(draftCtxId);

        // 连接题 / 配和声题：题目总分即上限
        // 配和声题：除去调式调性 2 分，其余分数按「当前题和弦数量」均分，每和弦再由 A/T/B 音与标记 4 项平分
        const hasKeyCheck = quizExpectedKeyIndex(q) >= 0;
        if (q.type === 'link') {
            window.__hwQuizCheck = { type: 'link', maxChords: Math.max(1, Math.round(((q.score || 0) - 2) / 4)), expectedChords: quizExpectedChordSeq(q), chordRules: quizExpectedChordRules(q) };
        } else if (q.type === 'harmonize') {
            window.__hwQuizCheck = {
                type: 'harmonize',
                fullScore: Number(q.score) || 0,
                keyPoints: hasKeyCheck ? 2 : 0,
                expectedKey: quizExpectedKeyIndex(q)
            };
        } else {
            window.__hwQuizCheck = null;
        }

        // 再次进入作答时，恢复上一次保存的音符/和弦标记/调性（交卷前不清空作答结果）
        const saved = session.answers[q.id];
        let restoredFromSaved = !!(saved && typeof saved === 'object' && Array.isArray(saved.measures));
        // 自动暂存的谱面草稿（若比会话里回传的版本更新，以草稿为准：避免返回答题卡后又改了几笔直接关浏览器丢改动）
        const draftSnap = (typeof hwLoadDraftSnapshot === 'function') ? hwLoadDraftSnapshot(draftCtxId) : null;
        const draftTime = (draftSnap && draftSnap.savedAt) ? Number(draftSnap.savedAt) : 0;
        const savedTime = (restoredFromSaved && saved.savedAt) ? Number(saved.savedAt) : 0;
        let restoredFromDraft = false;
        if (draftSnap && (!restoredFromSaved || draftTime > savedTime) && typeof hwApplyDraftSnapshot === 'function') {
            hwApplyDraftSnapshot(draftSnap);
            restoredFromDraft = true;
            restoredFromSaved = false;
        } else if (restoredFromSaved) {
            hwState.measures = JSON.parse(JSON.stringify(saved.measures));
            if (typeof saved.keyIndex === 'number') hwState.keyIndex = saved.keyIndex;
            if (saved.timeSig) {
                hwState.timeSig = saved.timeSig;
                const timeSel = document.getElementById('hw-time-select');
                if (timeSel) timeSel.value = saved.timeSig;
            }
            if (Array.isArray(saved.ties)) hwState.ties = JSON.parse(JSON.stringify(saved.ties));
            if (saved.lockVoice || saved.lockMelody) hwState.lockVoice = saved.lockVoice || 'S';  // 恢复「旋律已锁定」状态
            hwState.checkResults = null; // 旧的 ✓/✗ 不再保留，进入后可重新检查
            hwState.keySet = (saved.keySet !== false);
        }
        const restoredAny = restoredFromSaved || restoredFromDraft;

        // 答题模式下「调式调性」必须由学生自己在下拉里选：
        // 未选前不显示调性标记、也不给调性分（已作答过的题按当时的选择恢复）
        hwState.keySet = restoredAny ? (hwState.keySet !== false) : false;
        // 本题是否含调性判分（没录答案调、题干也推导不出时不计此分，就不提示）
        hwState.keyScored = hasKeyCheck;

        // 进入答题就切到「设置」标签，保证学生看得见调式调性下拉
        if (typeof hwActivateTab === 'function') hwActivateTab('setup');

        hwBuildKeySelect();
        hwBuildFuncButtons();
        hwBuildInvButtons();
        if (typeof hwSyncVoiceLockUI === 'function') hwSyncVoiceLockUI();
        const checkSummary = document.getElementById('hw-check-summary');
        if (checkSummary) checkSummary.innerHTML = '';
        const hwStatus = document.getElementById('hw-status');
        if (hwStatus) hwStatus.textContent = '';

        document.getElementById('learn-content').style.display = 'none';
        document.getElementById('practice-content').style.display = 'none';
        document.getElementById('homework-content').style.display = 'block';
        document.getElementById('hw-submit-quiz-btn').style.display = '';
        document.getElementById('hw-quiz-actions').style.display = '';
        document.getElementById('hw-back-btn').style.display = 'none';
        if (typeof appState !== 'undefined') appState.currentMode = 'homework';
        pageManager.switchToPage('learn-page');

        // 带 MusicXML 的主观题：谱例自动铺进编辑器（已有保存的作答时不再覆盖，避免清掉学生已写内容）
        //  - 分析题：音符全部给好，学生只标调性 / 和弦标记
        //  - 配和声题：旋律声部自动填好并锁定，学生只写其余声部
        if ((q.type === 'analysis' || q.type === 'harmonize') && q.musicxml && !restoredAny) {
            quizLoadXml(q)
                .then(xml => {
                    const parsed = quizParseXml(xml);
                    if (q.type === 'analysis') {
                        hwState.measures = parsed.measures;
                        hwState.keyIndex = parsed.keyIndex;
                        hwState.timeSig = parsed.timeSig;
                        const timeSel = document.getElementById('hw-time-select');
                        if (timeSel) timeSel.value = hwState.timeSig;
                    } else if (typeof hwApplyMelodyPrefill === 'function') {
                        hwApplyMelodyPrefill(parsed);
                    }
                    hwBuildKeySelect(); hwBuildFuncButtons(); hwBuildInvButtons();
                    if (typeof hwSyncVoiceLockUI === 'function') hwSyncVoiceLockUI();
                    hwRender();
                    quizShowHarmonizeHint(q);
                })
                .catch(err => {
                    hwResetState(); hwBuildKeySelect(); hwBuildFuncButtons(); hwBuildInvButtons();
                    hwRender();
                    alert('谱例加载失败：' + (err && err.message ? err.message : err));
                });
        } else {
            if (restoredFromDraft && typeof hwMarkDraftDirty === 'function') hwMarkDraftDirty();
            setTimeout(() => { hwRender(); quizShowHarmonizeHint(q); }, 50);
        }
    }

    // 配和声题进入编辑器时提示必答音位数量（每音必配和弦，长音可拆分多个和弦）
    function quizShowHarmonizeHint(q) {
        if (!q || q.type !== 'harmonize' || !hwState || !hwState.lockVoice) return;
        if (typeof hwHarmonizeRequiredSlots !== 'function' || typeof hwSetStatus !== 'function') return;
        const n = hwHarmonizeRequiredSlots().length;
        if (n > 0) hwSetStatus('本题共 ' + n + ' 个旋律音需要配和弦：每个音都必须放置和弦标记（同和弦转换也需标记）；长时值音可拆分写多个和弦');
    }

    function quizFinishSubjective() {
        if (!session || !hwState) return;
        const q = session.questions[session.index];

        // 尚未检查（或检查结果已被编辑清空）时，先运行一次和声规则检查
        if (!hwState.checkResults) { try { hwRunCheck(); } catch (e) { /* 检查异常不影响返回 */ } }
        const results = (hwState.checkResults || []).filter(Boolean).map(r => ({
            m: r.m, beat: r.beat, ok: !!r.ok, errors: (r.errors || []).slice(), score: Number(r.score) || 0,
            parts: r.parts ? { A: r.parts.A ? 1 : 0, T: r.parts.T ? 1 : 0, B: r.parts.B ? 1 : 0, label: r.parts.label ? 1 : 0 } : null,
            required: r.required !== false, optional: !!r.optional, missingLabel: !!r.missingLabel
        }));
        const hMeta = hwState.harmonizeCheckMeta || null;
        const ans = {
            keyIndex: hwState.keyIndex,
            keySet: hwState.keySet !== false,
            timeSig: hwState.timeSig,
            measures: JSON.parse(JSON.stringify(hwState.measures || [])),
            ties: JSON.parse(JSON.stringify(hwState.ties || [])),
            checkResults: results,
            requiredChordCount: hMeta ? hMeta.requiredCount : null,
            optionalChordCount: hMeta ? hMeta.optionalCount : null,
            answered: quizHasMeasuresContent(hwState.measures, hwState.lockVoice),
            lockVoice: hwState.lockVoice || null,
            lockMelody: !!hwState.lockVoice,
            savedAt: Date.now()
        };
        ans.score = quizScoreSubjective(q, ans);
        session.answers[q.id] = ans;
        quizSaveDraft();

        window.__hwQuizCheck = null;
        if (typeof appState !== 'undefined') appState.currentChapter = quizPrevChapter;
        document.getElementById('hw-submit-quiz-btn').style.display = 'none';
        document.getElementById('hw-quiz-actions').style.display = 'none';
        document.getElementById('hw-back-btn').style.display = '';
        document.getElementById('homework-content').style.display = 'none';
        pageManager.switchToPage('quiz-page');
        quizRenderQuestion();
    }

    function quizAnalysisMatch(student, answer) {
        const norm = s => String(s == null ? '' : s).replace(/[\s\u3000]/g, '').replace(/[、，,；;：:]/g, '-').replace(/[—\-]+/g, '-').toLowerCase();
        const a = norm(student), b = norm(answer);
        return a.length > 0 && a === b;
    }

    // 分析题和弦标记分词：兼容各种分隔符/大小写/连续书写（如 S，T，S / S T S / S-T-S / STS / K6/4 / K64）
    function quizChordTokens(s) {
        let raw = String(s == null ? '' : s)
            .replace(/[\s\u3000]+/g, '')
            .replace(/6\/4|4\/6/g, '46')
            .toLowerCase()
            .replace(/[，,、;；\/／\\|｜·•.。\-—–~～→]+/g, ',');
        if (!raw) return [];
        const re = /k(?:64|46|56|34|6|7|2)?|[tsd](?:64|46|56|34|6|7|2)?/g;
        const tokens = [];
        let m;
        while ((m = re.exec(raw)) !== null) {
            let tok = m[0].replace(/64/g, '46');
            tokens.push(tok);
        }
        if (tokens.length) return tokens;
        // 兜底：按分隔符拆出非空块
        return raw.split(',').map(x => x.trim()).filter(Boolean);
    }
    // 归一化标记序列（分析题逐小节对比用）
    function quizNormSeq(s) {
        const tokens = quizChordTokens(s);
        if (tokens.length) return tokens.join(',');
        return String(s || '').replace(/\s+/g, '').toLowerCase();
    }
    // 主观题答案是否包含实际作答内容（写入音符或和弦标记）；lockVoice 为题目给定的旋律声部，不计入作答
    function quizHasMeasuresContent(measures, lockVoice) {
        return (measures || []).some(m => {
            if (!m || typeof m !== 'object') return false;
            const hasNote = !!(m.voices && ['S', 'A', 'T', 'B'].some(v => v !== lockVoice && (m.voices[v] || []).length > 0));
            const hasLabel = !!(m.chordLabels && m.chordLabels.length > 0);
            return hasNote || hasLabel;
        });
    }
    // 取主观题已保存的得分（兼容旧的 number 形式）
    function quizSubjScore(ans) {
        if (typeof ans === 'number') return ans;
        if (ans && typeof ans === 'object' && typeof ans.score === 'number') return ans.score;
        return null;
    }
    function quizIsEmpty(ans) {
        if (ans === undefined || ans === null) return true;
        if (typeof ans === 'number') return false;
        if (typeof ans === 'string') return ans.trim() === '';
        if (typeof ans === 'object') {
            // 主观题（连接/配和声）：以是否实际写入内容为准
            if (typeof ans.score === 'number' || Array.isArray(ans.checkResults)) return !ans.answered;
            // 分析题：调性 + 小节文本
            return !((ans.key || '').trim() || (ans.measures || []).some(x => (x || '').trim()));
        }
        return false;
    }

    // 从题干推导期望的调（连接题首和弦名，如"D大三和弦"→D大调；显式"X大调"优先）→ HW_KEY_OPTIONS 下标
    function quizDeriveKeyIndex(text) {
        if (!text || typeof HW_KEY_OPTIONS === 'undefined') return -1;
        const accOf = s => (s === '#' || s === '♯') ? '♯' : ((s === 'b' || s === '♭') ? '♭' : '');
        let m = text.match(/([A-Ga-g])([#♯b♭]?)\s*(?:自然|和声|旋律)?\s*(大调|小调)/);
        if (m) {
            const idx = HW_KEY_OPTIONS.findIndex(k => k.letter === m[1].toUpperCase() && (k.acc || '') === accOf(m[2]) && k.major === (m[3] === '大调'));
            if (idx >= 0) return idx;
        }
        m = text.match(/([A-Ga-g])([#♯b♭]?)\s*(大|小)?\s*(?:三和弦|七和弦|和弦)/);
        if (m) {
            const idx = HW_KEY_OPTIONS.findIndex(k => k.letter === m[1].toUpperCase() && (k.acc || '') === accOf(m[2]) && k.major === (m[3] !== '小'));
            if (idx >= 0) return idx;
        }
        return -1;
    }

    // ==================== MusicXML 谱例（题目） ====================
    // q.musicxml 既可以是内联 XML 文本，也可以是 musicxml/xxx.musicxml 路径
    function quizHasXml(q) { return !!(q && q.musicxml); }
    function quizLoadXml(q) {
        if (!quizHasXml(q)) return Promise.reject(new Error('该题没有谱例'));
        if (typeof loadMusicXmlText !== 'function') return Promise.reject(new Error('MusicXML 加载器未就绪'));
        return loadMusicXmlText(q.musicxml);
    }
    function quizParseXml(xml) {
        if (typeof parseMusicXmlToMeasures !== 'function') return { measures: [], keyIndex: 0, timeSig: '4/4' };
        return parseMusicXmlToMeasures(xml);
    }
    function quizKeyLabel(idx) {
        return (typeof hwKeyLabelFromIndex === 'function') ? hwKeyLabelFromIndex(idx) : '';
    }
    // 期望调：老师手填 > MusicXML 自动解析 > 题干推导
    function quizExpectedKeyIndex(q) {
        if (typeof q.answerKey === 'number' && q.answerKey >= 0) return q.answerKey;
        if (typeof q.autoKey === 'number' && q.autoKey >= 0) return q.autoKey;
        return quizDeriveKeyIndex(q.text);
    }

    // 从连接题题干解析「预期和弦序列」（如「下属和弦…到终止四六和弦」→ [S, K64]）。
    // 仅解析功能名称；解析不到明确序列时返回 null（不强制校验，避免误伤）。
    function quizExpectedChordSeq(q) {
        const text = String(q && q.text ? q.text : '');
        if (!text) return null;
        const keyIdx = quizExpectedKeyIndex(q);
        const major = keyIdx < 0 ? true : (typeof HW_KEY_OPTIONS !== 'undefined' && HW_KEY_OPTIONS[keyIdx] ? HW_KEY_OPTIONS[keyIdx].major !== false : true);
        const T = major ? 'T' : 't';
        const S = major ? 'S' : 's';
        const D = 'D';
        let body = text;
        const reqIdx = text.indexOf('要求：');
        if (reqIdx >= 0) body = text.slice(reqIdx + 3);
        const ruleList = [
            { term: '终止四六和弦', out: () => ({ func: 'K', inv: '64', label: '终止四六和弦' }) },
            { term: '下属四六和弦', out: () => ({ func: S, inv: '64', label: '下属四六和弦' }) },
            { term: '主四六和弦', out: () => ({ func: T, inv: '64', label: '主四六和弦' }) },
            { term: '属四六和弦', out: () => ({ func: D, inv: '64', label: '属四六和弦' }) },
            { term: '下属六和弦', out: () => ({ func: S, inv: '6', label: '下属六和弦' }) },
            { term: '主六和弦', out: () => ({ func: T, inv: '6', label: '主六和弦' }) },
            { term: '属六和弦', out: () => ({ func: D, inv: '6', label: '属六和弦' }) },
            { term: '属七和弦', out: () => ({ func: D, inv: '7', label: '属七和弦' }) },
            { term: '同和弦转换', out: () => ({ repeat: true }) },
            { term: '下属三和弦', out: () => ({ func: S, inv: 'none', label: '下属和弦' }) },
            { term: '主三和弦', out: () => ({ func: T, inv: 'none', label: '主和弦' }) },
            { term: '属三和弦', out: () => ({ func: D, inv: 'none', label: '属和弦' }) },
            { term: '下属和弦', out: () => ({ func: S, inv: 'none', label: '下属和弦' }) },
            { term: '主和弦', out: () => ({ func: T, inv: 'none', label: '主和弦' }) },
            { term: '属和弦', out: () => ({ func: D, inv: 'none', label: '属和弦' }) }
        ].sort((a, b) => b.term.length - a.term.length);
        const termRe = new RegExp(ruleList.map(r => r.term).join('|'), 'g');
        const hits = [];
        let m;
        while ((m = termRe.exec(body)) !== null) {
            const rule = ruleList.find(r => r.term === m[0]);
            if (rule) hits.push(rule);
        }
        const seq = [];
        hits.forEach(h => {
            const out = h.out();
            if (out.repeat) {
                const prev = seq[seq.length - 1];
                if (prev) seq.push({ func: prev.func, inv: prev.inv, label: prev.label });
            } else {
                seq.push(out);
            }
        });
        return seq.length ? seq : null;
    }

    // 从连接题题干解析每个和弦的「排列法 / 单复音程」写作要求（按和弦位置对齐）
    function quizExpectedChordRules(q) {
        const text = String(q && q.text ? q.text : '');
        if (!text) return null;
        let body = text;
        const reqIdx = text.indexOf('要求：');
        if (reqIdx >= 0) body = text.slice(reqIdx + 3);
        const terms = ['终止四六和弦','下属四六和弦','主四六和弦','属四六和弦','下属六和弦','主六和弦','属六和弦','属七和弦','同和弦转换','下属三和弦','主三和弦','属三和弦','下属和弦','主和弦','属和弦'].sort((a, b) => b.length - a.length);
        const termRe = new RegExp(terms.join('|'), 'g');
        const spans = [];
        let m;
        while ((m = termRe.exec(body)) !== null) spans.push({ idx: m.index, term: m[0] });
        if (!spans.length) return null;
        const rules = [];
        for (let i = 0; i < spans.length; i++) {
            const start = spans[i].idx;
            const end = (i + 1 < spans.length) ? spans[i + 1].idx : body.length;
            const seg = body.slice(start, end);
            let arrangement = null, tbInterval = null;
            if (/密集排列/.test(seg)) arrangement = 'close';
            else if (/开放排列/.test(seg)) arrangement = 'open';
            const im = seg.match(/第\s*3、4\s*声部之间为(单音程|复音程)/);
            if (im) tbInterval = (im[1] === '单音程') ? 'simple' : 'compound';
            rules.push({ arrangement, tbInterval });
        }
        return rules;
    }

    // 和弦 4 项（A/T/B 声部音 + 和弦标记）得分比例（0~1）；兼容旧数据只有 score 的情况
    function quizResultPartsRatio(r) {
        if (r && r.parts) {
            const p = r.parts;
            const sum = (Number(p.A) || 0) + (Number(p.T) || 0) + (Number(p.B) || 0) + (Number(p.label) || 0);
            return Math.max(0, Math.min(1, sum / 4));
        }
        return Math.max(0, Math.min(1, (Number(r && r.score) || 0) / 5));
    }

    // 主观题（连接/配和声）评分
    function quizScoreSubjective(q, ans) {
        const full = Number(q && q.score) || 0;
        if (typeof ans === 'number') return Math.max(0, Math.min(ans, full));
        const data = (ans && typeof ans === 'object') ? ans : {};
        // 学生在答题页没有主动选调（keySet === false）时，调性项不得分
        const keyIndex = (data.keySet === false) ? -1 : ((typeof data.keyIndex === 'number') ? data.keyIndex : -1);
        const results = (Array.isArray(data.checkResults) ? data.checkResults : []).filter(Boolean);
        if (!results.length) return 0;
        const expectedKey = quizExpectedKeyIndex(q);
        const hasKeyCheck = expectedKey >= 0;
        const keyPoints = hasKeyCheck ? 2 : 0;
        const restTotal = Math.max(0, full - keyPoints);

        if (q.type === 'link') {
            // 连接题：调选择 2 分 + 每和弦（A/T/B 声部音 + 和弦标记 4 项平分）(总分-2)/N
            const chordN = Math.max(1, Math.round(restTotal / 4));
            const chords = results.slice()
                .sort((a, b) => (a.m - b.m) || ((a.beat || 0) - (b.beat || 0)))
                .slice(0, chordN);
            const perChord = chordN ? restTotal / chordN : 0;
            let score = (hasKeyCheck && keyIndex === expectedKey) ? keyPoints : (hasKeyCheck ? 0 : 2);
            chords.forEach(r => {
                if (r.parts) { score += perChord * quizResultPartsRatio(r); return; }
                // 旧版保存记录（无 parts）：保持原算法
                const errors = r.errors || [];
                if (errors.indexOf('该拍位四声部不完整') >= 0 || errors.indexOf('无法识别为和弦') >= 0) return;
                const labelPoints = Math.min(1, perChord);
                const notePoints = Math.max(0, perChord - labelPoints);
                const labelOk = errors.indexOf('标记与和弦不符') < 0;
                if (labelOk) score += labelPoints;
                const noteRaw = Math.max(0, (Number(r.score) || 0) - (labelOk ? 1 : 0));
                score += notePoints * Math.min(1, noteRaw / 3);
            });
            return Math.max(0, Math.min(full, Math.round(score * 10) / 10));
        }

        // 配和声：调式调性 2 分；其余分数 ÷ 当前题和弦数量 = 每个和弦得分；
        // 每个和弦由第 2/3/4 声部音（A/T/B）及和弦标记 4 项平分（各占 1/4）
        // 总分始终不超过题目总分 q.score
        const counted = results.slice()
            .sort((a, b) => (a.m - b.m) || ((a.beat || 0) - (b.beat || 0)));
        // 分母 = 必答和弦位 + 扩展和弦位（检查结果已为每个必答位补齐条目，缺标记条目为 0 分）
        const expectedCount = (Number(data.requiredChordCount) || 0) + (Number(data.optionalChordCount) || 0);
        const chordCount = Math.max(1, counted.length, expectedCount);
        const perChord = restTotal / chordCount;
        let score = (hasKeyCheck && keyIndex === expectedKey) ? keyPoints : 0;
        counted.forEach(r => {
            score += perChord * quizResultPartsRatio(r);
        });
        return Math.max(0, Math.min(full, Math.round(score * 10) / 10));
    }

    function quizPrev() { if (session && session.index > 0) { session.index--; quizSaveDraft(); quizRenderQuestion(); } }
    function quizNext() { if (session && session.index < session.questions.length - 1) { session.index++; quizSaveDraft(); quizRenderQuestion(); } }

    // ==================== 答题卡（交卷前核对/修改） ====================
    function quizOpenSheet() {
        if (!session) return;
        const order = ['choice', 'judge', 'link', 'analysis', 'harmonize'];
        const groups = order.filter(t => session.questions.some(q => q.type === t));
        const CN_NUM = ['一', '二', '三', '四', '五'];

        let html = '';
        groups.forEach((type, gi) => {
            const qs = session.questions.filter(q => q.type === type);
            html += `<div class="quiz-sheet-group">
                <div class="quiz-sheet-group-title">${CN_NUM[gi]}、${TYPES[type]}（${qs.length} 题）</div>
                <div class="quiz-sheet-group-items">` +
                qs.map(q => {
                    const idx = session.questions.indexOf(q);
                    const ans = session.answers[q.id];
                    let status;
                    if (q.type === 'link' || q.type === 'harmonize') { const sc = quizSubjScore(ans); status = (sc != null) ? (sc + ' 分') : '未答'; }
                    else if (q.type === 'analysis') status = quizIsEmpty(ans) ? '未答' : '已答';
                    else status = (ans === undefined || ans === '') ? '未答' : '已答';
                    const empty = quizIsEmpty(ans);
                    const text = (q.text || '').replace(/\s+/g, ' ').trim();
                    return `<button class="quiz-sheet-item ${empty ? 'empty' : 'done'}" data-index="${idx}">
                        <span class="quiz-sheet-no">${qs.indexOf(q) + 1}.</span>
                        <span class="quiz-sheet-text">${escapeHtml(text)}</span>
                        <span class="quiz-sheet-status">${status}</span>
                    </button>`;
                }).join('') +
                `</div></div>`;
        });
        $('quiz-sheet-list').innerHTML = html;
        $('quiz-sheet-modal').style.display = 'flex';
    }

    function quizSheetJump(index) {
        if (!session) return;
        session.index = Number(index);
        quizSaveDraft();
        $('quiz-sheet-modal').style.display = 'none';
        quizRenderQuestion();
    }

    function quizDoSubmit() {
        if (!session) return;
        $('quiz-sheet-modal').style.display = 'none';
        const unanswered = session.questions.filter(q => quizIsEmpty(session.answers[q.id])).length;
        if (unanswered > 0) {
            if (!confirm('还有 ' + unanswered + ' 题未作答，确定交卷吗？')) return;
        }
        session.submitted = true;
        quizClearDraft();
        if (typeof hwClearDraftsByPrefix === 'function') hwClearDraftsByPrefix('quiz_' + session.chapterId + '_');
        quizShowResult();
    }

    // ==================== 评分与结果 ====================
    function quizNormAnswer(v) {
        if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
        return String(v == null ? '' : v).trim().toUpperCase();
    }

    function quizComputeResult() {
        const typeScores = {};
        let totalScore = 0, correct = 0;
        session.questions.forEach(q => {
            const ans = session.answers[q.id];
            if (!typeScores[q.type]) typeScores[q.type] = { total: 0, got: 0, correct: 0, cnt: 0 };
            const ts = typeScores[q.type];
            ts.cnt += 1;
            // 每题总分即该题上限：分母始终为题目分值，得分不得超过该分值
            const questionTotal = Number(q.score) || 0;

            let got = 0, isCorrect = false;
            if (q.type === 'choice' || q.type === 'judge') {
                const a = quizNormAnswer(ans);
                const c = quizNormAnswer(q.answer);
                isCorrect = a !== '' && a === c;
                got = isCorrect ? questionTotal : 0;
            } else if (q.type === 'link' || q.type === 'harmonize') {
                got = quizScoreSubjective(q, ans);
                isCorrect = questionTotal > 0 && got >= questionTotal * 0.6; // 主观题 ≥60% 记为达标
            } else if (q.type === 'analysis') {
                const stu = (ans && typeof ans === 'object') ? ans : { key: '', measures: ['', '', '', ''] };
                const std = (q.answer && typeof q.answer === 'object') ? q.answer : { key: '', measures: ['', '', '', ''] };
                // 调性答案：老师填了就用；没填但题目带 MusicXML 时，用自动解析出的调
                const stdKey = (std.key && std.key.trim())
                    ? std.key
                    : ((typeof q.autoKey === 'number' && q.autoKey >= 0) ? quizKeyLabel(q.autoKey) : '');

                // 分析题：每题固定 5 空（调性 1 空 + 小节1~4 各 1 空），每空 q.score / 5 分
                // 无论老师是否把 4 个小节答案都填满，题目满分都必须是 q.score（如 15 分 × 2 题 = 30 分）
                const boxScore = questionTotal / 5;
                got = 0;

                // 调性框
                if (stdKey && quizAnalysisMatch(stu.key, stdKey)) got += boxScore;

                // 每小节框：小节内按和弦数均摊该小节总分
                (std.measures || []).forEach((s, i) => {
                    if (!s || !s.trim()) return;
                    const stdChords = quizChordTokens(s);
                    if (!stdChords.length) return;
                    const stuChords = quizChordTokens((stu.measures && stu.measures[i]) || '');
                    const perChord = boxScore / stdChords.length;
                    stdChords.forEach((sc, ci) => {
                        if ((stuChords[ci] || '') === sc) got += perChord;
                    });
                });

                got = Math.round(got * 10) / 10;
                isCorrect = questionTotal > 0 && got >= questionTotal - 0.01;
            }
            // 所有题型统一封顶，确保单题得分不超过题目总分
            got = Math.max(0, Math.min(questionTotal, Math.round(got * 10) / 10));
            ts.total += questionTotal;
            ts.got += got;
            if (isCorrect) { ts.correct += 1; correct++; }
        });
        Object.keys(typeScores).forEach(k => { totalScore += typeScores[k].got; });
        return { typeScores, totalScore, correct, total: session.questions.length };
    }

    function recordResult(r) {
        const key = recordKey();
        if (!key) return;
        try {
            let arr = [];
            const raw = localStorage.getItem(key);
            if (raw) arr = JSON.parse(raw);
            if (!Array.isArray(arr)) arr = [];
            arr.push({
                time: new Date().toISOString(),
                chapterId: session.chapterId,
                chapterTitle: chapterTitle(session.chapterId),
                totalScore: r.totalScore,
                correct: r.correct,
                total: r.total,
                typeScores: r.typeScores
            });
            localStorage.setItem(key, JSON.stringify(arr));
        } catch (e) { }
    }

    function quizShowResult() {
        const r = quizComputeResult();
        recordResult(r);
        const ui = (typeof appState !== 'undefined' && appState.userInfo) ? appState.userInfo : {};
        $('quiz-end-school').textContent = ui.school || '—';
        $('quiz-end-major-class').textContent = ui.majorClass || '—';
        $('quiz-end-name').textContent = ui.name || '—';
        $('quiz-end-teacher').textContent = ui.teacher || '—';
        $('quiz-complete-name').textContent = chapterTitle(session.chapterId) + ' · 测试完成';
        $('quiz-total-score').textContent = r.totalScore;
        $('quiz-total-correct').textContent = r.correct + ' / ' + r.total;

        const lines = Object.keys(r.typeScores).map(k => {
            const ts = r.typeScores[k];
            return `<p>${TYPES[k] || k}：<strong>${ts.got}</strong> / ${ts.total} 分（答对 ${ts.correct}/${ts.cnt} 题）</p>`;
        });
        $('quiz-type-scores').innerHTML = lines.join('') || '<p>无题目</p>';
        pageManager.switchToPage('quiz-complete-page');
    }

    function downloadText(content, filename, mime) {
        const blob = new Blob([content], { type: mime + ';charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
    }
    function fileTimestamp() {
        const d = new Date();
        const p = n => String(n).padStart(2, '0');
        return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '_' + p(d.getHours()) + p(d.getMinutes());
    }

    // 导出成绩为图片（复用 app.js 的 downloadCanvasPng / wrapLines / addExportWatermark）
    function quizExportImage() {
        const r = quizComputeResult();
        const ui = (typeof appState !== 'undefined' && appState.userInfo) ? appState.userInfo : {};
        const pad = 24, scale = 2, contentW = 720;
        const maxTextW = contentW - pad * 2;
        const probe = document.createElement('canvas').getContext('2d');
        const F = '-apple-system,PingFang SC,Microsoft YaHei,sans-serif';

        const blocks = [];
        blocks.push({ text: '🎼 章节测验成绩单', font: 'bold 22px ' + F, lineH: 34, color: '#6a1b9a' });
        blocks.push({ text: '姓名：' + (ui.name || '—') + '    班级：' + (ui.majorClass || '—') + '    学校：' + (ui.school || '—'), font: '13px ' + F, lineH: 20, color: '#555' });
        blocks.push({ text: '指导教师：' + (ui.teacher || '—') + '    章节：' + chapterTitle(session.chapterId), font: '13px ' + F, lineH: 20, color: '#555' });
        blocks.push({ text: '总分：' + r.totalScore + ' 分    正确题数：' + r.correct + ' / ' + r.total, font: 'bold 16px ' + F, lineH: 24, color: '#c62828' });
        Object.keys(r.typeScores).forEach(k => {
            const ts = r.typeScores[k];
            blocks.push({ text: (TYPES[k] || k) + '：' + ts.got + ' / ' + ts.total + ' 分（答对 ' + ts.correct + '/' + ts.cnt + ' 题）', font: '13px ' + F, lineH: 20, color: '#333' });
        });
        blocks.push({ text: '导出时间：' + new Date().toLocaleString('zh-CN'), font: '12px ' + F, lineH: 18, color: '#999' });

        let totalH = pad;
        blocks.forEach((b, i) => {
            probe.font = b.font;
            b.lines = (typeof wrapLines === 'function') ? wrapLines(probe, b.text, maxTextW) : [b.text];
            totalH += b.lines.length * b.lineH;
            totalH += (i === 0 ? 18 : 6);
        });
        totalH += pad;

        const canvas = document.createElement('canvas');
        canvas.width = contentW * scale;
        canvas.height = Math.ceil(totalH) * scale;
        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, contentW, Math.ceil(totalH));
        ctx.textBaseline = 'top';
        let ly = pad;
        blocks.forEach((b, i) => {
            ctx.fillStyle = b.color;
            ctx.font = b.font;
            b.lines.forEach(line => { ctx.fillText(line, pad, ly); ly += b.lineH; });
            ly += (i === 0 ? 18 : 6);
        });

        downloadCanvasPng(canvas, '题库成绩_' + (ui.name || '学生') + '_' + fileTimestamp());
    }

    // ==================== 页面入口 ====================
    function openManage() {
        setHint('⏳ 题库正在加载…');
        loadBank(() => {
            renderChapterSelect();
            renderQuestionList();
            setHint('');
            pageManager.switchToPage('bank-manage-page');
        });
    }

    function openStudentQuiz() {
        const hint = document.getElementById('practice-mode-hint');
        if (hint) hint.textContent = '题库正在加载，请稍候…';
        loadBankIndex(() => {
            const wrap = $('quiz-chapter-select-wrap');
            const list = $('quiz-chapter-list');
            $('quiz-question-wrap').style.display = 'none';
            wrap.style.display = '';
            const chs = (bankIndex && bankIndex.chapters) || [];
            // 按教材章节顺序列出有题的章节
            const ordered = chapters().filter(c => chs.some(x => Number(x.id) === Number(c.id)));
            if (!ordered.length) {
                list.innerHTML = '<div class="bank-empty">题库暂无题目，请联系老师导入。</div>';
            } else {
                list.innerHTML = ordered.map(c => {
                    const meta = chs.find(x => Number(x.id) === Number(c.id));
                    const cnt = (meta && meta.count) || 0;
                    return `<button class="quiz-chapter-btn" data-chapter="${c.id}">${c.title}<span class="quiz-chapter-cnt">${cnt} 题</span></button>`;
                }).join('');
            }
            const composeBtn = $('quiz-compose-entry');
            if (composeBtn) {
                const majorClass = (typeof appState !== 'undefined' && appState.userInfo) ? (appState.userInfo.majorClass || '') : '';
                composeBtn.style.display = (majorClass === '任课教师') ? '' : 'none';
            }
            pageManager.switchToPage('quiz-page');
            // 有未提交的暂存卷：提示继续作答（刷新/关闭浏览器后可恢复）
            const draft = quizReadDraft();
            if (draft && ordered.some(c => Number(c.id) === Number(draft.chapterId))) {
                if (confirm('检测到上次「' + chapterTitle(draft.chapterId) + '」还有未提交的作答，是否继续作答？')) {
                    ensureChapterLoaded(draft.chapterId, () => quizStart(draft.chapterId));
                }
            }
        });
    }

    // 根据「专业班级」栏是否为「任课教师」控制教师入口可见性
    function refreshEntryVisibility() {
        const teacherBtn = $('quiz-teacher-entry');
        if (!teacherBtn) return;
        const majorClass = (typeof appState !== 'undefined' && appState.userInfo) ? (appState.userInfo.majorClass || '') : '';
        teacherBtn.style.display = (majorClass === '任课教师') ? '' : 'none';
    }

    // ==================== 组卷 ====================
    const COMPOSE_TYPES = ['choice', 'judge', 'link', 'analysis', 'harmonize'];
    let composeConfig = {};
    function initComposeConfig() {
        const defaults = {
            choice: { count: 5, score: 2 },
            judge: { count: 0, score: 0 },
            link: { count: 2, score: 10 },
            analysis: { count: 2, score: 15 },
            harmonize: { count: 1, score: 40 }
        };
        composeConfig = {};
        COMPOSE_TYPES.forEach(t => { composeConfig[t] = { ...defaults[t] }; });
    }
    function renderComposeRows() {
        const wrap = $('quiz-compose-rows');
        if (!wrap) return;
        wrap.innerHTML = COMPOSE_TYPES.map(t => {
            const c = composeConfig[t] || { count: 0, score: 0 };
            return `<div class="compose-row">
                <span class="compose-type">${TYPES[t]}</span>
                <label>数量<input type="number" class="compose-count" data-type="${t}" value="${c.count}" min="0"></label>
                <label>每题分值<input type="number" class="compose-score" data-type="${t}" value="${c.score}" min="0" step="0.5"></label>
            </div>`;
        }).join('');
        updateComposeTotal();
    }
    function updateComposeTotal() {
        let total = 0;
        COMPOSE_TYPES.forEach(t => { total += (composeConfig[t].count || 0) * (composeConfig[t].score || 0); });
        const el = $('quiz-compose-total');
        if (!el) return;
        el.textContent = Math.round(total * 10) / 10;
        el.style.color = (Math.abs(total - 100) < 0.01) ? '#2e7d32' : '#c62828';
    }
    function openComposeModal() {
        // 组卷需要用到全部章节的题目，先按需加载完整题库
        loadBank(() => {
            initComposeConfig();
            renderComposeRows();
            $('quiz-compose-modal').style.display = 'flex';
        });
    }
    async function generateCompose() {
        const total = COMPOSE_TYPES.reduce((s, t) => s + (composeConfig[t].count || 0) * (composeConfig[t].score || 0), 0);
        if (Math.abs(total - 100) > 0.01) { alert('总分需为 100 分（当前 ' + Math.round(total * 10) / 10 + ' 分）'); return; }

        const pools = {};
        for (const t of COMPOSE_TYPES) {
            const need = (composeConfig[t].count || 0) * 3;
            if (need === 0) { pools[t] = []; continue; }
            const all = bank.filter(q => q.type === t);
            if (all.length < need) { alert(TYPES[t] + ' 题库不足：需要 ' + need + ' 道（每套 ' + composeConfig[t].count + ' 道 × 3 套），现有 ' + all.length + ' 道'); return; }
            pools[t] = all.slice().sort(() => Math.random() - 0.5).slice(0, need);
        }

        const papers = [[], [], []];
        for (const t of COMPOSE_TYPES) {
            const per = composeConfig[t].count || 0;
            for (let p = 0; p < 3; p++) papers[p] = papers[p].concat(pools[t].slice(p * per, (p + 1) * per));
        }
        for (let i = 0; i < 3; i++) await downloadPaper(papers[i], i + 1);

        $('quiz-compose-modal').style.display = 'none';
        alert('已生成 3 套 Word 试卷，请查看浏览器下载');
    }

    async function downloadPaper(qs, index) {
        const order = COMPOSE_TYPES.filter(t => (composeConfig[t].count || 0) > 0);
        let html = '\ufeff<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View></w:WordDocument></xml><![endif]--><style>body{font-family:SimSun,serif;font-size:14px;}img{height:auto;}.q{margin:10px 0;}h2{color:#333;}table{border-collapse:collapse;}</style></head><body>';
        html += `<h1 style="text-align:center;">和声学综合考试 · 第 ${index} 套</h1>`;
        html += '<p>姓名：__________　班级：__________　学号：__________</p>';
        for (let gi = 0; gi < order.length; gi++) {
            const t = order[gi];
            const typeQs = qs.filter(q => q.type === t);
            if (!typeQs.length) continue;
            const perScore = composeConfig[t].score;
            html += `<h2>${'一二三四五'[gi]}、${TYPES[t]}（每题 ${perScore} 分，共 ${typeQs.length} 题，${Math.round(perScore * typeQs.length * 10) / 10} 分）</h2>`;
            for (let qi = 0; qi < typeQs.length; qi++) {
                const q = typeQs[qi];
                html += `<div class="q"><p><b>${qi + 1}.</b> ${escapeHtml(q.text)}</p>`;
                if (q.musicxml) {
                    // 有 MusicXML 的题直接渲染成谱例图（更清晰统一），清理过旧题干图后也不会缺图
                    try {
                        const png = await scoreToPng(q);
                        html += `<img src="${png.dataUrl}" width="${q.type === 'link' ? 302 : 567}">`;
                    } catch (e) {
                        if (q.image) html += `<img src="${q.image}" width="${q.type === 'link' ? 302 : 567}">`;
                    }
                } else if (q.image) {
                    html += `<img src="${q.image}" width="${q.type === 'link' ? 302 : 567}">`;
                }
                if (q.type === 'choice' && q.options.length) html += '<p>' + q.options.map(o => o.label + '. ' + escapeHtml(o.text)).join('　') + '</p>';
                else if (q.type === 'judge') html += '<p>（　）　对 / 错</p>';
                else if (q.type === 'link' || q.type === 'harmonize') html += '<p>（在五线谱上作答）</p>';
                else if (q.type === 'analysis') html += '<p>调式调性：____________　和弦级数：____________________</p>';
                html += '</div>';
            }
        }
        html += await buildAnswerSheet(qs);
        html += '</body></html>';
        downloadText(html, '和声学试卷_第' + index + '套.doc', 'application/msword');
    }

    async function buildAnswerSheet(qs) {
        let sheet = '<h2 style="page-break-before:always; text-align:center;">答　题　卡</h2>';
        sheet += '<p>姓名：__________　班级：__________　学号：__________</p>';

        const order = COMPOSE_TYPES.filter(t => (composeConfig[t].count || 0) > 0);
        for (let gi = 0; gi < order.length; gi++) {
            const t = order[gi];
            const typeQs = qs.filter(q => q.type === t);
            if (!typeQs.length) continue;
            const cn = '一二三四五'[gi];

            if (t === 'choice') {
                sheet += `<h3>${cn}、选择题（在选项上打√）</h3><table>`;
                typeQs.forEach((q, i) => { sheet += `<tr><td style="padding:4px 8px;">${i + 1}.</td><td style="padding:4px 8px;">A（　）　B（　）　C（　）　D（　）</td></tr>`; });
                sheet += '</table>';
            } else if (t === 'judge') {
                sheet += `<h3>${cn}、判断题（在对/错上打√）</h3><table>`;
                typeQs.forEach((q, i) => { sheet += `<tr><td style="padding:4px 8px;">${i + 1}.</td><td style="padding:4px 8px;">对（　）　错（　）</td></tr>`; });
                sheet += '</table>';
            } else if (t === 'analysis') {
                sheet += `<h3>${cn}、分析题（填空）</h3>`;
                typeQs.forEach((q, i) => {
                    sheet += `<p>${i + 1}. 调式调性：__________</p>`;
                    sheet += `<p>　小节1：__________　小节2：__________</p>`;
                    sheet += `<p>　小节3：__________　小节4：__________</p>`;
                });
            } else if (t === 'link') {
                sheet += `<h3>${cn}、连接题（在大谱表上作答）</h3>`;
                const staffImg = await generateBlankStaffBase64(1, true);
                typeQs.forEach((q, i) => { sheet += `<p>第 ${i + 1} 题：</p><img src="${staffImg}" width="302">`; });
            } else if (t === 'harmonize') {
                sheet += `<h3>${cn}、配和声题（在大谱表上作答）</h3>`;
                const staffImg = await generateBlankStaffBase64(2);
                typeQs.forEach((q, i) => { sheet += `<p>第 ${i + 1} 题：</p><img src="${staffImg}" width="567">`; });
            }
        }
        return sheet;
    }

    // 生成空白大谱表（VexFlow：连续谱表，仅右端终止线）→ PNG base64
    function generateBlankStaffBase64(lines = 1, compact = false) {
        return new Promise((resolve) => {
            try {
                const container = document.createElement('div');
                const leftPad = 50;
                const staveW = compact ? 222 : 660;
                const systemH = compact ? 189 : 265;
                const W = leftPad + staveW + 30;
                const H = systemH * lines + 20;
                const renderer = new Vex.Flow.Renderer(container, Vex.Flow.Renderer.Backends.SVG);
                renderer.resize(W, H);
                const context = renderer.getContext();

                for (let li = 0; li < lines; li++) {
                    const top = li * systemH;
                    const trebleY = top + (compact ? 7 : 40);
                    const bassY = top + (compact ? 122 : 165);
                    const treble = new Vex.Flow.Stave(leftPad, trebleY, staveW, { space_between_lines: 15 });
                    const bass = new Vex.Flow.Stave(leftPad, bassY, staveW, { space_between_lines: 15 });
                    treble.addClef('treble');
                    bass.addClef('bass');
                    treble.setBegBarType(Vex.Flow.Barline.type.NONE).setEndBarType(Vex.Flow.Barline.type.NONE);
                    bass.setBegBarType(Vex.Flow.Barline.type.NONE).setEndBarType(Vex.Flow.Barline.type.NONE);
                    treble.setContext(context).draw();
                    bass.setContext(context).draw();
                    new Vex.Flow.StaveConnector(treble, bass).setType('brace').setContext(context).draw();
                    new Vex.Flow.StaveConnector(treble, bass).setType('singleLeft').setContext(context).draw();
                    new Vex.Flow.StaveConnector(treble, bass).setType('boldDoubleRight').setContext(context).draw();
                }

                const svg = container.querySelector('svg');
                const xml = new XMLSerializer().serializeToString(svg);
                const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = W * 2; canvas.height = H * 2;
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    URL.revokeObjectURL(url);
                    resolve(canvas.toDataURL('image/png'));
                };
                img.onerror = () => { URL.revokeObjectURL(url); resolve(''); };
                img.src = url;
            } catch (e) { resolve(''); }
        });
    }

    // ==================== 导出 Word（docx，谱例转图片嵌入） ====================
    function docxEsc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function docxParagraph(text) {
        const lines = String(text == null ? '' : text).split('\n');
        const runs = lines.map((ln, i) => `<w:r>${i ? '<w:br/>' : ''}<w:t xml:space="preserve">${docxEsc(ln)}</w:t></w:r>`).join('');
        return `<w:p>${runs}</w:p>`;
    }
    function docxHeading(text, level) {
        const style = level === 1 ? 'Heading1' : 'Heading2';
        return `<w:p><w:pPr><w:pStyle w:val="${style}"/></w:pPr><w:r><w:t xml:space="preserve">${docxEsc(text)}</w:t></w:r></w:p>`;
    }
    function docxImage(relId, id, wPx, hPx) {
        const MAX = 5700000;   // ≈ 6.2 英寸，适配 A4 页宽
        let cx = Math.round((wPx || 600) * 9525);
        let cy = Math.round((hPx || 200) * 9525);
        if (cx > MAX) { cy = Math.round(cy * MAX / cx); cx = MAX; }
        return `<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing>`
            + `<wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/>`
            + `<wp:docPr id="${id}" name="Picture ${id}"/><a:graphic>`
            + `<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic>`
            + `<pic:nvPicPr><pic:cNvPr id="${id}" name="image${id}.png"/><pic:cNvPicPr/></pic:nvPicPr>`
            + `<pic:blipFill><a:blip r:embed="${relId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>`
            + `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>`
            + `<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData>`
            + `</a:graphic></wp:inline></w:drawing></w:r></w:p>`;
    }
    const DOCX_STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="240" w:after="120"/><w:jc w:val="center"/></w:pPr><w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="200" w:after="100"/></w:pPr><w:rPr><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr></w:style>
</w:styles>`;

    // 解析 data URL → { ext, base64 }
    function parseDataUrl(dataUrl) {
        const m = /^data:image\/([a-zA-Z0-9.+-]+);base64,(.*)$/.exec(String(dataUrl || ''));
        if (!m) return null;
        let ext = m[1].toLowerCase();
        if (ext === 'jpeg') ext = 'jpg';
        if (ext === 'svg+xml') return null;   // docx 不直接支持 SVG
        return { ext: ext, base64: m[2] };
    }
    // 附件（相对路径超链接）：📎 附件：xxx.musicxml
    function docxHyperlink(relId, text) {
        return `<w:p><w:r><w:t xml:space="preserve">📎 附件：</w:t></w:r>`
            + `<w:hyperlink r:id="${relId}"><w:r><w:rPr><w:u w:val="single"/><w:color w:val="0563C1"/></w:rPr>`
            + `<w:t xml:space="preserve">${docxEsc(text)}</w:t></w:r></w:hyperlink></w:p>`;
    }
    // blocks: [{kind:'h1'|'h2'|'p'|'img'|'link', text, dataUrl, w, h, target}]
    async function buildDocx(blocks) {
        const images = [];
        const links = [];
        let body = '';
        blocks.forEach(b => {
            if (!b) return;
            if (b.kind === 'img' && b.dataUrl) {
                const info = parseDataUrl(b.dataUrl);
                if (!info) return;
                const id = images.length + 1;
                images.push({ id: id, base64: info.base64, ext: info.ext });
                body += docxImage('rIdImg' + id, 100 + id, b.w, b.h);
            } else if (b.kind === 'link' && b.target) {
                const id = links.length + 1;
                links.push({ id: id, target: b.target });
                body += docxHyperlink('rIdLink' + id, b.text);
            } else if (b.kind === 'h1') body += docxHeading(b.text, 1);
            else if (b.kind === 'h2') body += docxHeading(b.text, 2);
            else body += docxParagraph(b.text);
        });
        const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
<w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="851" w:footer="992" w:gutter="0"/></w:sectPr></w:body></w:document>`;
        const ct = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`;
        const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;
        const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`
            + images.map(im => `<Relationship Id="rIdImg${im.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image${im.id}.${im.ext}"/>`).join('')
            + links.map(l => `<Relationship Id="rIdLink${l.id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${docxEsc(l.target)}" TargetMode="External"/>`).join('')
            + `</Relationships>`;
        const zip = new JSZip();
        zip.file('[Content_Types].xml', ct);
        zip.folder('_rels').file('.rels', rels);
        const word = zip.folder('word');
        word.file('document.xml', doc);
        word.file('styles.xml', DOCX_STYLES);
        word.folder('_rels').file('document.xml.rels', docRels);
        const media = word.folder('media');
        images.forEach(im => media.file('image' + im.id + '.' + im.ext, im.base64, { base64: true }));
        return zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    }
    function safeFilename(s) {
        return String(s || '导出').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 60);
    }
    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
    }

    // SVG → PNG（谱例导出用）
    function svgToPng(svg, scale) {
        return new Promise((resolve, reject) => {
            try {
                const w = Math.max(1, (svg.width && svg.width.baseVal) ? svg.width.baseVal.value : 800);
                const h = Math.max(1, (svg.height && svg.height.baseVal) ? svg.height.baseVal.value : 200);
                const clone = svg.cloneNode(true);
                clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                clone.setAttribute('width', w);
                clone.setAttribute('height', h);
                const xml = new XMLSerializer().serializeToString(clone);
                const img = new Image();
                img.onload = () => {
                    const s = scale || 2;
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.round(w * s);
                    canvas.height = Math.round(h * s);
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve({ dataUrl: canvas.toDataURL('image/png'), w: w, h: h });
                };
                img.onerror = () => reject(new Error('谱例转图片失败'));
                img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
            } catch (e) { reject(e); }
        });
    }
    // 题目谱例（MusicXML）→ PNG
    async function scoreToPng(q) {
        const xml = await quizLoadXml(q);
        const parsed = quizParseXml(xml);
        const host = document.createElement('div');
        host.style.cssText = 'position:fixed;left:-9999px;top:0;width:900px;background:#fff;';
        document.body.appendChild(host);
        try {
            if (typeof renderParsedMusicXml !== 'function') throw new Error('谱例渲染器未就绪');
            renderParsedMusicXml(host, parsed, { maxWidth: 900, systemH: 190 });
            const svg = host.querySelector('svg');
            if (!svg) throw new Error('谱例渲染失败');
            return await svgToPng(svg, 2);
        } finally { host.remove(); }
    }
    function answerTextOf(q) {
        if (q.type === 'choice') return '答案：' + (q.answer || '—');
        if (q.type === 'judge') return '答案：' + (q.answer ? '对' : '错');
        if (q.type === 'analysis') {
            const a = (q.answer && typeof q.answer === 'object') ? q.answer : { key: '', measures: [] };
            const ms = (a.measures || []).map((m, i) => m ? ('小节' + (i + 1) + '：' + m) : '').filter(Boolean).join('；');
            return '参考答案：' + (a.key || '—') + (ms ? '　' + ms : '');
        }
        const k = (typeof q.autoKey === 'number' && q.autoKey >= 0) ? quizKeyLabel(q.autoKey) : '';
        const ak = (typeof q.answerKey === 'number' && q.answerKey >= 0) ? quizKeyLabel(q.answerKey) : '';
        return '参考答案：' + (ak || k || '见谱例');
    }

    // 生成章节 Word 的段落序列；withAttachments=true 时，每题谱例下加「📎 附件」链接行
    async function buildChapterBlocks(qs, withAttachments) {
        const blocks = [];
        const music = [];   // [{ n, file, q }]
        blocks.push({ kind: 'h1', text: chapterTitle(manageChapter) + ' · 题库' });
        const total = Math.round(qs.reduce((s, q) => s + (Number(q.score) || 0), 0) * 10) / 10;
        blocks.push({ kind: 'p', text: '班级：____________　姓名：____________　学号：__________' });
        blocks.push({ kind: 'p', text: '共 ' + qs.length + ' 题，总分 ' + total + ' 分。' });
        const ORDER = ['choice', 'judge', 'link', 'analysis', 'harmonize'];
        let n = 0;
        for (const t of ORDER) {
            const list = qs.filter(q => q.type === t);
            if (!list.length) continue;
            blocks.push({ kind: 'h2', text: TYPES[t] });
            for (const q of list) {
                n++;
                blocks.push({ kind: 'p', text: n + '. ' + (q.text || '') + '　（' + q.score + ' 分）' });
                if (q.musicxml) {
                    try {
                        const png = await scoreToPng(q);
                        blocks.push({ kind: 'img', dataUrl: png.dataUrl, w: png.w, h: png.h });
                    } catch (e) {
                        blocks.push({ kind: 'p', text: '［谱例渲染失败：' + (e.message || e) + '］' });
                    }
                    const fileName = String(n).padStart(2, '0') + '_' + safeFilename((q.text || '题').slice(0, 14)) + '.musicxml';
                    const relPath = 'musicxml/' + fileName;
                    music.push({ n: n, file: relPath, q: q });
                    if (withAttachments) blocks.push({ kind: 'link', text: fileName, target: relPath });
                } else if (q.image) {
                    blocks.push({ kind: 'img', dataUrl: q.image, w: 620, h: 240 });
                }
                if (q.type === 'choice') blocks.push({ kind: 'p', text: (q.options || []).map(o => o.label + '. ' + o.text).join('　') });
                else if (q.type === 'judge') blocks.push({ kind: 'p', text: '（　）对　　（　）错' });
                else if (q.type === 'analysis') blocks.push({ kind: 'p', text: '调式调性：______________　　和弦标记：______________________' });
                else blocks.push({ kind: 'p', text: '（在五线谱上作答）' });
            }
        }
        blocks.push({ kind: 'h1', text: '参考答案' });
        n = 0;
        for (const t of ORDER) {
            const list = qs.filter(q => q.type === t);
            if (!list.length) continue;
            blocks.push({ kind: 'h2', text: TYPES[t] });
            for (const q of list) {
                n++;
                blocks.push({ kind: 'p', text: n + '. ' + answerTextOf(q) });
                if (q.answerImage) blocks.push({ kind: 'img', dataUrl: q.answerImage, w: 620, h: 240 });
            }
        }
        return { blocks: blocks, music: music };
    }

    // 导出本章 Word（.docx）：题干 + 谱例图片 + 选项 + 参考答案
    async function exportChapterWord() {
        const qs = chapterBankQuestions();
        if (!qs.length) { alert('本章暂无题目'); return; }
        setHint('⏳ 正在生成 Word（谱例会渲染成图片嵌入）…');
        try {
            const built = await buildChapterBlocks(qs, false);
            const blob = await buildDocx(built.blocks);
            downloadBlob(blob, safeFilename(chapterTitle(manageChapter) + '_题库') + '.docx');
            setHint('✅ 已导出 Word（' + qs.length + ' 题，谱例已转成图片嵌入）。可直接打印或分发。');
        } catch (e) {
            setHint('❌ 导出失败：' + escapeHtml(e.message || String(e)));
        }
    }

    // 复合导出：一个 zip = Word（可打印）+ 每题 MusicXML（可编辑）+ Word 内可点的相对链接
    async function exportChapterBundle() {
        const qs = chapterBankQuestions();
        if (!qs.length) { alert('本章暂无题目'); return; }
        setHint('⏳ 正在生成复合包（Word + MusicXML）…');
        try {
            const built = await buildChapterBlocks(qs, true);
            const docxBlob = await buildDocx(built.blocks);
            const docxName = safeFilename(chapterTitle(manageChapter) + '_题库') + '.docx';
            const zip = new JSZip();
            zip.file(docxName, docxBlob);
            for (const m of built.music) {
                const xml = await quizLoadXml(m.q);
                zip.file(m.file, xml);
            }
            zip.file('说明.txt',
                '「' + chapterTitle(manageChapter) + '」题库复合包\n'
                + '----------------------------------------\n'
                + '1) ' + docxName + '：Word 正文，谱面是图片，可直接打印或发给同事。\n'
                + '2) musicxml/ 目录：每道题的 MusicXML 源文件，文件名前的数字与 Word 中的题号一致。\n'
                + '3) 在 Word 里每题下方的「📎 附件：xx.musicxml」是相对链接：\n'
                + '   把本压缩包解压后，用 Word 打开 docx，点链接即可用系统默认的打谱软件打开该题谱例。\n'
                + '4) .musicxml 推荐用 Sibelius / MuseScore / Finale 打开，可继续编辑或重新排版。\n'
                + '5) 若系统没有关联 .musicxml，右键选择「打开方式」→ 选打谱软件即可。\n');
            const blob = await zip.generateAsync({ type: 'blob' });
            downloadBlob(blob, safeFilename(chapterTitle(manageChapter) + '_题库_含MusicXML') + '.zip');
            setHint('✅ 已生成复合包：Word（可打印）+ ' + built.music.length + ' 个 MusicXML（可编辑）。解压后一起使用。');
        } catch (e) {
            setHint('❌ 导出失败：' + escapeHtml(e.message || String(e)));
        }
    }
    // 导出本章 MusicXML（zip）：可用 Sibelius / MuseScore 打开继续编辑
    async function exportChapterMusicXml() {
        const qs = chapterBankQuestions().filter(q => q.musicxml);
        if (!qs.length) { alert('本章还没有 MusicXML 谱例'); return; }
        setHint('⏳ 正在打包 MusicXML…');
        try {
            const zip = new JSZip();
            let n = 0;
            for (const q of qs) {
                n++;
                const xml = await quizLoadXml(q);
                zip.file('musicxml/' + String(n).padStart(2, '0') + '_' + safeFilename((q.text || '题').slice(0, 14)) + '.musicxml', xml);
            }
            zip.file('说明.txt', '本压缩包为「' + chapterTitle(manageChapter) + '」的 MusicXML 谱例。\n'
                + '文件名前的数字为题号（与导出的 Word 一致）。\n'
                + '可用 Sibelius / MuseScore / Finale 打开，继续编辑或重新排版。\n');
            const blob = await zip.generateAsync({ type: 'blob' });
            downloadBlob(blob, safeFilename(chapterTitle(manageChapter) + '_MusicXML') + '.zip');
            setHint('✅ 已导出 ' + qs.length + ' 个 MusicXML（zip，可用打谱软件打开）。');
        } catch (e) {
            setHint('❌ 导出失败：' + escapeHtml(e.message || String(e)));
        }
    }

    // ==================== 事件绑定 ====================
    function bindEvents() {
        // 首页入口
        $('save-user')?.addEventListener('click', () => setTimeout(refreshEntryVisibility, 0));
        $('quiz-student-entry')?.addEventListener('click', () => {
            if (!appState.userInfo.saved) { alert('请先填写并保存学生信息'); return; }
            openStudentQuiz();
        });
        $('quiz-teacher-entry')?.addEventListener('click', () => openManage());

        // 管理页
        $('bank-manage-back')?.addEventListener('click', () => pageManager.switchToPage('home-page'));
        $('bank-chapter-select')?.addEventListener('change', e => { manageChapter = e.target.value; setHint(''); renderQuestionList(); });
        $('bank-import-btn')?.addEventListener('click', () => $('bank-file-input').click());
        $('bank-file-input')?.addEventListener('change', e => {
            if (e.target.files && e.target.files.length) importFromFiles(e.target.files);
            e.target.value = '';
        });
        $('bank-add-question-btn')?.addEventListener('click', () => openEditModal(null));
        $('bank-auto-score-btn')?.addEventListener('click', autoScoreTo100);
        $('bank-export-file-btn')?.addEventListener('click', exportBankFile);
        $('clear-bank-cache')?.addEventListener('click', clearLocalBank);
        // 批量贴谱例 / 导出 Word / 导出 MusicXML
        $('bank-batch-score-btn')?.addEventListener('click', openBatchScoreModal);
        $('bank-batch-pick')?.addEventListener('click', () => { const f = $('bank-batch-file'); if (f) f.click(); });
        $('bank-batch-file')?.addEventListener('change', async e => {
            // 先取出文件数组再清空 input（清空会让 FileList 变空）
            const arr = Array.from(e.target.files || []);
            e.target.value = '';
            if (arr.length) await addBatchFiles(arr);
        });
        $('bank-batch-mode')?.addEventListener('change', autoMatchBatch);
        $('bank-batch-cancel')?.addEventListener('click', closeBatchScoreModal);
        $('bank-batch-apply')?.addEventListener('click', applyBatchScores);
        $('bank-export-word-btn')?.addEventListener('click', exportChapterWord);
        $('bank-export-xml-btn')?.addEventListener('click', exportChapterMusicXml);
        $('bank-export-bundle-btn')?.addEventListener('click', exportChapterBundle);
        $('bank-question-list')?.addEventListener('click', e => {
            const btn = e.target.closest('button[data-act]');
            const item = e.target.closest('.bank-item');
            if (!btn || !item) return;
            const id = item.dataset.id;
            if (btn.dataset.act === 'edit') {
                const q = bank.find(b => b.id === id);
                if (q) openEditModal(q);
            } else if (btn.dataset.act === 'score') {
                pickScoreForQuestion(id);
            } else if (btn.dataset.act === 'del') {
                if (confirm('确定删除这道题？')) {
                    const prevBank = bank;
                    bank = bank.filter(b => b.id !== id);
                    if (!saveBank()) { bank = prevBank; return; }
                    renderQuestionList();
                    setHint('✅ 已删除');
                    quizToast('✅ 已删除');
                }
            }
        });
        // 列表里「🎼 贴谱例 / 换谱例」：选完文件后绑定到该题
        $('bank-score-file')?.addEventListener('change', async e => {
            const f = e.target.files && e.target.files[0];
            e.target.value = '';
            if (!f || !scoreTargetId) return;
            const id = scoreTargetId;
            scoreTargetId = null;
            try { await attachScoreToQuestion(id, f); }
            catch (err) { setHint('❌ 谱例读取失败：' + escapeHtml(err && err.message ? err.message : String(err))); }
        });

        // 编辑弹窗
        $('quiz-edit-cancel')?.addEventListener('click', closeEditModal);
        $('quiz-edit-save')?.addEventListener('click', saveEdit);
        $('quiz-edit-type')?.addEventListener('change', syncEditTypeUI);
        $('quiz-edit-options')?.addEventListener('input', () => renderAnswerOptions($('quiz-edit-answer-choice').value));
        $('quiz-edit-img-file')?.addEventListener('change', e => {
            const f = e.target.files && e.target.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = ev => {
                if (!editState) return;
                editState.imageDataUrl = ev.target.result;
                $('quiz-edit-img-preview').innerHTML = `<img src="${ev.target.result}" alt="预览"><button type="button" class="btn btn-small" id="quiz-edit-img-clear">移除图片</button>`;
            };
            reader.readAsDataURL(f);
        });
        $('quiz-edit-img-preview')?.addEventListener('click', e => {
            if (e.target.id === 'quiz-edit-img-clear') {
                if (editState) editState.imageDataUrl = '';
                $('quiz-edit-img-preview').innerHTML = '';
            }
        });
        // 题目 MusicXML 上传（.xml / .musicxml / .mxl），自动识别调并回填参考答案
        $('quiz-edit-xml-file')?.addEventListener('change', async e => {
            const f = e.target.files && e.target.files[0];
            e.target.value = '';
            if (!f || !editState) return;
            const statusEl = $('quiz-edit-xml-status');
            try {
                if (typeof readMusicXmlFile !== 'function') throw new Error('读取器未就绪');
                if (statusEl) { statusEl.className = 'quiz-edit-xml-status'; statusEl.textContent = '⏳ 正在解析谱例…'; }
                const xml = await readMusicXmlFile(f);
                const parsed = quizParseXml(xml);
                if (!parsed.measures.length) throw new Error('没有解析到小节，请确认是 MusicXML 文件');
                editState.xmlText = xml;
                editState.autoKey = parsed.keyIndex;
                renderXmlEditStatus();
                fillKeyFromXml(parsed);
            } catch (err) {
                if (statusEl) {
                    statusEl.className = 'quiz-edit-xml-status error';
                    statusEl.textContent = '❌ 谱例读取失败：' + (err && err.message ? err.message : err);
                }
            }
        });
        // 移除题目谱例
        $('quiz-edit-xml-status')?.addEventListener('click', e => {
            if (e.target.id !== 'quiz-edit-xml-clear') return;
            if (!editState) return;
            editState.xmlText = '';
            editState.autoKey = -1;
            renderXmlEditStatus();
        });
        $('quiz-edit-answer-true')?.addEventListener('click', () => { if (editState) editState.judgeAnswer = true; updateJudgeButtons(); });
        $('quiz-edit-answer-false')?.addEventListener('click', () => { if (editState) editState.judgeAnswer = false; updateJudgeButtons(); });

        // 答题页
        $('quiz-back')?.addEventListener('click', () => {
            if (session && !session.submitted) {
                quizSaveDraft();
                if (!confirm('本次作答已自动暂存，下次进入本科目可继续作答。确定退出？')) return;
                session = null;
            }
            pageManager.switchToPage('home-page');
        });
        $('quiz-prev-btn')?.addEventListener('click', quizPrev);
        $('quiz-next-btn')?.addEventListener('click', quizNext);
        $('quiz-submit-btn')?.addEventListener('click', quizOpenSheet);
        $('quiz-sheet-btn')?.addEventListener('click', quizOpenSheet);
        $('quiz-sheet-close')?.addEventListener('click', () => { $('quiz-sheet-modal').style.display = 'none'; });
        $('quiz-sheet-submit')?.addEventListener('click', quizDoSubmit);
        $('quiz-sheet-list')?.addEventListener('click', e => {
            const item = e.target.closest('.quiz-sheet-item');
            if (item) quizSheetJump(item.dataset.index);
        });
        document.getElementById('hw-submit-quiz-btn')?.addEventListener('click', quizFinishSubjective);
        $('quiz-question-card')?.addEventListener('click', e => {
            const btn = e.target.closest('.quiz-option, .quiz-subj-btn');
            if (btn) quizSelect(btn);
        });
        $('quiz-chapter-list')?.addEventListener('click', e => {
            const btn = e.target.closest('.quiz-chapter-btn');
            if (btn) {
                const hint = document.getElementById('practice-mode-hint');
                if (hint) hint.textContent = '正在加载本章题库…';
                ensureChapterLoaded(btn.dataset.chapter, () => quizStart(btn.dataset.chapter));
            }
        });
        $('quiz-compose-entry')?.addEventListener('click', openComposeModal);
        $('quiz-compose-cancel')?.addEventListener('click', () => { $('quiz-compose-modal').style.display = 'none'; });
        $('quiz-compose-generate')?.addEventListener('click', generateCompose);
        $('quiz-compose-rows')?.addEventListener('input', e => {
            const t = e.target.dataset.type;
            if (!t || !composeConfig[t]) return;
            const field = e.target.classList.contains('compose-count') ? 'count' : 'score';
            composeConfig[t][field] = parseFloat(e.target.value) || 0;
            updateComposeTotal();
        });

        // 结束页
        $('quiz-complete-back')?.addEventListener('click', () => pageManager.switchToPage('home-page'));
        $('quiz-complete-home')?.addEventListener('click', () => pageManager.switchToPage('home-page'));
        $('quiz-retry-btn')?.addEventListener('click', () => openStudentQuiz());
        $('quiz-export-img-btn')?.addEventListener('click', quizExportImage);
    }

    function startClock() {
        setInterval(() => {
            const d = new Date();
            const p = n => String(n).padStart(2, '0');
            const str = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
            ['quizClock', 'quizCompleteClock'].forEach(id => { const el = $(id); if (el) el.textContent = str; });
        }, 1000);
    }

    function init() {
        loadBankIndex();   // 预热章节索引（极小），章节题目在进入具体章节时才按需加载
        bindEvents();
        startClock();
        refreshEntryVisibility();
        // 考试进行中：关闭/刷新浏览器前提示并强制暂存，避免作答丢失
        window.addEventListener('beforeunload', (e) => {
            if (session && !session.submitted) {
                quizSaveDraft();
                e.preventDefault();
                e.returnValue = '';
                return '';
            }
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && session && !session.submitted) quizSaveDraft();
        });
        window.addEventListener('pagehide', () => {
            if (session && !session.submitted) quizSaveDraft();
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

    return {
        loadBank, importFromFiles, openManage, openStudentQuiz,
        clearLocalBank,
        bank: () => bank,
        bankVersion: () => {
            const fileVer = (bankIndex && bankIndex.version)
                || (typeof window.__BANK_DATA_VERSION__ === 'string' ? window.__BANK_DATA_VERSION__ : '');
            let localVer = '';
            try { localVer = localStorage.getItem(BANK_VER_KEY) || ''; } catch (e) { }
            return { file: fileVer, local: localVer };
        },
        // 自动化回归用（不参与界面逻辑）
        __test: {
            makeQuestion,
            quizScoreSubjective,
            quizComputeResult,
            quizNormAnswer,
            quizDeriveKeyIndex,
            quizExpectedKeyIndex,
            quizExpectedChordSeq,
            setSession: s => { session = s; },
            getSession: () => session
        }
    };
})();

