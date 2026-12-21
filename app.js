// ==================== 数据定义 ====================
const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function getGroupNameForOctave(octave) {
    const groupMap = {
        0: '大字二组',
        1: '大字一组',
        2: '大字组',
        3: '小字组',
        4: '小字一组',
        5: '小字二组',
        6: '小字三组',
        7: '小字四组',
        8: '小字五组'
    };
    return groupMap[octave] || '小字五组';
}

function buildPianoNoteList() {
    const notes = [];
    for (let octave = 0; octave <= 8; octave++) {
        const octaveNotes = octave === 0 ? ['A', 'A#', 'B'] : (octave === 8 ? ['C'] : noteNames);
        for (const noteName of octaveNotes) {
            const displayName = noteName + octave;
            const type = noteName.includes('#') ? 'black' : 'white';
            notes.push({ note: displayName, name: noteName, display: displayName, type, octave, position: notes.length, group: getGroupNameForOctave(octave) });
        }
    }
    return notes;
}

const allNotes = buildPianoNoteList();

const textbookChapters = [
    {
        id: 1, phase: 'basic',
        title: '01 大小三和弦',
        summary: '学习大三和弦与小三和弦的构成、音程结构与音响色彩，建立三和弦的基础概念。',
        excerpt: '重点内容：大三度+纯五度构成大三和弦（色彩明亮）；小三度+纯五度构成小三和弦（色彩柔和）。',
        practiceFocus: '辨认大小三和弦的音程构成与音响色彩'
    },
    {
        id: 2, phase: 'basic',
        title: '02 四部和声',
        summary: '掌握四部和声（女高、女低、男高、男低）的声部排列、音域与基本写作规范。',
        excerpt: '重点内容：四个声部的音域范围、开放与密集排列、声部间距原则。',
        practiceFocus: '四部和声的声部排列与间距规范'
    },
    {
        id: 3, phase: 'basic',
        title: '03 功能体系',
        summary: '理解主（T）、下属（S）、属（D）三种功能和弦的倾向关系与和声进行的基本逻辑。',
        excerpt: '重点内容：T 稳定、S 倾向 D、D 倾向 T；功能进行 T–S–D–T 的基本逻辑。',
        practiceFocus: '在调中识别并写出 T/S/D 正三和弦'
    },
    {
        id: 4, phase: 'basic',
        title: '04 原位三和弦连接',
        summary: '学习原位正三和弦的两种连接方法——和声连接法与旋律连接法。',
        excerpt: '重点内容：共同音保持（和声连接法）与各声部平稳进行（旋律连接法），避免平行五八度。',
        practiceFocus: '原位正三和弦的连接方法与声部进行'
    },
    {
        id: 5, phase: 'advanced',
        title: '05 用原位正三和弦为旋律配和声',
        summary: '学习根据旋律音选择合适的原位正三和弦，完成简单旋律的和声配置。',
        excerpt: '重点内容：旋律音与和弦的对应关系、和弦选择的基本原则、避免不良声部进行。',
        practiceFocus: '为旋律选择并配置原位正三和弦'
    },
    {
        id: 6, phase: 'advanced',
        title: '06 同和弦转换',
        summary: '掌握同一和弦在不改变功能前提下的转换与换位，丰富声部线条。',
        excerpt: '重点内容：同和弦转换的方式、旋律线条的流畅性、转换中的声部进行。',
        practiceFocus: '同和弦的转换与排列变化'
    },
    {
        id: 7, phase: 'advanced',
        title: '07 为低音配和声',
        summary: '学习根据低音进行选择和弦，掌握低音与和弦功能之间的关系。',
        excerpt: '重点内容：低音决定和弦的根音与功能、低音线条的连贯性、终止式低音的处理。',
        practiceFocus: '根据低音进行配置和声'
    },
    {
        id: 8, phase: 'advanced',
        title: '08 三音跳进',
        summary: '学习三音跳进的运用条件与声部处理规则。',
        excerpt: '重点内容：三音跳进的方向与距离、跳进后的反向进行、避免不良跳进。',
        practiceFocus: '三音跳进的规则与声部处理'
    },
    {
        id: 9, phase: 'advanced',
        title: '09 终止、乐段、乐句',
        summary: '理解终止式的类型、乐段与乐句的结构划分。',
        excerpt: '重点内容：正格终止、变格终止、半终止、完全终止；乐句与乐段的结构。',
        practiceFocus: '辨认与写作各类终止式'
    },
    {
        id: 10, phase: 'advanced',
        title: '10 终止四六和弦',
        summary: '学习终止四六和弦（K₄⁶）的构成、解决与在终止中的应用。',
        excerpt: '重点内容：K₄⁶ 的双重功能、延迟解决、到属和弦的进行方式。',
        practiceFocus: '终止四六和弦的使用与解决'
    },
    {
        id: 11, phase: 'improve',
        title: '11 正三和弦的六和弦',
        summary: '学习正三和弦第一转位（六和弦）的构成、连接与声部处理。',
        excerpt: '重点内容：六和弦的重复音原则、避免平行五八度、六和弦使低音线条流畅。',
        practiceFocus: '正三和弦六和弦的配置与连接'
    },
    {
        id: 12, phase: 'improve',
        title: '12 三和弦与六和弦连接时的跳进',
        summary: '学习三和弦与六和弦连接时跳进的处理规则。',
        excerpt: '重点内容：根音与五音跳进的许可条件、跳进声部的反向补偿、声部平衡。',
        practiceFocus: '三和弦与六和弦连接中的跳进处理'
    },
    {
        id: 13, phase: 'improve',
        title: '13 两个六和弦的连接',
        summary: '学习两个六和弦连接时的声部进行与避免不良进行的方法。',
        excerpt: '重点内容：六和弦连接的平稳进行、避免平行五八度、低音线条的处理。',
        practiceFocus: '两个六和弦的连接规则'
    },
    {
        id: 14, phase: 'improve',
        title: '14 经过的与辅助的四六和弦',
        summary: '学习经过四六和弦与辅助四六和弦的构成与装饰性用法。',
        excerpt: '重点内容：经过四六和弦（T–D₄⁶–T₆）与辅助四六和弦（T–S₄⁶–T）的声部进行。',
        practiceFocus: '经过与辅助四六和弦的写作'
    }
];

const keyRanges = {
    1: { name: "1 级 - 无升降号", keys: ['C_major', 'a_minor'], unlocked: true, progress: { correct: 0, total: 0, completed: false } },
    2: { name: "2 级 - 1 个升号", keys: ['G_major', 'e_minor'], unlocked: false, progress: { correct: 0, total: 0, completed: false } },
    3: { name: "3 级 - 2 个升号", keys: ['D_major', 'b_minor'], unlocked: false, progress: { correct: 0, total: 0, completed: false } },
    4: { name: "4 级 - 1 个降号", keys: ['F_major', 'd_minor'], unlocked: false, progress: { correct: 0, total: 0, completed: false } },
    5: { name: "5 级 - 2 个降号", keys: ['Bb_major', 'g_minor'], unlocked: false, progress: { correct: 0, total: 0, completed: false } }
};

const keys = {
    'C_major': { name: 'C 大调', tonic: 'C', mode: 'major', scale: ['C', 'D', 'E', 'F', 'G', 'A', 'B'], chords: { T: 'C', S: 'F', D: 'G' } },
    'G_major': { name: 'G 大调', tonic: 'G', mode: 'major', scale: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'], chords: { T: 'G', S: 'C', D: 'D' } },
    'D_major': { name: 'D 大调', tonic: 'D', mode: 'major', scale: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'], chords: { T: 'D', S: 'G', D: 'A' } },
    'F_major': { name: 'F 大调', tonic: 'F', mode: 'major', scale: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'], chords: { T: 'F', S: 'Bb', D: 'C' } },
    'Bb_major': { name: 'Bb 大调', tonic: 'Bb', mode: 'major', scale: ['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A'], chords: { T: 'Bb', S: 'Eb', D: 'F' } },
    'a_minor': { name: 'a 小调', tonic: 'A', mode: 'minor', scale: ['A', 'B', 'C', 'D', 'E', 'F', 'G#'], chords: { t: 'A', s: 'D', D: 'E' } },
    'e_minor': { name: 'e 小调', tonic: 'E', mode: 'minor', scale: ['E', 'F#', 'G', 'A', 'B', 'C', 'D#'], chords: { t: 'E', s: 'A', D: 'B' } },
    'b_minor': { name: 'b 小调', tonic: 'B', mode: 'minor', scale: ['B', 'C#', 'D', 'E', 'F#', 'G', 'A#'], chords: { t: 'B', s: 'E', D: 'F#' } },
    'd_minor': { name: 'd 小调', tonic: 'D', mode: 'minor', scale: ['D', 'E', 'F', 'G', 'A', 'Bb', 'C#'], chords: { t: 'D', s: 'G', D: 'A' } },
    'g_minor': { name: 'g 小调', tonic: 'G', mode: 'minor', scale: ['G', 'A', 'Bb', 'C', 'D', 'Eb', 'F#'], chords: { t: 'G', s: 'C', D: 'D' } }
};

const courses = {
    basic: [
        { id: 1, title: "01 大小三和弦", desc: "掌握大三与小三和弦的构成与听辨", content: "大三和弦：大三度+纯五度，色彩明亮；小三和弦：小三度+纯五度，色彩柔和", examples: ["C 大三：C-E-G", "a 小三：A-C-E"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 2, title: "02 四部和声", desc: "四部和声的声部排列与规范", content: "女高、女低、男高、男低四个声部的音域与排列", examples: ["密集排列", "开放排列"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 3, title: "03 功能体系", desc: "主、下属、属三种功能", content: "主和弦(T/t)稳定；下属(S/s)倾向属；属(D)倾向主", examples: ["C大调：T=C, S=F, D=G"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 4, title: "04 原位三和弦连接", desc: "和声连接法与旋律连接法", content: "共同音保持与平稳进行", examples: ["T-S保持共同音"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true }
    ],
    advanced: [
        { id: 5, title: "05 用原位正三和弦为旋律配和声", desc: "选择和弦的基本原则", content: "旋律音决定和弦，避免平行五八度", examples: ["C大调旋律：C-D-E → T-T-S"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 6, title: "06 同和弦转换", desc: "同和弦的不同排列", content: "和弦转换与换位", examples: ["T → T6"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 7, title: "07 为低音配和声", desc: "低音与和弦的关系", content: "低音决定和弦性质", examples: ["低音C → 主和弦"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 8, title: "08 三音跳进", desc: "三音跳进的规则", content: "允许同和弦三音跳进", examples: ["T-S三音跳进"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 9, title: "09 终止、乐段、乐句", desc: "终止式的类型", content: "完全终止、变格终止、半终止", examples: ["G-C完全终止"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 10, title: "10 终止四六和弦", desc: "K46和弦的应用", content: "终止四六和弦用于终止处", examples: ["C/G → G → C"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true }
    ],
    improve: [
        { id: 11, title: "11 正三和弦的六和弦", desc: "六和弦的构成与使用", content: "第一转位，避免平行五八度", examples: ["T6, S6, D6"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 12, title: "12 三和弦与六和弦连接时的跳进", desc: "跳进的处理规则", content: "允许根音与五音的跳进", examples: ["T-T6根音跳进"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 13, title: "13 两个六和弦的连接", desc: "六和弦的连接规则", content: "声部平稳进行", examples: ["T6-S6"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true },
        { id: 14, title: "14 经过的与辅助的四六和弦", desc: "四六和弦的装饰用法", content: "经过四六和弦与辅助四六和弦", examples: ["T - D46 - T6"], progress: 0, bestAccuracy: 0, passed75: false, status: 'not-started', unlocked: true }
    ]
};

// ==================== 乐谱渲染辅助（生成 MusicXML） ====================
// ==================== VexFlow 静态谱例渲染 ====================
// 音名转换：app 格式 'C4'/'C#4'/'Bb4' -> VexFlow 格式 'c/4'/'c#/4'/'bb/4'
function toVexKey(note) {
    if (!note) return null;
    const m = note.match(/^([A-G])([#b]*)(-?\d+)$/);
    if (!m) return null;
    return m[1].toLowerCase() + (m[2] || '') + '/' + m[3];
}
// 为 VexFlow 音符添加升降号（VexFlow 不会为 key 字符串自动绘制变音记号）
// 注意：VexFlow 构造和弦时会对 keyProps 按音高（line 升序，从低到高）重新排序，
// 因此必须遍历排序后的 keyProps 及其索引来添加变音记号，否则升降号会错位（跑到别的音符上）。
function addVexAccidentals(note, keys) {
    const VF = Vex.Flow;
    note.keyProps.forEach((kp, i) => {
        if (kp.accidental) note.addAccidental(i, new VF.Accidental(kp.accidental));
    });
}
// hd/qd/8d → VexFlow 的 h/q/8 + 附点
function vexDurationInfo(dur) {
    const s = String(dur || '');
    const dotted = /d$/.test(s);
    return { duration: dotted ? s.slice(0, -1) : s, dotted: dotted };
}
function addVexDot(note, info) {
    if (!note || !info || !info.dotted) return;
    try { note.addDot(0); } catch (e) { }
}
// 画终止小节线（粗双线），避免不同 VexFlow 版本把 END 画成细线或画错位置
function drawFinalDoubleBar(ctx, treble, bass) {
    if (!ctx || !treble || !bass) return;
    try {
        const x = treble.getX() + treble.getWidth() - 2;
        const y1 = treble.getYForLine(0);
        const y2 = bass.getYForLine(4);
        ctx.save();
        ctx.setStrokeStyle('#000');
        ctx.setLineWidth(1);
        ctx.beginPath();
        ctx.moveTo(x - 6, y1);
        ctx.lineTo(x - 6, y2);
        ctx.stroke();
        ctx.setLineWidth(4);
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y2);
        ctx.stroke();
        ctx.restore();
    } catch (e) { }
}
// 使用 VexFlow 原生 Curve 画连线（形状由 VexFlow 统一处理）
function drawMusicXmlSlur(ctx, from, fromIdx, to, toIdx, orientation) {
    if (!ctx || !from || !to || typeof Vex === 'undefined' || !Vex.Flow || !Vex.Flow.Curve) return;
    try {
        const VF = Vex.Flow;
        const under = orientation === 'under';
        const stemDir = from.getStemDirection ? from.getStemDirection() : VF.Stem.UP;
        // Curve 内部 direction = stemDirection * (invert ? -1 : 1)；
        // under 需要曲线朝下，above 需要朝上。
        const needDown = under;
        const invert = needDown ? (stemDir === VF.Stem.DOWN) : (stemDir === VF.Stem.UP);
        let clef = '';
        try { clef = (from.getStave && from.getStave().getClef) ? from.getStave().getClef() : ''; } catch (e) { }
        const isBass = clef === 'bass';
        // 低音谱表离下方空间更小，稍微加大偏移，避免连线压在音符/谱线上
        const shift = under ? (isBass ? 20 : 10) : (isBass ? -12 : -10);
        const cp = under ? (isBass ? 16 : 10) : (isBass ? -14 : -10);
        new VF.Curve(from, to, {
            cps: [{ x: 0, y: cp }, { x: 0, y: cp }],
            thickness: 2,
            x_shift: 0,
            y_shift: shift,
            position: VF.Curve.Position.NEAR_HEAD,
            position_end: VF.Curve.Position.NEAR_HEAD,
            invert: invert
        }).setContext(ctx).draw();
    } catch (e) {
        /* 个别跨谱表连线由 VexFlow 不支持时静默跳过，不影响其他元素 */
    }
}
// 时值 → 拍数（静态谱例用）
function durToBeats(dur) { return { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 }[dur] || 4; }
function vexFlowReady() { return typeof Vex !== 'undefined' && !!Vex.Flow; }
function vexFallback(container, text) {
    container.innerHTML = `<div class="ch-score-fallback">${text || ''}</div>`;
}
// 单和弦（默认全音符，可用 duration 指定：w/h/q/8/16），单行高音谱表
function renderTriadScore(container, notes, duration) {
    const keys = (notes || []).map(toVexKey).filter(Boolean);
    if (!vexFlowReady() || !keys.length) { vexFallback(container, (notes || []).join(' – ')); return; }
    const VF = Vex.Flow;
    const dur = duration || 'w';
    const beats = durToBeats(dur);
    container.innerHTML = '';
    const w = Math.min(Math.max(container.clientWidth - 12, 180), 760);
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(w, 150);
    const ctx = renderer.getContext();
    const stave = new VF.Stave(10, 40, w - 24);
    stave.addClef('treble').setContext(ctx).draw();
    const note = new VF.StaveNote({ keys: keys, duration: dur });
    addVexAccidentals(note, keys);
    const voice = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
    voice.addTickables([note]);
    const justify = stave.getNoteEndX() - stave.getNoteStartX() - 10;
    new VF.Formatter().joinVoices([voice]).format([voice], justify);
    voice.draw(ctx, stave);
}
// 和弦进行（多小节，单行高音谱表），measures = [[note,...], ...]；可用 duration 指定时值
function renderProgressionScore(container, measures, duration) {
    if (!vexFlowReady()) { vexFallback(container, measures.map(m => m.join('–')).join('  |  ')); return; }
    const VF = Vex.Flow;
    const dur = duration || 'w';
    const beats = durToBeats(dur);
    container.innerHTML = '';
    const mW = 150;
    const width = measures.length * mW + 30;
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(Math.max(width, 150), 150);
    const ctx = renderer.getContext();
    measures.forEach((chord, mi) => {
        const x = 10 + mi * mW;
        const stave = new VF.Stave(x, 40, mW);
        if (mi === 0) stave.addClef('treble');
        // 相邻小节间只保留一条小节线（避免双竖线），末小节用终止线
        if (mi > 0) stave.setBegBarType(VF.Barline.type.NONE);
        if (mi === measures.length - 1) stave.setEndBarType(VF.Barline.type.END);
        stave.setContext(ctx).draw();
        const keys = (chord || []).map(toVexKey).filter(Boolean);
        if (keys.length) {
            const note = new VF.StaveNote({ keys: keys, duration: dur });
            addVexAccidentals(note, keys);
            const voice = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
            voice.addTickables([note]);
            const justify = stave.getNoteEndX() - stave.getNoteStartX() - 10;
            new VF.Formatter().joinVoices([voice]).format([voice], justify);
            voice.draw(ctx, stave);
        }
    });
}
// 四部和声（大谱表 SATB），measures = [{s:[note],a:[note],t:[note],b:[note]}, ...]
function renderFourPartScore(container, measures, annotations, duration) {
    if (!vexFlowReady()) {
        vexFallback(container, measures.map(m => [m.s, m.a, m.t, m.b].filter(Boolean).join(' / ')).join('  |  '));
        return;
    }
    const VF = Vex.Flow;
    container.innerHTML = '';
    const mW = 170;
    const width = measures.length * mW + 30;
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(Math.max(width, 160), annotations ? 430 : 390);
    const ctx = renderer.getContext();
    const dur = duration || 'w';
    const beats = durToBeats(dur);

    const trebles = [], basses = [];
    measures.forEach((m, mi) => {
        const x = 10 + mi * mW;
        const treble = new VF.Stave(x, 45, mW);
        // 高低音谱表间距加宽一倍：避免第 2 声部（A）与第 3 声部（T）符干交叉
        const bass = new VF.Stave(x, 255, mW);
        treble.setBegBarType(VF.Barline.type.NONE).setEndBarType(VF.Barline.type.NONE);
        bass.setBegBarType(VF.Barline.type.NONE).setEndBarType(VF.Barline.type.NONE);
        if (mi === 0) { treble.addClef('treble'); bass.addClef('bass'); }
        treble.setContext(ctx).draw();
        bass.setContext(ctx).draw();
        if (mi === 0) {
            new VF.StaveConnector(treble, bass).setType('brace').setContext(ctx).draw();
            new VF.StaveConnector(treble, bass).setType('singleLeft').setContext(ctx).draw();
        }
        new VF.StaveConnector(treble, bass).setType('singleRight').setContext(ctx).draw();
        trebles.push(treble); basses.push(bass);
    });

    function makeNote(key, clef, dir) {
        const n = new VF.StaveNote({ keys: [key], duration: dur, clef: clef });
        n.setStemDirection(dir);
        addVexAccidentals(n, [key]);
        return n;
    }
    function makeVoice(list) {
        const v = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
        list.forEach(t => v.addTickable(t));
        return v;
    }

    measures.forEach((m, mi) => {
        const treble = trebles[mi], bass = basses[mi];
        const sNotes = m.s && m.s[0] ? [makeNote(toVexKey(m.s[0]), 'treble', VF.Stem.UP)] : [];
        const aNotes = m.a && m.a[0] ? [makeNote(toVexKey(m.a[0]), 'treble', VF.Stem.DOWN)] : [];
        const tNotes = m.t && m.t[0] ? [makeNote(toVexKey(m.t[0]), 'bass', VF.Stem.UP)] : [];
        const bNotes = m.b && m.b[0] ? [makeNote(toVexKey(m.b[0]), 'bass', VF.Stem.DOWN)] : [];
        const voiceS = makeVoice(sNotes), voiceA = makeVoice(aNotes);
        const voiceT = makeVoice(tNotes), voiceB = makeVoice(bNotes);
        const jT = treble.getNoteEndX() - treble.getNoteStartX() - 10;
        const jB = bass.getNoteEndX() - bass.getNoteStartX() - 10;
        if (sNotes.length || aNotes.length) new VF.Formatter().joinVoices([voiceS, voiceA]).format([voiceS, voiceA], jT);
        if (tNotes.length || bNotes.length) new VF.Formatter().joinVoices([voiceT, voiceB]).format([voiceT, voiceB], jB);
        voiceS.draw(ctx, treble); voiceA.draw(ctx, treble);
        voiceT.draw(ctx, bass); voiceB.draw(ctx, bass);
    });

    // 和声分析标注区：在每小节下方标注调、和弦标记与功能（SVG 文本，与各小节对齐）
    if (annotations) {
        const svg = container.querySelector('svg');
        if (svg) {
            const NS = 'http://www.w3.org/2000/svg';
            const yFunc = 365, yName = 381;
            if (annotations.key) {
                const t = document.createElementNS(NS, 'text');
                t.setAttribute('x', 10);
                t.setAttribute('y', yFunc);
                t.setAttribute('font-size', '12');
                t.setAttribute('font-weight', 'bold');
                t.setAttribute('fill', '#6a1b9a');
                t.textContent = '调：' + annotations.key;
                svg.appendChild(t);
            }
            (annotations.chords || []).forEach((c, i) => {
                const cx = 10 + i * mW + mW / 2;
                const t = document.createElementNS(NS, 'text');
                t.setAttribute('x', cx);
                t.setAttribute('y', yFunc);
                t.setAttribute('text-anchor', 'middle');
                t.setAttribute('font-size', '14');
                t.setAttribute('font-weight', 'bold');
                t.setAttribute('fill', '#5e35b1');
                t.textContent = c.func;
                svg.appendChild(t);
                if (c.name) {
                    const n = document.createElementNS(NS, 'text');
                    n.setAttribute('x', cx);
                    n.setAttribute('y', yName);
                    n.setAttribute('text-anchor', 'middle');
                    n.setAttribute('font-size', '10');
                    n.setAttribute('fill', '#888');
                    n.textContent = c.name;
                    svg.appendChild(n);
                }
            });
        }
    }
}

// ==================== MusicXML 只读谱例渲染（VexFlow） ====================
// 用途：题库题目的谱例、教学内容里的 MusicXML 块、老师端的谱例预览。
// parsed = parseMusicXmlToMeasures() 的返回值 { measures, keyIndex, timeSig }
function musicXmlDurBeats(dur) { return (typeof HW_DUR_BEATS !== 'undefined' ? HW_DUR_BEATS[dur] : 1) || 1; }
function musicXmlPadDur(beats) {
    if (beats >= 4) return 'w';
    if (beats >= 3) return 'hd';
    if (beats >= 2) return 'h';
    if (beats >= 1.5) return 'qd';
    if (beats >= 1) return 'q';
    if (beats >= 0.75) return '8d';
    if (beats >= 0.5) return '8';
    return '16';
}
function hwKeyLabelFromIndex(idx) {
    const k = (typeof HW_KEY_OPTIONS !== 'undefined' && HW_KEY_OPTIONS[idx]) ? HW_KEY_OPTIONS[idx] : null;
    if (!k) return '';
    return k.letter + (k.acc || '') + (k.major ? '大调' : '小调');
}
// —— 以下函数在下方依次实现：renderParsedMusicXml / loadMusicXmlText / renderMusicXmlSource / readMusicXmlFile ——
function renderParsedMusicXml(container, parsed, opts) {
    if (!container) return;
    const options = opts || {};
    const measures = (parsed && parsed.measures) || [];
    if (!measures.length) {
        container.innerHTML = '<p class="ch-text">该 MusicXML 没有解析到小节（请检查文件是否有效）</p>';
        return;
    }
    if (!vexFlowReady()) { vexFallback(container, '谱例渲染库未加载'); return; }
    const VF = Vex.Flow;
    const keyOpt = (typeof HW_KEY_OPTIONS !== 'undefined' && HW_KEY_OPTIONS[parsed.keyIndex]) || { spec: 'C' };
    const timeSig = parsed.timeSig || '4/4';
    const beats = parseInt(String(timeSig).split('/')[0], 10) || 4;

    const maxWidth = options.maxWidth || 1100;
    let width = Math.max(Math.min((container.clientWidth || 0) - 10, maxWidth), 300);
    const staveX = 18;
    // 4 小节以内按一行排版，给足逻辑宽度后再整体缩放到容器，避免最后一小节越过终止线
    if (measures.length <= 4) {
        const contentWidth = staveX + 78 + measures.reduce((s, m) => {
            const maxN = Math.max(1, ['S', 'A', 'T', 'B'].reduce((n, v) => Math.max(n, (m.voices && m.voices[v] ? m.voices[v].length : 0)), 1));
            return s + Math.max(160, 100 + 45 * maxN);
        }, 0) + 30;
        width = Math.max(width, contentWidth);
    }
    const clefW = 78;
    const usable = width - staveX - 24;
    // 4 小节以内强制放在同一行（尊重 Sibelius“使小节在一起”的常见需求）
    const defaultPer = measures.length <= 4 ? measures.length : Math.max(1, Math.round(usable / 200));
    const perSystem = Math.max(1, Math.min(measures.length, options.perSystem || defaultPer));
    const systems = [];
    for (let i = 0; i < measures.length; i += perSystem) systems.push({ start: i, end: Math.min(i + perSystem, measures.length) - 1 });
    // 高低音谱表间距加宽一倍（原 96 → 192），并保证行高足够容纳加宽后的双谱表
    const bassOffset = 192;
    const sysH = Math.max(options.systemH || 300, bassOffset + 100);
    const height = systems.length * sysH + 38;

    container.innerHTML = '';
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(width, height);
    const ctx = renderer.getContext();
    const noteObjs = { S: {}, A: {}, T: {}, B: {} };
    let finalTreble = null, finalBass = null;
    const svgEl = container.querySelector('svg');
    if (svgEl && width > Math.max(1, (container.clientWidth || 0))) {
        svgEl.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
        svgEl.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svgEl.style.width = '100%';
        svgEl.style.height = 'auto';
    }

    systems.forEach((sys, si) => {
        const top = si * sysH + 34;
        const noteArea = usable - clefW;
        const weights = [];
        for (let mi = sys.start; mi <= sys.end; mi++) {
            const m = measures[mi];
            const n = ['S', 'A', 'T', 'B'].reduce((acc, v) => Math.max(acc, (m.voices && m.voices[v] ? m.voices[v].length : 0)), 1);
            weights.push(80 + 45 * n);
        }
        const totalW = weights.reduce((a, b) => a + b, 0) || 1;
        let x = staveX;
        const staves = [];
        for (let mi = sys.start; mi <= sys.end; mi++) {
            const mw = noteArea * weights[mi - sys.start] / totalW + (mi === sys.start ? clefW : 0);
            const treble = new VF.Stave(x, top, mw);
            const bass = new VF.Stave(x, top + bassOffset, mw);
            if (mi === sys.start) {
                treble.addClef('treble').addKeySignature(keyOpt.spec).addTimeSignature(timeSig);
                bass.addClef('bass').addKeySignature(keyOpt.spec).addTimeSignature(timeSig);
            }
            const endType = mi === measures.length - 1 ? VF.Barline.type.BOLD_DOUBLE_RIGHT : VF.Barline.type.NONE;
            treble.setBegBarType(VF.Barline.type.NONE).setEndBarType(endType);
            bass.setBegBarType(VF.Barline.type.NONE).setEndBarType(endType);
            staves.push({ mi: mi, treble: treble, bass: bass });
            if (mi === measures.length - 1) { finalTreble = treble; finalBass = bass; }
            x += mw;
        }
        staves.forEach((s, idx) => {
            s.treble.setContext(ctx).draw();
            s.bass.setContext(ctx).draw();
            if (idx === 0) {
                new VF.StaveConnector(s.treble, s.bass).setType('brace').setContext(ctx).draw();
                new VF.StaveConnector(s.treble, s.bass).setType('singleLeft').setContext(ctx).draw();
            }
            const isLast = (s.mi === measures.length - 1);
            // 最后一小节用 stave 自带的 BOLD_DOUBLE_RIGHT；不要再画 'end' 连接线，
            // 否则某些 VexFlow 版本会把粗终止线画到最后一小节开头。
            if (!isLast) new VF.StaveConnector(s.treble, s.bass).setType('singleRight').setContext(ctx).draw();
        });
        staves.forEach(s => {
            const m = measures[s.mi];
            const build = (voiceKey, clef, stemDir) => {
                const list = ((m.voices && m.voices[voiceKey]) || []).slice().sort((a, b) => a.beat - b.beat);
                if (!list.length) return null;
                const tickables = [];
                let cursor = 0;
                list.forEach(nt => {
                    const gap = Math.round((nt.beat - cursor) * 100) / 100;
                    if (gap > 0.01) tickables.push(new VF.GhostNote(musicXmlPadDur(gap)));
                    const d = musicXmlDurBeats(nt.dur);
                    const durInfo = vexDurationInfo(nt.dur);
                    const keys = (nt.pitches && nt.pitches.length ? nt.pitches : (nt.pitch ? [nt.pitch] : [])).filter(Boolean);
                    if (nt.rest || !keys.length) {
                        const rn = new VF.StaveNote({ keys: [hwRestKeyForVoice(voiceKey)], duration: durInfo.duration + 'r', clef: clef });
                        addVexDot(rn, durInfo);
                        rn.setStyle({ fillStyle: HW_VOICE_COLORS[voiceKey], strokeStyle: HW_VOICE_COLORS[voiceKey] });
                        if (nt.fermata) {
                            try { rn.addArticulation(0, new VF.Articulation('a@a').setPosition(VF.Modifier.Position.ABOVE)); } catch (e) { }
                        }
                        tickables.push(rn);
                    } else {
                        const sn = new VF.StaveNote({ keys: keys, duration: durInfo.duration, clef: clef });
                        addVexAccidentals(sn, keys);
                        addVexDot(sn, durInfo);
                        if (nt.fermata) {
                            try { sn.addArticulation(0, new VF.Articulation('a@a').setPosition(VF.Modifier.Position.ABOVE)); } catch (e) { }
                        }
                        sn.setStemDirection(stemDir);
                        tickables.push(sn);
                        noteObjs[voiceKey][s.mi + ':' + nt.beat] = sn;
                    }
                    cursor = nt.beat + d;
                });
                const v = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
                v.addTickables(tickables);
                return v;
            };
            const trebleVoices = [build('S', 'treble', VF.Stem.UP), build('A', 'treble', VF.Stem.DOWN)].filter(Boolean);
            const bassVoices = [build('T', 'bass', VF.Stem.UP), build('B', 'bass', VF.Stem.DOWN)].filter(Boolean);
            const justify = s.treble.getNoteEndX() - s.treble.getNoteStartX() - 8;
            if (trebleVoices.length) {
                new VF.Formatter().joinVoices(trebleVoices).format(trebleVoices, justify);
                trebleVoices.forEach(v => v.draw(ctx, s.treble));
            }
            if (bassVoices.length) {
                new VF.Formatter().joinVoices(bassVoices).format(bassVoices, justify);
                bassVoices.forEach(v => v.draw(ctx, s.bass));
            }
            // 方向文字：画在该小节上方
            (m.texts || []).forEach(t => {
                try {
                    const stave = s.treble;
                    const x1 = stave.getNoteStartX(), x2 = stave.getNoteEndX();
                    let x = x1 + Math.max(0, Math.min(1, (t.beat || 0) / beats)) * (x2 - x1);
                    const txt = String(t.text || '').trim();
                    if (txt === '(') x -= 18;
                    // 原谱括号在五线谱下方：staff 2 放到低音谱表下方
                    const ty = t.staff === 2 ? top + bassOffset + 42 : top + 42;
                    ctx.save();
                    ctx.setFont('SimHei', 24);
                    ctx.fillStyle = '#000';
                    ctx.fillText(txt, x, ty);
                    ctx.restore();
                } catch (e) { }
            });
        });
    });

    // 连线、连音线（跨小节也能接上）
    ['S', 'A', 'T', 'B'].forEach(v => {
        const pendingSlur = {};
        const pendingTie = {};
        measures.forEach((m, mi) => {
            (m.voices[v] || []).slice().sort((a, b) => a.beat - b.beat).forEach(nt => {
                const note = noteObjs[v][mi + ':' + nt.beat];
                const keys = (nt.pitches && nt.pitches.length ? nt.pitches : (nt.pitch ? [nt.pitch] : []));
                const idxOf = pitch => {
                    if (!pitch) return 0;
                    const vx = hwMusicXmlPitchToVex(pitch);
                    const i = keys.indexOf(vx);
                    return i >= 0 ? i : 0;
                };
                (nt.slurStarts || []).forEach(raw => {
                    const info = (typeof raw === 'object' && raw) ? raw : { num: raw, pitch: nt.pitch, orientation: 'over' };
                    pendingSlur[info.num] = { note: note, idx: idxOf(info.pitch), orientation: info.orientation };
                });
                (nt.slurStops || []).forEach(raw => {
                    const info = (typeof raw === 'object' && raw) ? raw : { num: raw, pitch: nt.pitch, orientation: 'over' };
                    const from = pendingSlur[info.num];
                    if (from && note) drawMusicXmlSlur(ctx, from.note, from.idx, note, idxOf(info.pitch), info.orientation || from.orientation);
                    delete pendingSlur[info.num];
                });
                if (nt.pitch) {
                    const idx = idxOf(nt.pitch);
                    if ((nt.tieStarts || []).length) pendingTie[nt.pitch] = { note: note, idx: idx };
                    if ((nt.tieStops || []).length && pendingTie[nt.pitch] && note) {
                        try {
                            new VF.StaveTie({ first_note: pendingTie[nt.pitch].note, last_note: note, first_indices: [pendingTie[nt.pitch].idx], last_indices: [idx] }).setContext(ctx).draw();
                        } catch (e) { }
                        delete pendingTie[nt.pitch];
                    }
                }
            });
        });
    });
    drawFinalDoubleBar(ctx, finalTreble, finalBass);
}

// MusicXML 文本加载：既支持内联 XML 文本，也支持 musicxml/xxx.musicxml 路径
function loadMusicXmlText(source) {
    const s = String(source || '').trim();
    if (!s) return Promise.reject(new Error('谱例内容为空'));
    if (s.charAt(0) === '<') return Promise.resolve(s);
    return fetch(s).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); });
}
// 渲染 MusicXML 到容器（自动加载 + 解析 + 绘制）
function renderMusicXmlSource(el, source, opts) {
    if (!el) return;
    el.innerHTML = '<p class="ch-text">谱例加载中…</p>';
    loadMusicXmlText(source)
        .then(xml => renderParsedMusicXml(el, parseMusicXmlToMeasures(xml), opts))
        .catch(err => {
            el.innerHTML = '<p class="ch-text">谱例加载失败：' + (err && err.message ? err.message : '请检查 MusicXML 文件') + '</p>';
        });
}
// 读取 MusicXML 文件（支持 .xml / .musicxml / .mxl 压缩包）
function readMusicXmlFile(file) {
    const name = (file && file.name ? file.name : '').toLowerCase();
    if (/\.mxl$/.test(name)) {
        if (typeof JSZip === 'undefined') return Promise.reject(new Error('JSZip 未加载，无法解析 .mxl'));
        return JSZip.loadAsync(file).then(zip => {
            const containerFile = zip.file('META-INF/container.xml');
            if (!containerFile) throw new Error('压缩包内缺少 META-INF/container.xml');
            return containerFile.async('string').then(xml => {
                const doc = new DOMParser().parseFromString(xml, 'application/xml');
                const root = doc.querySelector('rootfile');
                const path = root ? root.getAttribute('full-path') : null;
                if (!path) throw new Error('压缩包内未找到谱例文件');
                const f = zip.file(path);
                if (!f) throw new Error('压缩包内找不到 ' + path);
                return f.async('string');
            });
        });
    }
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('文件读取失败'));
        reader.readAsText(file, 'utf-8');
    });
}

// ==================== 各章节教学内容（基于斯波索宾《和声学教程》） ====================
const chapterContent = {
    1: {
        teaching: [
            { type: 'heading', text: '一、三和弦的概念' },
            { type: 'text', content: '由三个音组成的和音称为三和弦，它的相邻的两音之间相距三度，两端的音之间相距五度。' },
            { type: 'heading', text: '二、大三和弦与小三和弦' },
            { type: 'text', content: '大三和弦是以根音为低音，向上构建大三度和纯五度构成，色彩明亮。' },
            { type: 'example', title: '例 1：C 大三和弦（C–E–G）', notes: ['C4', 'E4', 'G4'] },
            { type: 'text', content: '小三和弦是以根音为低音，向上构建小三度和纯五度构成，色彩柔和。' },
            { type: 'example', title: '例 2：C 小三和弦（C–Eb–G）', notes: ['C4', 'Eb4', 'G4'] },
            { type: 'text', content: '增三和弦是以根音为低音，向上构建大三度和增五度构成，色彩漂浮不安。' },
            { type: 'example', title: '例 3：C 增三和弦（C–E–G#，外围增五度）', notes: ['C4', 'E4', 'G#4'] },
            { type: 'text', content: '减三和弦是以根音为低音，向上构建小三度和减五度构成，色彩神秘紧张。' },
            { type: 'example', title: '例 4：C 减三和弦（C–Eb–Gb，外围减五度）', notes: ['C4', 'Eb4', 'Gb4'] },
            { type: 'practice', label: '集中练习：辨认构建大、小三和弦' }
        ]
    },
    2: {
        teaching: [
            { type: 'heading', text: '一、四部和声的声部划分' },
            { type: 'text', content: '四部和声是古典和声写作的基本形式，由女高音（Soprano，S）、女低音（Alto，A）、男高音（Tenor，T）、男低音（Bass，B）四个声部组成。这些名称源自人声分类，在一定条件下也使用于器乐中。最高的声部也称做"旋律"。' },
            { type: 'text', content: '各声部的常用音域：女高音 c¹–c³，女低音 g–g²，男高音 c–c²，男低音 C–c。实际写作中各声部音域可略有扩展。' },
            { type: 'text', content: '小提示：可以点击页面最右下方钢琴按钮，点按弹出的钢琴琴键的相应音区来感受各声部的音域。' },
            { type: 'heading', text: '二、三和弦的重复音' },
            { type: 'text', content: '三和弦的三个音，要写入（排列）四个声部，必然要有一个音写两遍，即重复某一个音，一般情况下是重复根音。' },
            {
                type: 'example', title: '例 1-30：C 大调 T–S–D（均重复根音）', measures: [
                    ['C4', 'E4', 'G4', 'C5'],
                    ['F4', 'A4', 'C5', 'F5'],
                    ['G4', 'B4', 'D5', 'G5']
                ]
            },
            { type: 'heading', text: '三、三和弦的旋律位置' },
            { type: 'text', content: '和弦中的哪一个音在最高声部（旋律的位置），这个和弦就是什么旋律位置。三和弦有三种旋律位置，即根音的旋律位置、三音的旋律位置与五音的旋律位置。' },
            {
                type: 'example', title: '例 1-31：C 大三和弦的三种旋律位置（根音→三音→五音）', fourPart: [
                    { s: ['C5'], a: ['G4'], t: ['E4'], b: ['C3'] },
                    { s: ['E5'], a: ['G4'], t: ['C4'], b: ['C3'] },
                    { s: ['G5'], a: ['C5'], t: ['E4'], b: ['C3'] }
                ]
            },
            { type: 'heading', text: '四、三和弦的排列法' },
            { type: 'text', content: '三和弦有密集的与开放的两种排列法。' },
            { type: 'text', content: '密集排列时，上方三个声部中每一对相邻声部（高音部与中音部、中音部与次中音部）之间的距离是三度或四度（和弦音挨着排列）。' },
            { type: 'text', content: '开放排列时，这种距离是五度、六度或八度（和弦音隔着排列）。' },
            { type: 'text', content: '不论是哪一种排列法，低音部与次中音部之间的距离都不受限制，可以从同度一直到两个八度（有时可以更远）。' },
            { type: 'example', title: '例 1：C 大三和弦——五音旋律位置，密集排列（上方三声部，和弦音挨着排列）', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }] },
            { type: 'example', title: '例 2：C 大三和弦——五音旋律位置，开放排列（上方三声部，和弦音隔着排列）', fourPart: [{ s: ['G4'], a: ['C4'], t: ['E3'], b: ['C3'] }] },
            { type: 'text', content: '为了使各声部看得更清晰，应在每一行谱表上写两个声部，其中较高声部的符干向上，较低声部的符干向下。' },
            { type: 'example', title: '注意：看好符干方向。', duration: 'h', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }] },
            { type: 'practice', label: '集中练习：四部和声排列法' },
            { type: 'heading', text: '五、声部交叉' },
            { type: 'text', content: '在实践中，无论是密集排列还是开放排列的三和弦都不允许出现声部交叉（也叫声部超越）。声部交叉是指高声部的音高低于低声部。' },
            { type: 'example', title: '注意：三声部的E4高于二声部的C4，声部交叉/超越了', duration: 'h', fourPart: [{ s: ['G4'], a: ['C4'], t: ['E4'], b: ['C3'] }] }
        ],
        exercises: [
            '书面习题：在不同调的任何一个音上构成重复根音的大三和弦与小三和弦，采用三种不同的旋律位置以及密集的和开放的排列法。',
            '键盘习题：构成同样的三和弦。'
        ]
    },
    3: {
        teaching: [
            { type: 'heading', text: '一、调式与调式功能' },
            { type: 'text', content: '从调式和声的观点来看，和弦之间存在着一个由倾向于主三和弦的倾向性统一起来的相互关联体系。这种关联体系既确定了一个旋律声部中的各音之间的旋律—音程关系，也确定了各和弦之间的总的关系。' },
            { type: 'text', content: '调式功能简称功能，是指音或和弦在调式中的作用，也可以说是指它（音、和弦）与别的音或别的和弦在同一调式中的相互关系。这种关系不仅表现在各音或和弦之间的音程关系上，还表现在当这些音或和弦连接时显示出来的紧张与稳定（解决）的变化上。' },
            { type: 'heading', text: '二、正三和弦的功能体系' },
            { type: 'text', content: '建立在音阶的 I 级（主音）上的三和弦叫做主三和弦或主和弦。在多声部音乐中，这个三和弦是调式的主要支持，因为在适宜的旋律、节奏和节拍条件下，它可以表现出结束所必须的稳定性与乐思的完整性。' },
            { type: 'text', content: '音阶的 IV 级上构成的三和弦称为下属三和弦或下属和弦。' },
            { type: 'text', content: '音阶的 V 级上构成的三和弦称属三和弦或属和弦。' },
            { type: 'practice', label: '集中练习：识别调内正三和弦' },
            {
                type: 'html',
                html: `<svg class="fn-diagram" viewBox="0 0 520 500" width="460" role="img" aria-label="正三和弦功能体系示意图" xmlns="http://www.w3.org/2000/svg">
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<line x1="260" y1="110" x2="170" y2="270" stroke="#b39ddb" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="260" y1="110" x2="350" y2="270" stroke="#b39ddb" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="260" y1="110" x2="80" y2="430" stroke="#6a1b9a" stroke-width="2"/>
<line x1="260" y1="110" x2="440" y2="430" stroke="#6a1b9a" stroke-width="2"/>
<line x1="80" y1="430" x2="440" y2="430" stroke="#6a1b9a" stroke-width="2"/>
</g>
<g font-family="-apple-system,PingFang SC,Microsoft YaHei,sans-serif">
<circle cx="260" cy="110" r="17" fill="#7b1fa2"/>
<circle cx="80" cy="430" r="17" fill="#7b1fa2"/>
<circle cx="440" cy="430" r="17" fill="#7b1fa2"/>
<circle cx="170" cy="270" r="16" fill="#fff" stroke="#7b1fa2" stroke-width="2"/>
<circle cx="350" cy="270" r="16" fill="#fff" stroke="#7b1fa2" stroke-width="2"/>
<circle cx="230" cy="163" r="16" fill="#fff" stroke="#7b1fa2" stroke-width="2"/>
<circle cx="305" cy="190" r="16" fill="#fff" stroke="#7b1fa2" stroke-width="2"/>
<g font-size="14" font-weight="700">
<text x="260" y="110" text-anchor="middle" dominant-baseline="central" fill="#fff">I</text>
<text x="80" y="430" text-anchor="middle" dominant-baseline="central" fill="#fff">IV</text>
<text x="440" y="430" text-anchor="middle" dominant-baseline="central" fill="#fff">V</text>
<text x="170" y="270" text-anchor="middle" dominant-baseline="central" fill="#7b1fa2">VI</text>
<text x="350" y="270" text-anchor="middle" dominant-baseline="central" fill="#7b1fa2">III</text>
<text x="230" y="163" text-anchor="middle" dominant-baseline="central" fill="#7b1fa2">VII</text>
<text x="305" y="190" text-anchor="middle" dominant-baseline="central" fill="#7b1fa2">II</text>
</g>
<g font-size="13" fill="#555">
<text x="260" y="80" text-anchor="middle">主</text>
<text x="80" y="466" text-anchor="middle">下属</text>
<text x="440" y="466" text-anchor="middle">属</text>
<text x="132" y="274" text-anchor="end">下中</text>
<text x="388" y="274" text-anchor="start">中</text>
<text x="200" y="167" text-anchor="end">导</text>
<text x="343" y="194" text-anchor="start">上主</text>
</g>
</g>
</svg>`
            },
            { type: 'heading', text: '三、功能标记' },
            { type: 'text', content: '在自然大调中，正三和弦标记为 T、S、D（均为大三和弦）；在和声小调中，标记为 t、s、D（主和弦与下属和弦为小三和弦，属和弦为大三和弦）。' },
            { type: 'text', content: '属三和弦与下属三和弦是最常见和最重要的在调式上不稳定的和弦。主和弦、属和弦与下属和弦称为正三和弦，因为它们反映了音响的调式特征。' },
            { type: 'heading', text: '四、和声进行的基本公式' },
            { type: 'text', content: '最简单的和声进行及其逻辑基础就是：在主和弦之后引入一个或几个不稳定和弦，形成紧张，并在进行到或回到主和弦时得到解决。' },
            { type: 'text', content: 'a. 主和弦后接属和弦再回到主和弦：T — D — T。' },
            {
                type: 'example', title: '例 2-37：T — D — T 正格进行（共同音 G 保持）', fourPart: [
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] },
                    { s: ['G4'], a: ['D4'], t: ['B3'], b: ['G3'] },
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }
                ]
            },
            { type: 'text', content: 'c. 下属和弦也可直接进入主和弦：T — S — T（变格进行）。' },
            {
                type: 'example', title: '例 2-40：T — S — T 变格进行', fourPart: [
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] },
                    { s: ['A4'], a: ['F4'], t: ['C4'], b: ['F3'] },
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }
                ]
            },
            { type: 'text', content: 'b. 主和弦后接下属和弦，再接属和弦，然后回到主和弦：T — S — D — T。这是完全进行，揭示了调式的所有基本功能。' },
            { type: 'example', title: '例 1：C 大调完全进行 T — S — D — T', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }, { s: ['A4'], a: ['F4'], t: ['C4'], b: ['F3'] }, { s: ['F4'], a: ['D4'], t: ['B3'], b: ['G3'] }, { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }] },
            { type: 'text', content: '注意：属和弦之后一般不接下属和弦（D — S 的进行不自然，不利于和声学初期学习时的音响建立），在最初的作业中不要使用。' },
            { type: 'heading', text: '五、和声进行的名称' },
            { type: 'text', content: '包括所有三种功能的进行称为完全进行（如 T—S—D—T）。根据功能顺序，和声进行又可分为正格（D—T、S—D—T）、半正格（T—D、S—D）、变格（S—T）和半变格（T—S）。' }
        ],
        analysisItems: [
            { title: '吴式锴《和声分析351例》谱例1', musicxml: 'musicxml/ch03/351_01.musicxml' },
            { title: '吴式锴《和声分析351例》谱例2', musicxml: 'musicxml/ch03/351_02.musicxml' }
        ],
        exercises: [
            '书面习题：在各个调上用四声部写出单独的 T、S 与 D 三和弦。',
            '键盘习题：弹奏同上的和弦。',
            '口答习题：分析乐曲片断中 T、S、D 的功能进行。'
        ]
    },
    4: {
        teaching: [
            { type: 'heading', text: '一、绪论' },
            { type: 'text', content: '和弦的连续进行（和声进行）就形成了和弦之间的连接。和弦的连接是按照在艺术实践中形成的一定的原则和规律进行的。和声连接的基础是声部进行，这是由各种形式的声部运动综合而成的。' },
            { type: 'heading', text: '二、各声部的进行' },
            { type: 'text', content: '单独一个声部的进行可以是平稳的，也可以是跳进的。声部作一度、二度（级进）或三度进行叫做平稳进行。它们在艺术作品中占有主要地位，因此也是在初学和声时必须遵守的规则。声部作四度、五度、六度或更大音程的进行称为跳进。在最初阶段的学习中，在各个声部中作跳进是不允许的，但低音部是例外——由于 T—D 与 T—S 的根音相距四度或五度，因此低音作这种距离的跳进是很自然的。' },
            { type: 'heading', text: '三、几个声部的同时进行' },
            { type: 'text', content: '两个声部的同时进行有三种类型，即同向进行、反向进行和斜向进行。' },
            { type: 'text', content: '同向进行：两个声部向同一个方向（上行或下行）进行。其中一种重要形式是平行进行——两个声部以同样的音程（如平行三度、六度或十度）作同方向进行。' },
            { type: 'text', content: '反向进行：两个声部向相反方向进行。' },
            { type: 'text', content: '斜向进行：两个声部中，一个作向上或向下进行，而另一个保持不动。' },
            { type: 'practice', label: '集中练习：原位三和弦连接' },
            { type: 'heading', text: '四、和弦之间的关系' },
            { type: 'text', content: '和弦之间的关系按根音之间的距离可分为四五度关系、三度关系和二度关系。四五度关系的三和弦之间有一个共同音（如 T—D、T—S）；二度关系的三和弦之间没有共同音（如 S—D）。' },
            {
                type: 'example', title: '例 3-50a：T — D（共同音 G 保持）', fourPart: [
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] },
                    { s: ['G4'], a: ['D4'], t: ['B3'], b: ['G3'] }
                ]
            },
            {
                type: 'example', title: '例 3-50b：T — S（共同音 C 保持）', fourPart: [
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] },
                    { s: ['A4'], a: ['F4'], t: ['C4'], b: ['F3'] }
                ]
            },
            { type: 'heading', text: '五、三和弦的连接法' },
            { type: 'text', content: '和弦有和声的与旋律的两种连接方法。' },
            { type: 'text', content: '和声连接法：连接时将共同音保持在同一声部中。四五度关系的三和弦用和声连接法时，先确定第二个和弦的低音，让共同音保持不动，另外两个声部作平行级进（T→S 时上行，T→D 时下行）。连接后排列法不变。' },
            { type: 'example', title: '例 1：T — D 和声连接法（共同音 G 保持）', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }, { s: ['G4'], a: ['D4'], t: ['B3'], b: ['G3'] }] },
            { type: 'text', content: '旋律连接法：低音作不超过四度的进行（T—D、D—T、T—S、S—T 中低音作四度；S—D 中低音作二度），上方三个声部与低音部作反向进行到后面和弦中离自己最近的音，没有跳进。排列法不变。' },
            { type: 'example', title: '例 2：S — D 旋律连接法（低音上行，上方声部下行）', fourPart: [{ s: ['A4'], a: ['F4'], t: ['C4'], b: ['F3'] }, { s: ['F4'], a: ['D4'], t: ['B3'], b: ['G3'] }] }
        ],
        analysis: '原位三和弦连接分和声连接法（有共同音且保持）与旋律连接法（无共同音或不保持）。声部进行分平稳（一二三度）与跳进（四度以上，初学仅低音可跳）。两声部同时进行分同向、反向、斜向。核心原则是避免平行五八度与隐伏五八度，上方声部级进平稳。',
        analysisExamples: [
            {
                key: 'C 大调',
                fourPart: [
                    { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] },
                    { s: ['G4'], a: ['D4'], t: ['B3'], b: ['G3'] }
                ],
                chords: [
                    { func: 'T', name: '主和弦' },
                    { func: 'D', name: '属和弦（共同音 G 保持）' }
                ]
            }
        ],
        exercises: [
            '书面习题：在不同的大调与和声小调上连接 T—D、D—T、T—S、S—T（先用和声连接法，再用旋律连接法）和 S—D（用旋律连接法）。',
            '键盘习题：在不同大小调上弹奏 T—D、D—T、T—S、S—T 连接，先用和声连接法，再用旋律连接法，再弹奏 S—D 连接。'
        ]
    },
    5: {
        teaching: [
            { type: 'heading', text: '一、为旋律配和声的基本原则' },
            { type: 'text', content: '为旋律配和声时，必须注意前后和弦的正确连接，从第一个到第二个，从第二个到第三个，直到最后。和弦的选择要符合功能进行的逻辑。' },
            { type: 'text', content: '低音应当在一定的音域内（一至一个半八度，最多两个八度的范围内）作波浪型进行，通过交替使用上行与下行来做到，但不允许向同一方向作两次连续的五度（尽可能也不用四度）进行，因为这种进行旋律化不够明显。低音除了作四度与五度的跳进外，在同和弦重复时，还可作八度跳进。' },
            { type: 'heading', text: '二、和弦选择的方法' },
            { type: 'text', content: '旋律中的每个音可能属于不同的和弦。例如 C 大调中，g 音可能是主和弦的五音，也可能是属和弦的根音。选择时要考虑前后的连接是否正确，以及和声节奏是否合理。' },
            { type: 'text', content: '应当尽量避免 D—S 的进行（功能倒置）。当两个二度关系的和弦（如 S—D）连接时，低音应与上方三个声部成反向进行。' },
            { type: 'example', title: '例 1：为旋律配和声（T — S — D — T）', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }, { s: ['A4'], a: ['F4'], t: ['C4'], b: ['F3'] }, { s: ['F4'], a: ['D4'], t: ['B3'], b: ['G3'] }, { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }] },
            { type: 'practice', label: '集中练习：为旋律配和声' },
            { type: 'heading', text: '三、和声连接的应用' },
            { type: 'text', content: 'S 与 D 连接时应使用旋律连接法：低音级进上行，三个上方声部下行。D—T 连接时使用和声连接法，让共同音在高音部保持不动。' },
            { type: 'heading', text: '四、结尾的不完全主三和弦' },
            { type: 'text', content: '在结尾中，主三和弦可以是不完全的——没有五音，根音出现三次。省略五音对主三和弦在功能上的明确性并没有损害，对和弦在音响上的丰满也没有明显的影响。采用不完全主三和弦的基本目的是将中声部的导音按倾向性解决到主和弦的根音。在结尾的 D—T 进行中，当属三和弦的五音下行时，采用不完全的主三和弦是典型的做法。' }
        ],
        analysis: '为旋律配和声的核心是根据旋律音选择合适的和弦并正确连接。要点包括：低音作波浪型进行、避免连续同向五度跳进、避免 D—S 功能倒置、S—D 用旋律连接法（低音上行，上方声部下行）、D—T 用和声连接法（共同音保持）。结尾可用不完全主三和弦（省五音、根音三次）使导音解决到根音。',
        exercises: [
            '书面习题：为给定的旋律配和声，写出四部和声。',
            '键盘习题：为下列旋律片断配和声。'
        ]
    },
    6: {
        teaching: [
            { type: 'heading', text: '一、和弦的转换及其作用' },
            { type: 'text', content: '和弦在反复时改换另一种形式叫做和弦的转换。这种改换可以是旋律位置的改变，也可以是排列法的改变，或者是二者同时改变。' },
            { type: 'text', content: '旋律从一个和弦音换到另一个和弦音称为和弦的旋律位置的转换，这对旋律的发展具有重要的意义，使得可以在不变换和弦的情况下保持旋律与节奏的运动，从而避免由于过多地变换和弦而形成和声的杂乱。' },
            { type: 'text', content: '排列法的转换（从密集的换成开放的，或从开放的换成密集的）经常伴有旋律位置的变换。排列法的转换有时还有技术上的作用，如连接方便、符合规律、声部进行平稳等。' },
            { type: 'example', title: '例 1：T 和弦转换——根音→五音旋律位置（密集→开放）', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }, { s: ['E5'], a: ['C5'], t: ['G4'], b: ['C3'] }] },
            { type: 'heading', text: '二、和弦转换的方法' },
            { type: 'text', content: '当并列的是两个同级和弦时，运用和弦转换就可以在作旋律跳进的同时又改变排列法。' },
            { type: 'practice', label: '集中练习：同和弦转换' },
            { type: 'heading', text: '三、习题分析要点' },
            { type: 'text', content: '在为旋律配和声之前，先要对旋律的结构进行分析：' },
            { type: 'text', content: 'a. 确定哪些三度进行是同和弦的转换，哪些三度进行是用旋律连接法连接了不同和弦的结果。' },
            { type: 'text', content: 'b. 确定旋律中所有以四度跳进形式表现出来的和弦转换。' },
            { type: 'text', content: 'c. 凡上行五、六度的跳进都要求从密集排列转换为开放排列，而下行的则要从开放排列转换为密集排列。因此凡出现这类情况时，都需要提前为大跳所需要的排列法做好准备。' }
        ],
        analysis: '和弦转换是指同一和弦反复时改变旋律位置或排列法（或二者同时改变）。其作用是在不变换和弦的情况下保持旋律与节奏的运动，避免和声杂乱。排列法转换中，上行五、六度跳进需从密集转开放，下行则从开放转密集，需提前做好排列法准备。',
        exercises: [
            '键盘习题：在不同调上演奏单个三和弦 T、S、D 的转换——旋律上行从主音到三音、从三音到五音、再从五音到主音，分别用不改变排列法和改变排列法两种方式。',
            '书面习题：分析给定旋律中哪些进行属于同和弦转换。'
        ]
    },
    7: {
        teaching: [
            { type: 'heading', text: '一、为低音配和声的方法' },
            { type: 'text', content: '当两个和弦之间有共同音时，最简单的办法是用和声连接法。但如果在 T—S 与 T—D 的连接中只采用和声连接法，旋律就会几乎停滞不动，只在两个音之间来回踏步。' },
            { type: 'heading', text: '二、旋律连接法的应用' },
            { type: 'text', content: '如果在采用和声连接法的同时还采用旋律连接法，结果就会好得多。一个在和声连接法中保持不动的音，在旋律连接法中就会进行到别的音去，这样旋律就比较活跃了。' },
            { type: 'example', title: '例 1：为低音 C — F — G — C 配和声（T — S — D — T）', fourPart: [{ s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }, { s: ['A4'], a: ['F4'], t: ['C4'], b: ['F3'] }, { s: ['F4'], a: ['D4'], t: ['B3'], b: ['G3'] }, { s: ['G4'], a: ['E4'], t: ['C4'], b: ['C3'] }] },
            { type: 'practice', label: '集中练习：为低音配和声' },
            { type: 'heading', text: '三、和弦转换的应用' },
            { type: 'text', content: '采用和弦的转换作为一种补充手段，可使旋律的变化更为丰富。在为同一个低音配和声时试用和弦的转换，就可以看出这种方法对丰富旋律的意义。' },
            { type: 'heading', text: '四、写作要点' },
            { type: 'text', content: '为低音配和声时，要根据低音确定和弦根音与功能，合理交替使用和声连接法与旋律连接法，并适当运用和弦转换，使上方声部（尤其是高音部）的旋律线条流畅而不呆滞。' }
        ],
        analysis: '为低音配和声时，仅用和声连接法会使旋律停滞。应交替使用和声连接法与旋律连接法，并辅以和弦转换，使高音部旋律线条活跃流畅。核心是在正确的功能连接基础上追求声部的旋律化。',
        exercises: [
            '书面习题：为下面的低音配和声，要使用和弦转换。',
            '键盘习题：为给定低音配和声，分别用和声连接法、旋律连接法及和弦转换三种方式。'
        ]
    },
    8: {
        teaching: [
            { type: 'heading', text: '一、高音部的三音跳进' },
            { type: 'text', content: '当四、五度关系的三和弦（如 T—D、D—T、T—S、S—T）作和声连接时，在高音部可以由一个和弦的三音跳进到另一个和弦的三音。这样形成的向上或向下的四度或五度跳进称之为三音跳进。' },
            { type: 'text', content: '这样跳进时排列法会发生变化：跳进中较高的音所在的和弦应该是开放排列，较低的音所在的和弦应是密集排列。' },
            { type: 'example', title: '例 1：T — D 高音部三音跳进（E→B，上行四度，密集→开放）', fourPart: [{ s: ['E4'], a: ['C4'], t: ['G3'], b: ['C3'] }, { s: ['B4'], a: ['G4'], t: ['D4'], b: ['G3'] }] },
            { type: 'practice', label: '集中练习：三音跳进' },
            { type: 'heading', text: '二、次中音部的三音跳进' },
            { type: 'text', content: '三音跳进也可以出现在次中音部，其排列法变化的原则与高音部相同。' },
            { type: 'heading', text: '三、习题分析' },
            { type: 'text', content: '对习题除了要像前面所讲的那样进行分析外，还应找出哪些跳进是三音跳进以及与此相联系的排列法的改变。' }
        ],
        analysis: '三音跳进是指四、五度关系三和弦作和声连接时，某一声部由一个和弦的三音跳到另一和弦的三音（形成四度或五度跳进）。跳进时排列法发生变化：较高音所在和弦为开放排列，较低音所在和弦为密集排列。可出现在高音部或次中音部。',
        exercises: [
            '键盘习题：在不同的调上弹奏 T—D、D—T、T—S、S—T 的和声连接法连接，在高音部和次中音部作向上与向下的三音跳进。',
            '书面习题：为给定片断配和声，分析其中的三音跳进及排列法变化。'
        ]
    },
    9: {
        teaching: [
            { type: 'heading', text: '一、音乐作品中的结构' },
            { type: 'text', content: '音乐作品是在时间中展开的，因而是一种时间艺术。音乐作品一方面在乐思上和形式上是一个整体；另一方面它又可以划分为一些段落，我们称之为结构。结构之间由句读分隔，句读把一个结构的结尾与另一个结构的开始分开。' },
            { type: 'heading', text: '二、乐段与乐句' },
            { type: 'text', content: '只用一个主题陈述、只包含一个单一乐思的最简单的完整音乐结构就是乐段。它一般又划分为两个等长的（4 小节的）结构，叫做乐句。这两个乐句用句读分开，并用两个不同的、在功能上相互联系的终止作为结束。' },
            { type: 'text', content: '由等长的两个乐句组成的 8 小节乐段一般称为方正结构，它在节拍上极为稳定。' },
            { type: 'heading', text: '三、终止的类型' },
            { type: 'text', content: '从和声的观点看，所有的终止可以分为两个基本功能类型：（1）以稳定和弦 T 作结束的终止；（2）以不稳定和弦 D 或 S 作结束的终止。' },
            { type: 'text', content: '稳定的终止又有三种类型：正格终止（乐句或乐段结尾处的 D—T 进行）、变格终止（S—T 进行）、完全终止（含有两种不稳定功能和弦的 S—D—T 进行）。' },
            { type: 'example', title: '例 1：正格终止 D — T', fourPart: [{ s: ['D5'], a: ['B4'], t: ['G4'], b: ['G3'] }, { s: ['C5'], a: ['G4'], t: ['E4'], b: ['C3'] }] },
            { type: 'example', title: '例 2：变格终止 S — T', fourPart: [{ s: ['C5'], a: ['A4'], t: ['F4'], b: ['F3'] }, { s: ['C5'], a: ['G4'], t: ['E4'], b: ['C3'] }] },
            { type: 'text', content: '用不稳定功能和弦（D 或 S）结尾的终止叫做半终止。正格半终止（结束在 D）明显地使用得比变格半终止多。' },
            { type: 'practice', label: '集中练习：终止式辨认' },
            { type: 'heading', text: '四、完满终止与不完满终止' },
            { type: 'text', content: '正格终止与变格终止根据其终止感的完满程度而分为完满终止与不完满终止。结尾的主和弦出现在小节的弱拍，或者是三音、五音处于旋律位置，或者是 D 或 S 在连接时采用转位的形式（低音不是终止型的四、五度进行），这样的终止称为不完满终止。' }
        ],
        analysis: '乐段是包含单一乐思的完整结构，通常分为两个等长乐句。终止分两大类：稳定终止（正格 D—T、变格 S—T、完全 S—D—T）与半终止（结束在 D 或 S）。根据完满程度又分为完满终止与不完满终止（主和弦在弱拍、三音或五音旋律位置、或用转位和弦）。',
        exercises: [
            '口答习题：判断给定乐曲片断的终止类型，以及第一和第二乐句的旋律在节奏上的关系。',
            '书面习题：为给定旋律和低音配和声，注意终止式的运用。'
        ]
    },
    10: {
        teaching: [
            { type: 'heading', text: '一、终止四六和弦的结构' },
            { type: 'text', content: '终止的四六和弦虽然在外表上与主三和弦的第二转位相似，但从其功能特点来看，它不是主和声。这个和弦在功能上的特点就是它含有两种功能的音：低音是 D（属功能），上面是 T（主功能），而 D 作为和声的基础，占有优势。' },
            { type: 'text', content: '一个和弦包含着两种功能的因素，叫做复功能，它使终止四六和弦具有自己特有的紧张性与不稳定性，而不是主功能（T）所固有的稳定性。终止四六和弦使 D 延迟出现，但又必须进行到 D，这种进行叫做解决。' },
            { type: 'example', title: '例 1：K₄⁶ — D — T（C 大调终止）', fourPart: [{ s: ['E5'], a: ['C5'], t: ['G4'], b: ['G3'] }, { s: ['D5'], a: ['B4'], t: ['G4'], b: ['G3'] }, { s: ['C5'], a: ['G4'], t: ['E4'], b: ['C3'] }] },
            { type: 'practice', label: '集中练习：终止四六和弦' },
            { type: 'heading', text: '二、声部进行' },
            { type: 'text', content: '为了强调终止四六和弦中属功能的优势，它一般重复 D 的根音。当终止四六和弦解决到 D 时，属和弦的根音以及它的重复音一般都保持不动，而主和弦的音则作级进下行到后面的 D 的音。' },
            { type: 'heading', text: '三、节拍条件' },
            { type: 'text', content: '终止四六和弦的应用有一定的节拍条件。在单拍子时它应该在强拍；在四拍子与六拍子中，它可出现在次强拍；在三拍子中，它有时出现在第二拍，而后面的 D 就放到更弱的第三拍上。' },
            { type: 'heading', text: '四、终止四六和弦的预备' },
            { type: 'text', content: '终止四六和弦用下属和声做预备最自然。下属和弦与它有共同音（S 的五音），使二者可以用和声连接法连接，并为不协和音（四度音）做正常的预备。但在终止中，它也常在没有下属和弦的情况下直接放在主和弦的后面，这种进行对于半终止来说最为典型。' }
        ],
        analysis: '终止四六和弦（K₄⁶）是主三和弦的第二转位形式，但具有复功能——低音为属功能音，上方为主功能音，属功能占优势。它必须解决到属和弦。一般重复属音（D 的根音），解决时属音保持、主功能音级进下行。节拍上须在强拍或次强拍。常用下属和弦作预备，也可直接接在主和弦之后。',
        exercises: [
            '口答习题：分析乐曲中应用终止四六和弦的条件。',
            '书面习题：为给定旋律和低音配和声，在终止处正确使用终止四六和弦。',
            '键盘习题：弹奏两拍子的、在中间和结尾的终止中带有终止四六和弦的最简单的乐段。'
        ]
    },
    11: {
        teaching: [
            { type: 'heading', text: '一、六和弦的结构与标记' },
            { type: 'text', content: '三和弦的第一转位叫做六和弦。六和弦的标记是在功能标记下面加一个数字 6，如 T₆、S₆、D₆。' },
            { type: 'heading', text: '二、六和弦的重复音及排列法' },
            { type: 'text', content: '正三和弦的六和弦重复根音或五音。最好不重复三音，即使要用也是在一定条件下。六和弦有更多的重复法与排列法，因此它与三和弦或六和弦的连接也更为多样。' },
            { type: 'example', title: '例 1：T₆ 与 D₆（C 大调，重复五音）', fourPart: [{ s: ['G4'], a: ['E4'], t: ['E3'], b: ['C3'] }, { s: ['F4'], a: ['D4'], t: ['B3'], b: ['B2'] }] },
            { type: 'practice', label: '集中练习：正三和弦的六和弦' },
            { type: 'heading', text: '三、六和弦的应用' },
            { type: 'text', content: '六和弦由于自己音响上的特点，它没有原位三和弦那样稳定，因此它主要应用在结构的中间，使陈述更为流畅。一般来说，任何用来结束一个乐句或乐段的终止都不用六和弦作为结束和弦，因为这会使终止变成不完满终止，因此它最好用在开始的结构（如第一乐句）中。' },
            { type: 'heading', text: '四、声部进行与连接' },
            { type: 'text', content: '在声部进行中，平行八度（一度）以及反方向的八度进行（无论是从一度到八度还是从八度到一度）都是不允许的。' },
            { type: 'text', content: '六和弦与四、五度关系三和弦的连接用和声的连接法，声部平稳进行，不用跳进。' },
            { type: 'text', content: 'S—D₆ 连接时，低音应作减五度下行而不作增四度上行。为了避免平行五度，属和弦的六和弦（D₆）必须重复五音。' },
            { type: 'heading', text: '五、配和声要点' },
            { type: 'text', content: 'a. 为了终止的需要，应减少原位三和弦的使用；b. 避免在旋律与低音两个声部中同时出现跳进；c. 在第二乐句中，原位的主三和弦应尽可能只用在乐句的开头和结尾。' }
        ],
        analysis: '六和弦是三和弦的第一转位，标记为功能符号下加数字 6。正三和弦的六和弦重复根音或五音（一般不重复三音）。它不如原位三和弦稳定，主要用于结构中间使陈述流畅，终止处不宜用六和弦结束。连接时避免平行八度和反向八度；与四五度关系三和弦用和声连接法；S—D₆ 连接时低音作减五度下行，D₆ 须重复五音以避免平行五度。',
        exercises: [
            '键盘习题：在不同的大小调上构成 T、S、D 的六和弦，使用不同的重复音；弹奏 T—D₆—T、T—S₆—T、T—S₆—D 等进行。',
            '书面习题：为给定低音和旋律配和声，使用六和弦。'
        ]
    },
    12: {
        teaching: [
            { type: 'heading', text: '一、根音跳进与五音跳进' },
            { type: 'text', content: '三和弦与六和弦连接时，可以在根音或五音之间形成跳进。为了保证声部进行的正确（避免平行八度或平行五度），两个和弦中必须有一个是六和弦。' },
            { type: 'text', content: '当这种跳进是下行时，第一个和弦应该是开放排列的原位三和弦，第二个和弦是六和弦，低音下行（与跳进成同向进行）。' },
            { type: 'example', title: '例 1：T — D₆ 下行根音跳进（G→D，开放→六和弦）', fourPart: [{ s: ['G4'], a: ['C4'], t: ['E3'], b: ['C3'] }, { s: ['D4'], a: ['B3'], t: ['G3'], b: ['B2'] }] },
            { type: 'text', content: '当这种跳进是上行时，第一个和弦用混合排列，第二个和弦用密集排列，低音上行（与跳进成反向进行）。' },
            { type: 'heading', text: '二、混合跳进' },
            { type: 'text', content: '六和弦与不同功能的三和弦连接时，可以在它们的不同类的和弦音（根音与三音、五音与三音等）之间形成六度、减五度，偶尔还有七度的跳进。' },
            { type: 'practice', label: '集中练习：三和弦与六和弦连接的跳进' },
            { type: 'heading', text: '三、隐伏五八度' },
            { type: 'text', content: '同向进行到八度或五度就突出了它们空洞的音响。但只有出现在两个外声部并在高音部有上跳进的隐伏五度才是禁止的，因为这时听起来最明显。前面介绍的有关三和弦与六和弦连接的顺序、排列法、声部进行等方面的要求正是为了避免出现这种情况。' },
            { type: 'heading', text: '四、跳进的作用' },
            { type: 'text', content: '采用各种跳进（三音、根音、五音以及混合的）大大地扩展了声部进行的手段。大多数情况下，声部的跳进应与平稳进行交替出现。比之同一和弦的转换，不同和弦间的跳进更强调声部在跳进之后一定要作反向进行。中间声部的跳进主要是作为一种辅助性的技术手段，在声部进行有困难的时候使用。' }
        ],
        analysis: '三和弦与六和弦连接时可出现根音跳进、五音跳进和混合跳进。下行跳进时第一和弦为开放排列原位三和弦、第二为六和弦（低音下行）；上行跳进时第一为混合排列、第二为密集排列（低音上行）。只有两个外声部同向且高音部上跳进形成的隐伏五度才被禁止。跳进后应作反向进行，与平稳进行交替使用。',
        exercises: [
            '键盘习题：在不同的调上弹奏 T—S₆—D、T—D₆—D—T（高音部上行跳进）以及 T—T₆—S、T—S₆—D（高音部下行跳进）等连接。',
            '书面习题：为给定片断配和声，使用三和弦与六和弦连接时的跳进。'
        ]
    },
    13: {
        teaching: [
            { type: 'heading', text: '一、四、五度关系的两个六和弦' },
            { type: 'text', content: '四、五度关系的两个六和弦连接时，使用和声连接法，使共同音保持不动。如果共同音只在一个声部保持不动，那另一个声部（一般是高音部）就与低音部作平行或反行的跳进。当两个六和弦的重复音相同时，这种跳进是可能的；而当两个六和弦的重复音不同时，这种跳进更是必须的。' },
            { type: 'practice', label: '集中练习：两个六和弦的连接' },
            { type: 'heading', text: '二、二度关系的两个六和弦' },
            { type: 'text', content: '二度关系的六和弦（如 S₆—D₆）连接时，声部进行要按照以下方法：' },
            { type: 'text', content: 'a. S₆ 要重复根音，D₆ 要重复五音。' },
            { type: 'text', content: 'b. 在三个声部中构成平行六和弦进行，另一个声部作反向进行，使和弦形成正确的重复音。' },
            { type: 'text', content: 'c. 各声部都作平稳进行时，S₆ 必须用根音旋律位置（否则必然要形成平行八度或平行五度）。' },
            { type: 'example', title: '例 1：S₆ — D₆ 连接（平行六和弦进行）', fourPart: [{ s: ['F4'], a: ['A3'], t: ['F3'], b: ['F2'] }, { s: ['E4'], a: ['B3'], t: ['G3'], b: ['B2'] }] }
        ],
        analysis: '两个六和弦连接分两种情况：四、五度关系时用和声连接法，共同音保持，另一声部与低音作平行或反行跳进（重复音不同时跳进必须）；二度关系（S₆—D₆）时，S₆ 重复根音、D₆ 重复五音，三个声部作平行六和弦进行、另一声部反向，各声部平稳时 S₆ 须用根音旋律位置以避免平行五八度。',
        exercises: [
            '书面习题：为给定旋律和低音配和声，使用两个六和弦的连接。',
            '键盘习题：弹奏 T—S₆—D—T、t—s₆—K₄⁶—D—t、T₆—S₆—D—T、D₆—T₆—S₆—K₄⁶—D—T 等进行。'
        ]
    },
    14: {
        teaching: [
            { type: 'heading', text: '一、经过的四六和弦' },
            { type: 'text', content: '经过的四六和弦典型的声部进行是平稳进行。在低音向上或向下级进的同时，上方声部之一（经常是高音部）以相同的音向相反的方向作同样的进行，另一个声部保持不动，第四个声部作级进下行再返回。' },
            { type: 'example', title: '例 1：经过的四六和弦 T — D₄⁶ — T₆', fourPart: [{ s: ['E5'], a: ['E5'], t: ['C4'], b: ['C3'] }, { s: ['F5'], a: ['D5'], t: ['G4'], b: ['G3'] }, { s: ['G5'], a: ['C5'], t: ['E4'], b: ['E3'] }] },
            { type: 'practice', label: '集中练习：经过与辅助四六和弦' },
            { type: 'heading', text: '二、辅助的四六和弦' },
            { type: 'text', content: '辅助的四六和弦要求声部进行非常平稳，低音与它的重复音保持不动，另两个声部平行地（相距三度或六度）级进上行，然后返回。辅助的四六和弦和经过的四六和弦以及终止的四六和弦一样，一般都重复自己的低音。' },
            { type: 'text', content: '作为特殊情况，辅助的四六和弦也可以采用更为自由的声部进行，包括在一个声部中跳进。' },
            { type: 'heading', text: '三、辅助四六和弦的应用' },
            { type: 'text', content: '在补充的变格终止中经常采用辅助的下属四六和弦，形成这种终止的另一种形式。如果辅助的 S₄⁶ 出现在不完全终止的主和弦之后，那么其中的一个声部从 T 到 S₄⁶。' }
        ],
        analysis: '经过的四六和弦：低音级进上行或下行，上方一声部反向同音进行，一声部保持，第四声部级进下行再返回。辅助的四六和弦：低音与重复音保持不动，另两个声部平行三度或六度级进上行后返回，一般重复低音。两者均为装饰性和弦，不改变功能进行。辅助的下属四六和弦常用于补充变格终止。',
        exercises: [
            '键盘习题：在不同的调上弹奏用经过的四六和弦的进行（如 T—D₄⁶—T₆、T₆—D₄⁶—T、S—T₄⁶—S₆ 等）以及用辅助的四六和弦的进行。',
            '书面习题：为给定旋律和低音配和声，使用经过与辅助的四六和弦。'
        ]
    }
};

const appState = {
    currentPhase: 'basic',
    currentCourse: null,
    currentMode: 'learn',
    currentLevel: 1,
    currentChapter: null,
    levelSession: { level: 1, questions: [], currentIndex: 0, correct: 0, wrong: 0, score: 0, currentQuestion: null, selectedNotes: [] },
    triadSession: null,
    fourPartSession: null,
    userInfo: { school: '', majorClass: '', name: '', teacher: '', saved: false },
    audioInitialized: false,
    startTime: Date.now(),
    activityMs: 0,
    returnTargetPage: null,
    chapterProgress: {},
    staffNotes: []
};

function initializeChapterProgress() {
    appState.chapterProgress = {};
    textbookChapters.forEach(chapter => {
        appState.chapterProgress[chapter.id] = {
            unlocked: true,
            completed: false,
            mastery: 0
        };
    });
}

let audioCtx = null;
// ==================== 音量调节（全局输出增益，可放大到 250%，默认 100%） ====================
const AUDIO_VOLUME_KEY = 'harmony_audio_volume';
const AUDIO_VOLUME_MAX = 2.5;
let audioVolume = 1.0;
let audioMasterGain = null;
let audioLimiter = null;
function loadAudioVolumeSetting() {
    try {
        const raw = parseFloat(localStorage.getItem(AUDIO_VOLUME_KEY));
        if (isFinite(raw)) audioVolume = Math.max(0, Math.min(AUDIO_VOLUME_MAX, raw));
    } catch (e) { }
    return audioVolume;
}
function ensureAudioMaster() {
    if (!audioCtx) return null;
    if (!audioMasterGain) {
        audioMasterGain = audioCtx.createGain();
        audioMasterGain.gain.value = audioVolume;
        // 高音量时加一个轻量限幅器，避免和弦叠加时严重削波失真
        if (typeof audioCtx.createDynamicsCompressor === 'function') {
            try {
                audioLimiter = audioCtx.createDynamicsCompressor();
                audioLimiter.threshold.value = -2;
                audioLimiter.knee.value = 0;
                audioLimiter.ratio.value = 12;
                audioLimiter.attack.value = 0.003;
                audioLimiter.release.value = 0.12;
                audioMasterGain.connect(audioLimiter);
                audioLimiter.connect(audioCtx.destination);
            } catch (e) {
                audioLimiter = null;
                audioMasterGain.connect(audioCtx.destination);
            }
        } else {
            audioMasterGain.connect(audioCtx.destination);
        }
    }
    return audioMasterGain;
}
function audioOutputNode() {
    return ensureAudioMaster() || (audioCtx ? audioCtx.destination : null);
}
function updateVolumeUI() {
    const pct = Math.round(audioVolume * 100);
    const range = document.getElementById('volumeRange');
    const label = document.getElementById('volumeValue');
    const btn = document.getElementById('volumeToggleBtn');
    if (range) range.value = String(pct);
    if (label) label.textContent = pct + '%';
    if (btn) {
        btn.textContent = pct <= 0 ? '🔇' : '🔊';
        btn.title = '音量 ' + pct + '%（点击调节）';
    }
}
function applyAudioVolume(v) {
    audioVolume = Math.max(0, Math.min(AUDIO_VOLUME_MAX, Number(v) || 0));
    try { localStorage.setItem(AUDIO_VOLUME_KEY, String(Math.round(audioVolume * 100) / 100)); } catch (e) { }
    if (audioMasterGain) {
        try {
            if (audioCtx) audioMasterGain.gain.cancelScheduledValues(audioCtx.currentTime);
            audioMasterGain.gain.value = audioVolume;
        } catch (e) { audioMasterGain.gain.value = audioVolume; }
    }
    updateVolumeUI();
}
function initVolumeControl() {
    loadAudioVolumeSetting();
    const btn = document.getElementById('volumeToggleBtn');
    const panel = document.getElementById('volumePanel');
    const range = document.getElementById('volumeRange');
    if (btn && panel) {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            panel.classList.toggle('show');
        });
    }
    if (range) {
        range.addEventListener('input', () => applyAudioVolume(Number(range.value) / 100));
        range.addEventListener('change', () => applyAudioVolume(Number(range.value) / 100));
    }
    document.querySelectorAll('#volumePanel [data-vol]').forEach(b => {
        b.addEventListener('click', () => applyAudioVolume(Number(b.dataset.vol) / 100));
    });
    document.addEventListener('click', e => {
        if (!panel || !panel.classList.contains('show')) return;
        if (panel.contains(e.target) || (btn && (e.target === btn || btn.contains(e.target)))) return;
        panel.classList.remove('show');
    });
    updateVolumeUI();
}

// 辅助函数
function getCoursesInOrder() {
    const arr = [];
    ['basic', 'advanced', 'improve'].forEach(phase => courses[phase].forEach(course => arr.push({ phase, course })));
    arr.sort((a, b) => a.course.id - b.course.id);
    return arr;
}
function syncCourseUnlockChain() {
    // 测试阶段：取消闯关模式，所有关卡均开放
    const list = getCoursesInOrder();
    list.forEach(item => {
        const c = item.course;
        c.unlocked = true;
        if (c.status === 'locked') c.status = 'not-started';
    });
}
// 按用户隔离存储：每个用户名一个独立的 localStorage key，避免切换用户数据混淆
function currentUserKey() {
    // 用「学校 + 班级 + 姓名」组合作为唯一标识，避免不同学校/班级同名混淆
    const ui = appState.userInfo || {};
    const parts = [ui.school, ui.majorClass, ui.name].map(s => (s || '').trim());
    return parts.every(p => p) ? parts.join('|') : '';
}
function storageKeyForUser(key) {
    return 'harmonyProgress_' + key;
}
// 恢复最后一次登录的用户信息（刷新/重开页面时回显该用户，免重复输入）
function restoreLastUserInfo() {
    const lastKey = localStorage.getItem('harmony_last_user');
    if (!lastKey) return;
    const raw = localStorage.getItem(storageKeyForUser(lastKey));
    if (!raw) return;
    try {
        const progress = JSON.parse(raw);
        if (progress.userInfo) appState.userInfo = { ...appState.userInfo, ...progress.userInfo };
    } catch (e) { }
}
// 新用户：全部学习数据归零（进度、成绩、习题答案、学习时长）
function resetAllLearningData() {
    initializeChapterProgress();
    for (let phase in courses) courses[phase].forEach(c => { c.progress = 0; c.bestAccuracy = 0; c.passed75 = false; c.status = 'not-started'; });
    for (let i = 1; i <= 5; i++) { keyRanges[i].progress = { correct: 0, total: 0, completed: false }; keyRanges[i].completed = false; keyRanges[i].unlocked = (i === 1); }
    appState.activityMs = 0;
    appState.startTime = Date.now();
    if (hwState) hwResetState();
    hwCurrentQuestion = '';
    syncCourseUnlockChain();
}
function loadProgress() {
    const key = currentUserKey();
    const saved = key ? localStorage.getItem(storageKeyForUser(key)) : null;
    if (saved) {
        try {
            const progress = JSON.parse(saved);
            for (let phase in courses) courses[phase].forEach(c => { if (progress[`${phase}_${c.id}`]) Object.assign(c, progress[`${phase}_${c.id}`]); });
            if (progress.keyRanges) for (let i = 1; i <= 5; i++) if (progress.keyRanges[i]) keyRanges[i] = { ...keyRanges[i], ...progress.keyRanges[i] };
            if (progress.chapterProgress) appState.chapterProgress = { ...appState.chapterProgress, ...progress.chapterProgress };
            if (progress.userInfo) appState.userInfo = { ...appState.userInfo, ...progress.userInfo };
            if (progress.startTime) appState.startTime = progress.startTime;
            if (progress.activityMs) appState.activityMs = progress.activityMs;
        } catch (e) { }
    }
    if (!appState.chapterProgress || Object.keys(appState.chapterProgress).length === 0) initializeChapterProgress();
    // 测试阶段：确保所有章节均解锁，并补齐新增章节的进度记录
    textbookChapters.forEach(ch => {
        if (!appState.chapterProgress[ch.id]) appState.chapterProgress[ch.id] = { unlocked: true, completed: false, mastery: 0 };
        appState.chapterProgress[ch.id].unlocked = true;
    });
    keyRanges[1].unlocked = true;
    syncCourseUnlockChain();
    // 用最新权重公式重新计算各章节掌握度（避免旧版本保存的 mastery 过期）
    textbookChapters.forEach(ch => refreshChapterMastery(ch.id));
    saveProgress();
}
function saveProgress() {
    const progress = {};
    for (let phase in courses) courses[phase].forEach(c => { progress[`${phase}_${c.id}`] = { unlocked: c.unlocked, progress: c.progress, status: c.status, passed75: c.passed75, bestAccuracy: c.bestAccuracy || 0 }; });
    progress.keyRanges = {}; for (let i = 1; i <= 5; i++) progress.keyRanges[i] = { unlocked: keyRanges[i].unlocked, progress: keyRanges[i].progress, completed: keyRanges[i].completed };
    progress.chapterProgress = appState.chapterProgress;
    progress.userInfo = appState.userInfo;
    progress.startTime = appState.startTime;
    progress.activityMs = appState.activityMs || 0;
    const key = currentUserKey();
    if (key) {
        localStorage.setItem(storageKeyForUser(key), JSON.stringify(progress));
        localStorage.setItem('harmony_last_user', key); // 记录最后登录用户，刷新后回显
    }
}
function updateStats() {
    // 总进度：所有章节掌握度（mastery）的平均值
    // 平均正确率：所有练习答题的「答对数 / 总题数」
    // 已通关关卡：completed 的章节数
    // 学习时长：页面活动时长（静止不计入）
    const PRACTICE_TOTAL = { listen: 10, build: 10, arrange: 10, upper: 10, fourpart: 10 };
    let masterySum = 0, mastered = 0;
    let totalCorrect = 0, totalQuestions = 0;
    textbookChapters.forEach(ch => {
        const prog = appState.chapterProgress[ch.id];
        if (!prog) return;
        masterySum += computeChapterMastery(ch.id);
        if (prog.completed) mastered++;
        const scores = prog.scores || {};
        Object.keys(scores).forEach(type => {
            const arr = scores[type] || [];
            if (!Array.isArray(arr)) return; // homework 等对象数据不参与「平均正确率」统计
            const perTotal = PRACTICE_TOTAL[type] || 10;
            arr.forEach(c => { totalCorrect += (c || 0); totalQuestions += perTotal; });
        });
    });
    const totalProgress = textbookChapters.length ? Math.round(masterySum / textbookChapters.length) : 0;
    const accuracy = totalQuestions ? Math.round(totalCorrect / totalQuestions * 100) : 0;
    const learningMinutes = Math.floor((appState.activityMs || 0) / 60000);
    const zsTotal = document.getElementById('zs-total-progress');
    const zsAvg = document.getElementById('zs-avg-score');
    const zsMastered = document.getElementById('zs-mastered-count');
    const zsTime = document.getElementById('zs-learning-time');
    if (zsTotal) zsTotal.textContent = totalProgress + '%';
    if (zsAvg) zsAvg.textContent = accuracy + '%';
    if (zsMastered) zsMastered.textContent = mastered;
    if (zsTime) zsTime.textContent = learningMinutes;
}

// ==================== 页面活动时长追踪（登录后活动时长总和，静止不计入） ====================
const ACTIVITY_IDLE_MS = 60 * 1000; // 超过 60 秒无任何交互视为静止
const activityTracker = { lastActiveAt: 0, lastTickAt: 0, timer: null, started: false };
function activityMark() { activityTracker.lastActiveAt = Date.now(); }
function activityTick() {
    const now = Date.now();
    if (activityTracker.lastActiveAt && (now - activityTracker.lastActiveAt < ACTIVITY_IDLE_MS)) {
        appState.activityMs = (appState.activityMs || 0) + (now - activityTracker.lastTickAt);
    }
    activityTracker.lastTickAt = now;
    const zsTime = document.getElementById('zs-learning-time');
    if (zsTime) zsTime.textContent = Math.floor((appState.activityMs || 0) / 60000);
}
function activityStart() {
    if (activityTracker.started) return;
    activityTracker.started = true;
    activityTracker.lastActiveAt = 0; // 初始视为未活动：登录后保持静止不计时
    activityTracker.lastTickAt = Date.now();
    activityTracker.timer = setInterval(activityTick, 1000);
    ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll', 'wheel', 'click', 'pointerdown'].forEach(evt => {
        document.addEventListener(evt, activityMark, { passive: true });
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) { activityTick(); saveProgress(); if (typeof hwSaveDraftNow === 'function') hwSaveDraftNow(); }
        else { activityTracker.lastTickAt = Date.now(); }
    });
    window.addEventListener('beforeunload', () => { activityTick(); saveProgress(); if (typeof hwSaveDraftNow === 'function') hwSaveDraftNow(); });
    window.addEventListener('pagehide', () => { if (typeof hwSaveDraftNow === 'function') hwSaveDraftNow(); });
}
function renderZhengSanHub() {
    const container = document.getElementById('zheng-san-course-list');
    if (!container) return;
    container.innerHTML = '';

    const phaseChapters = textbookChapters.filter(ch => ch.phase === appState.currentPhase);
    phaseChapters.forEach(chapter => {
        const progress = appState.chapterProgress[chapter.id] || { unlocked: true, completed: false, mastery: 0 };
        const locked = !progress.unlocked;
        const card = document.createElement('div');
        card.className = `zs-level-card${locked ? ' locked' : ''}`;

        const statusText = locked ? '未解锁' : (progress.completed ? '已完成' : '学习中');
        const statusClass = locked ? 'locked' : (progress.completed ? 'cleared' : 'learning');

        card.innerHTML = `
            <div class="zs-level-info">
                <div class="zs-level-title">${chapter.title}</div>
                <div class="zs-level-desc">${chapter.summary}</div>
            </div>
            <div class="zs-level-side">
                <div class="zs-mastery">
                    <span class="zs-mastery-num">${locked ? '—' : progress.mastery + '%'}</span>
                    <span class="zs-mastery-label">掌握度</span>
                </div>
                <span class="zs-pill ${statusClass}">${statusText}</span>
            </div>
        `;

        if (!locked) card.addEventListener('click', () => openChapterFromHub(chapter));
        container.appendChild(card);
    });
}

function openChapterFromHub(chapter) {
    if (!appState.userInfo.saved) { alert('请先填写并保存学生信息'); return; }
    appState.returnTargetPage = 'zheng-san-page';
    appState.currentChapter = chapter;
    document.getElementById('learn-title').textContent = `📘 ${chapter.title}`;
    pageManager.switchToPage('learn-page');
    loadChapterContent(chapter);
    setTimeout(() => { if (window.refreshPianoLayout) window.refreshPianoLayout(); }, 80);
}

// 获取和声分析题目列表（兼容旧 analysisExamples 数据）
function getAnalysisItems(content) {
    if (content.analysisItems && content.analysisItems.length) return content.analysisItems;
    return (content.analysisExamples || []).map(ex => ({ title: ex.key || '谱例', fourPart: ex.fourPart, chords: ex.chords }));
}
// 用 OpenSheetMusicDisplay 渲染 MusicXML 谱例
function renderMusicXml(container, url) {
    if (window.opensheetmusicdisplay && window.opensheetmusicdisplay.OpenSheetMusicDisplay) {
        const OSMD = window.opensheetmusicdisplay.OpenSheetMusicDisplay;
        const osmd = new OSMD(container, { autoResize: true, backend: 'svg' });
        fetch(url)
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
            .then(xml => osmd.load(xml).then(() => osmd.render()))
            .catch(() => { container.innerHTML = '<p class="ch-text">谱例加载失败（请检查 MusicXML 文件）</p>'; });
    } else {
        container.innerHTML = '<p class="ch-text">谱例渲染库未加载</p>';
    }
}
// —— MusicXML → 习题编辑器小节数据（四声部钢琴缩编）——
function hwKeyIndexFromFifths(fifths, mode) {
    if (mode === 'minor') {
        const map = { 0: 13, 1: 14, 2: 15, 3: 16, 4: 17, 5: 18, 6: 19, '-1': 20, '-2': 21, '-3': 22, '-4': 23, '-5': 24, '-6': 25 };
        return map[fifths] != null ? map[fifths] : 13;
    }
    const map = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, '-1': 7, '-2': 8, '-3': 9, '-4': 10, '-5': 11, '-6': 12 };
    return map[fifths] != null ? map[fifths] : 0;
}
function hwDurFromUnits(units, divisions) {
    const beats = divisions ? units / divisions : 1;
    if (beats >= 4) return 'w';
    if (beats >= 3) return 'hd';
    if (beats >= 2) return 'h';
    if (beats >= 1.5) return 'qd';
    if (beats >= 1) return 'q';
    if (beats >= 0.75) return '8d';
    if (beats >= 0.5) return '8';
    return '16';
}
function hwMusicXmlPitchToVex(pitch) {
    const m = /^([A-G])([#b]*)(-?\d+)$/.exec(pitch || '');
    if (!m) return null;
    return m[1].toLowerCase() + (m[2] || '') + '/' + m[3];
}
function parseMeasureAttributes(measureEl, state) {
    const attrs = measureEl.querySelector(':scope > attributes') || measureEl.querySelector('attributes');
    if (!attrs) return;
    const d = parseInt(attrs.querySelector('divisions')?.textContent || '', 10);
    if (d > 0) state.divisions = d;
    const b = parseInt(attrs.querySelector('time beats')?.textContent || '', 10);
    const bt = parseInt(attrs.querySelector('time beat-type')?.textContent || '', 10);
    if (b > 0 && bt > 0) state.timeSig = b + '/' + bt;
    const fifthsEl = attrs.querySelector('key fifths');
    if (fifthsEl) {
        const mode = attrs.querySelector('key mode')?.textContent || 'major';
        state.keyIndex = hwKeyIndexFromFifths(parseInt(fifthsEl.textContent || '0', 10), mode);
    }
}

function parseMeasureEvents(measureEl, state) {
    const divisions = state.divisions || 1;
    const m = { voices: { S: [], A: [], T: [], B: [] }, chordLabels: [], texts: [] };
    const events = [];
    let cursor = 0, lastStart = 0;

    Array.from(measureEl.children).forEach(el => {
        if (el.tagName === 'backup') {
            cursor -= parseInt(el.querySelector('duration')?.textContent || '0', 10);
            lastStart = cursor;
            return;
        }
        if (el.tagName === 'forward') {
            cursor += parseInt(el.querySelector('duration')?.textContent || '0', 10);
            lastStart = cursor;
            return;
        }
        if (el.tagName === 'direction') {
            const staff = parseInt(el.querySelector('staff')?.textContent || '1', 10);
            const offset = parseInt(el.querySelector('offset')?.textContent || '0', 10);
            const words = Array.from(el.querySelectorAll('direction-type words')).map(w => w.textContent).join('');
            const dynamics = Array.from(el.querySelectorAll('direction-type dynamics')).map(w => w.textContent).join('');
            const text = (words + (dynamics ? ' ' + dynamics : '')).trim();
            if (text) {
                const beat = Math.round((cursor + offset) / divisions * 100) / 100;
                const last = m.texts[m.texts.length - 1];
                if (last && last.staff === staff && Math.abs(last.beat - beat) < 0.01) last.text += text;
                else m.texts.push({ beat, text, staff });
            }
            return;
        }
        if (el.tagName !== 'note') return;

        const dur = parseInt(el.querySelector('duration')?.textContent || '0', 10);
        const isChord = !!el.querySelector(':scope > chord');
        const start = isChord ? lastStart : cursor;
        if (!isChord) { lastStart = start; cursor += dur; }
        const staff = parseInt(el.querySelector('staff')?.textContent || '1', 10);
        const voice = el.querySelector('voice')?.textContent || '1';
        const rest = !!el.querySelector('rest');
        const pitchEl = el.querySelector('pitch');
        let pitch = null;
        if (pitchEl) {
            const step = pitchEl.querySelector('step')?.textContent || 'C';
            const octave = pitchEl.querySelector('octave')?.textContent || '4';
            const alter = pitchEl.querySelector('alter')?.textContent;
            let acc = '';
            if (alter === '1') acc = '#';
            else if (alter === '-1') acc = 'b';
            else if (alter === '-2') acc = 'bb';
            else if (alter === '2') acc = '##';
            pitch = step + acc + octave;
        }

        const slurStarts = [], slurStops = [];
        el.querySelectorAll('notations slur').forEach(s => {
            const num = s.getAttribute('number') || '1';
            const info = { num, pitch, orientation: s.getAttribute('orientation') || 'over' };
            if (s.getAttribute('type') === 'start') slurStarts.push(info);
            else if (s.getAttribute('type') === 'stop') slurStops.push(info);
        });
        const tieTypes = new Set();
        el.querySelectorAll('tie, notations tied').forEach(t => {
            const ty = t.getAttribute('type');
            if (ty) tieTypes.add(ty);
        });
        const fermata = !!el.querySelector('notations fermata');
        const lyric = el.querySelector('lyric text')?.textContent || '';

        let ev = events.find(e => e.staff === staff && e.voice === voice && e.start === start);
        if (!ev) {
            ev = { staff, voice, start, dur, notes: [], rest: false, slurStarts: [], slurStops: [], tieStarts: [], tieStops: [], fermata: false, lyric: '' };
            events.push(ev);
        }
        if (rest) ev.rest = true;
        if (pitch) ev.notes.push({ pitch });
        ev.slurStarts.push(...slurStarts);
        ev.slurStops.push(...slurStops);
        if (tieTypes.has('start')) ev.tieStarts.push('1');
        if (tieTypes.has('stop')) ev.tieStops.push('1');
        if (fermata) ev.fermata = true;
        if (lyric) ev.lyric = lyric;
    });

    // 每谱表最多取两条声部线：上谱表 S/A，下谱表 T/B；同拍多个音保留为和弦音
    const staffTargets = { 1: ['S', 'A'], 2: ['T', 'B'] };
    [1, 2].forEach(staff => {
        const staffEvents = events.filter(e => e.staff === staff);
        const voiceNums = Array.from(new Set(staffEvents.map(e => e.voice))).sort((a, b) => Number(a) - Number(b));
        // 第 3 条及以后的声部并入本谱表第二条声部，至少保留音符与连线，避免低音谱表连线丢失
        voiceNums.forEach((voiceNum, idx) => {
            const target = staffTargets[staff][Math.min(idx, 1)];
            staffEvents.filter(e => e.voice === voiceNum).sort((a, b) => a.start - b.start).forEach(e => {
                const rawPitches = e.notes.map(n => n.pitch).filter(Boolean);
                rawPitches.sort((a, b) => (noteToMidi(a) || 0) - (noteToMidi(b) || 0));
                const pitches = rawPitches.map(hwMusicXmlPitchToVex).filter(Boolean);
                m.voices[target].push({
                    beat: Math.round(e.start / divisions * 100) / 100,
                    dur: hwDurFromUnits(e.dur, divisions),
                    pitch: pitches[0] || null,
                    pitches,
                    rest: !!e.rest,
                    slurStarts: e.slurStarts,
                    slurStops: e.slurStops,
                    tieStarts: e.tieStarts,
                    tieStops: e.tieStops,
                    fermata: e.fermata,
                    lyric: e.lyric || ''
                });
            });
        });
    });
    const barStyle = measureEl.querySelector(':scope > barline bar-style') || measureEl.querySelector('barline bar-style');
    if (barStyle) m.barStyle = barStyle.textContent.trim();
    return m;
}

function parseMusicXmlToMeasures(xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    const part = doc.querySelector('part') || doc;
    const state = { divisions: 1, timeSig: '4/4', keyIndex: 0 };
    const measures = [];
    const measureEls = part.querySelectorAll(':scope > measure').length
        ? part.querySelectorAll(':scope > measure')
        : part.querySelectorAll('measure');
    measureEls.forEach(measureEl => {
        parseMeasureAttributes(measureEl, state);
        measures.push(parseMeasureEvents(measureEl, state));
    });
    const last = measures[measures.length - 1];
    return { measures, keyIndex: state.keyIndex, timeSig: state.timeSig, endBarStyle: last ? last.barStyle : '' };
}
// 从解析结果提取连音线（供编辑器 hwState.ties 使用）
function hwTiesFromParsed(parsed) {
    const ties = [];
    const pending = {};
    ((parsed && parsed.measures) || []).forEach((m, mi) => {
        ['S', 'A', 'T', 'B'].forEach(v => {
            ((m.voices && m.voices[v]) || []).forEach(nt => {
                const key = v + ':' + (nt.pitch || '');
                if ((nt.tieStarts || []).length) pending[key] = { m: mi, b: nt.beat };
                if ((nt.tieStops || []).length && pending[key]) {
                    ties.push({ voice: v, m1: pending[key].m, b1: pending[key].b, m2: mi, b2: nt.beat });
                    delete pending[key];
                }
            });
        });
    });
    return ties;
}
// 打开和声分析练习：渲染谱例 + 调标记/和弦标记留白
// 调名文本（如 "C 大调" / "a小调"）→ HW_KEY_OPTIONS 下标
function hwKeyIndexFromLabel(label) {
    const s = String(label || '');
    const m = s.match(/([A-Ga-g])([#♯b♭]?)\s*(?:大调|小调)/);
    if (!m) return 0;
    const raw = m[2] || '';
    const acc = (raw === '#' || raw === '♯') ? '♯' : ((raw === 'b' || raw === '♭') ? '♭' : '');
    const major = s.indexOf('小调') < 0;
    const idx = HW_KEY_OPTIONS.findIndex(k => k.letter === m[1].toUpperCase() && (k.acc || '') === acc && k.major === major);
    return idx >= 0 ? idx : 0;
}
// 兼容旧数据：{ fourPart: [{s,a,t,b}], chords } → 编辑器的 parsed 结构
function fourPartItemToParsed(item) {
    const toVoice = arr => (arr || []).map(p => toVexKey(p)).filter(Boolean).map(p => ({ pitch: p, beat: 0, dur: 'w' }));
    const measures = (item.fourPart || []).map(m => ({
        voices: { S: toVoice(m.s), A: toVoice(m.a), T: toVoice(m.t), B: toVoice(m.b) },
        chordLabels: []
    }));
    return { measures: measures, keyIndex: hwKeyIndexFromLabel(item.key || ''), timeSig: '4/4' };
}
// 打开和声分析练习：支持内联 MusicXML、仓库路径 MusicXML、以及旧的内置四部和声
function openAnalysisExercise(chapter, item) {
    if (!appState.userInfo.saved) { alert('请先保存学生信息'); return; }
    if (item && item.musicxml) {
        loadMusicXmlText(item.musicxml)
            .then(xml => hwOpenAnalysisEditor(chapter, item, parseMusicXmlToMeasures(xml)))
            .catch(err => alert('谱例加载失败：' + (err && err.message ? err.message : err)));
        return;
    }
    if (item && item.fourPart && item.fourPart.length) {
        hwOpenAnalysisEditor(chapter, item, fourPartItemToParsed(item));
        return;
    }
    alert('该分析题还没有谱例：请任课教师在「编辑本页 → 和声分析」里上传 MusicXML。');
}
// ==================== 教学内容：老师在线编辑（覆盖 chapterContent） ====================
// 存储优先级：localStorage（本机编辑）> chapter-data.js（随仓库发布）> app.js 内置内容
const CHAPTER_CONTENT_KEY = 'harmony_chapter_content_v1';
let chapterOverrides = {};
let chapterEditState = null;
const CE_BLOCK_LABELS = {
    heading: '小标题', text: '文字段落', image: '图片', musicxml: 'MusicXML 谱例',
    example: '内置谱例（只读）', practice: '练习入口（只读）', html: 'HTML 图形块（只读）'
};
// 任课教师身份：与学生信息的「专业班级」约定一致（题库管理也用这个判断）
function isTeacherUser() {
    const ui = (appState && appState.userInfo) || {};
    return String(ui.majorClass || '').trim() === '任课教师';
}
// ==================== 任课教师本机密码（仅保存哈希，不保存明文） ====================
const TEACHER_PASSWORD_KEY = 'harmony_teacherPasswordHash_v1';
const TEACHER_DEFAULT_PASSWORD = '112233';
function hashTeacherPassword(value) {
    let hash = 2166136261;
    const text = String(value == null ? '' : value);
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return 'h' + (hash >>> 0).toString(16);
}

const teacherAuthManager = {
    unlocked: false,
    _success: null,
    _cancel: null,

    hasCustomPassword() {
        try { return !!localStorage.getItem(TEACHER_PASSWORD_KEY); } catch (e) { return false; }
    },
    storedHash() {
        try {
            return localStorage.getItem(TEACHER_PASSWORD_KEY) || hashTeacherPassword(TEACHER_DEFAULT_PASSWORD);
        } catch (e) {
            return hashTeacherPassword(TEACHER_DEFAULT_PASSWORD);
        }
    },
    verify(value) {
        return hashTeacherPassword(value) === this.storedHash();
    },
    lock() {
        this.unlocked = false;
        this._success = null;
        this._cancel = null;
    },
    require(success, cancel) {
        if (this.unlocked) { if (success) success(); return; }
        this._success = success || null;
        this._cancel = cancel || null;
        const input = document.getElementById('teacher-password-input');
        const modal = document.getElementById('teacher-password-modal');
        const error = document.getElementById('teacher-password-error');
        const hint = document.getElementById('teacher-password-hint');
        if (input) input.value = '';
        if (error) error.textContent = '';
        if (hint) hint.style.display = this.hasCustomPassword() ? 'none' : 'block';
        if (modal) modal.style.display = 'flex';
        setTimeout(() => { if (input) input.focus(); }, 30);
    },
    submit() {
        const input = document.getElementById('teacher-password-input');
        const error = document.getElementById('teacher-password-error');
        if (!this.verify(input ? input.value : '')) {
            if (error) error.textContent = '密码不正确，请重试';
            if (input) { input.value = ''; input.focus(); }
            return;
        }
        const modal = document.getElementById('teacher-password-modal');
        if (modal) modal.style.display = 'none';
        this.unlocked = true;
        const cb = this._success;
        this._success = null;
        this._cancel = null;
        if (cb) cb();
    },
    cancel() {
        const modal = document.getElementById('teacher-password-modal');
        if (modal) modal.style.display = 'none';
        const cb = this._cancel;
        this._success = null;
        this._cancel = null;
        if (cb) cb();
    },
    openChangePassword() {
        this.require(() => {
            const modal = document.getElementById('teacher-password-change-modal');
            ['teacher-current-password', 'teacher-new-password', 'teacher-confirm-password'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            const error = document.getElementById('teacher-password-change-error');
            if (error) error.textContent = '';
            if (modal) modal.style.display = 'flex';
        });
    },
    saveChangedPassword() {
        const current = (document.getElementById('teacher-current-password') || {}).value || '';
        const next = (document.getElementById('teacher-new-password') || {}).value || '';
        const confirm = (document.getElementById('teacher-confirm-password') || {}).value || '';
        const error = document.getElementById('teacher-password-change-error');
        if (!this.verify(current)) { if (error) error.textContent = '当前密码不正确'; return; }
        if (next.length < 4 || next.length > 20) { if (error) error.textContent = '新密码请设置为 4~20 位'; return; }
        if (next !== confirm) { if (error) error.textContent = '两次输入的新密码不一致'; return; }
        try { localStorage.setItem(TEACHER_PASSWORD_KEY, hashTeacherPassword(next)); }
        catch (e) { if (error) error.textContent = '密码保存失败，请检查浏览器存储权限'; return; }
        const modal = document.getElementById('teacher-password-change-modal');
        if (modal) modal.style.display = 'none';
        this.unlocked = true;
        showSaveStatus('教师密码已更新', 'success');
        setTimeout(hideSaveStatus, 1800);
    }
};

// ==================== 用户信息（学生 / 任课教师双通道） ====================
function currentRoleFromForm() {
    const roleEl = document.getElementById('user-role');
    return (roleEl && roleEl.value === 'teacher') ? 'teacher' : 'student';
}
function syncRoleForm(role) {
    const roleEl = document.getElementById('user-role');
    const classEl = document.getElementById('major-class');
    const pwdBtn = document.getElementById('change-teacher-password');
    if (role !== 'teacher' && role !== 'student') role = (roleEl && roleEl.value) || 'student';
    if (roleEl) roleEl.value = role;
    if (pwdBtn) pwdBtn.style.display = role === 'teacher' ? 'inline-flex' : 'none';
    if (!classEl) return;
    if (role === 'teacher') {
        classEl.value = '任课教师';
        classEl.readOnly = true;
    } else {
        classEl.readOnly = false;
        if (classEl.value.trim() === '任课教师') classEl.value = '';
    }
}
function refreshTeacherHomeEntry() {
    const btn = document.getElementById('teacher-home-entry');
    if (!btn) return;
    const ui = appState.userInfo || {};
    const ok = String(ui.majorClass || '').trim() === '任课教师'
        && String(ui.name || '').trim() === '王向辉'
        && String(ui.teacher || '').trim() === '王向辉';
    btn.style.display = ok ? '' : 'none';
}
function showSaveStatus(message, type) {
    const el = document.getElementById('save-status');
    if (el) { el.textContent = message; el.className = 'save-status ' + type; el.style.display = 'block'; }
}
function hideSaveStatus() {
    const el = document.getElementById('save-status');
    if (el) { el.style.display = 'none'; el.textContent = ''; el.className = 'save-status'; }
}
function saveUserInfo() {
    const role = currentRoleFromForm();
    if (role === 'teacher' && !teacherAuthManager.unlocked) {
        teacherAuthManager.require(() => saveUserInfo());
        return;
    }
    syncRoleForm(role);
    const school = (document.getElementById('school').value || '').trim();
    const name = (document.getElementById('name').value || '').trim();
    const teacher = (document.getElementById('teacher').value || '').trim();
    const majorClass = role === 'teacher' ? '任课教师' : (document.getElementById('major-class').value || '').trim();
    if (!school || !majorClass || !name || !teacher) { showSaveStatus('请填写所有用户信息', 'error'); return; }

    const newKey = [school, majorClass, name].join('|');
    const oldKey = currentUserKey();
    const switched = !!(oldKey && oldKey !== newKey);
    if (switched) saveProgress();
    appState.userInfo = { school, majorClass, name, teacher, role, saved: true };
    if (switched) {
        const raw = localStorage.getItem(storageKeyForUser(newKey));
        if (raw) loadProgress();
        else resetAllLearningData();
    }
    saveProgress();
    updateStats();
    renderZhengSanHub();
    refreshTeacherHomeEntry();
    const btn = document.getElementById('quiz-teacher-entry');
    if (btn) btn.style.display = majorClass === '任课教师' ? '' : 'none';
    showSaveStatus(switched ? '已切换到用户：' + name : '信息已保存', 'success');
    setTimeout(hideSaveStatus, 1800);
}
function switchUser() {
    if (!confirm('切换用户会清空本机保存的用户信息，学习记录仍保留。确定切换吗？')) return;
    teacherAuthManager.lock();
    try { localStorage.removeItem('harmony_last_user'); } catch (e) { }
    ['school', 'major-class', 'name', 'teacher'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.readOnly = false; }
    });
    syncRoleForm('student');
    appState.userInfo = { school: '', majorClass: '', name: '', teacher: '', role: 'student', saved: false };
    resetAllLearningData();
    updateStats();
    renderZhengSanHub();
    refreshTeacherHomeEntry();
    const btn = document.getElementById('quiz-teacher-entry');
    if (btn) btn.style.display = 'none';
    showSaveStatus('已切换用户，请填写新用户信息', 'success');
    setTimeout(hideSaveStatus, 2400);
}
function closeHarmonyModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

function initChapterOverrides() {
    chapterOverrides = {};
    try {
        const raw = localStorage.getItem(CHAPTER_CONTENT_KEY);
        if (raw) {
            const obj = JSON.parse(raw);
            if (obj && typeof obj === 'object') chapterOverrides = obj;
        }
    } catch (e) { chapterOverrides = {}; }
    const bundled = window.__CHAPTER_DATA__;
    if (bundled && typeof bundled === 'object') {
        Object.keys(bundled).forEach(k => { if (!chapterOverrides[k]) chapterOverrides[k] = bundled[k]; });
    }
}
function getChapterContent(chapterId) {
    const base = chapterContent[chapterId] || { teaching: [], analysis: '', exercises: [] };
    const content = {
        teaching: (base.teaching || []).slice(),
        analysis: base.analysis || '',
        exercises: (base.exercises || []).slice(),
        analysisItems: base.analysisItems,
        analysisExamples: base.analysisExamples
    };
    const ov = chapterOverrides[String(chapterId)];
    if (ov) {
        if (Array.isArray(ov.teaching)) content.teaching = JSON.parse(JSON.stringify(ov.teaching));
        if (typeof ov.analysis === 'string') content.analysis = ov.analysis;
        if (Array.isArray(ov.analysisItems)) {
            content.analysisItems = JSON.parse(JSON.stringify(ov.analysisItems));
            content.analysisExamples = [];   // 已由老师维护列表，不再回退内置示例
        }
        if (Array.isArray(ov.exercises)) content.exercises = ov.exercises.slice();
    }
    return content;
}
function saveChapterOverride(chapterId, patch) {
    const id = String(chapterId);
    chapterOverrides[id] = Object.assign({}, chapterOverrides[id] || {}, patch);
    try {
        localStorage.setItem(CHAPTER_CONTENT_KEY, JSON.stringify(chapterOverrides));
        return true;
    } catch (e) {
        alert('❌ 保存失败：浏览器本地存储已满（图片或乐谱体积过大）。\n请先「⬇ 导出 chapter-data.js」备份，再减少/压缩图片后重试。');
        return false;
    }
}
function clearChapterOverride(chapterId) {
    delete chapterOverrides[String(chapterId)];
    try { localStorage.setItem(CHAPTER_CONTENT_KEY, JSON.stringify(chapterOverrides)); } catch (e) { }
}
// 导出 chapter-data.js（覆盖项目根目录同名文件并提交后，学生端生效）
function exportChapterData() {
    const data = '// 由 App「教学内容 → 编辑本页 → 导出」生成\nwindow.__CHAPTER_DATA__ = ' + JSON.stringify(chapterOverrides) + ';\n';
    downloadTextFile(data, 'chapter-data.js', 'text/javascript');
}
function downloadTextFile(content, filename, mime) {
    const blob = new Blob([content], { type: (mime || 'text/plain') + ';charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
}
// 图片压缩：谱例多为线条图，优先 PNG；过大再退 JPEG，避免撑爆 localStorage
function readImageCompressed(file, maxSide, quality) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const limit = maxSide || 1400;
                const scale = Math.min(1, limit / Math.max(img.width || 1, img.height || 1));
                const w = Math.max(1, Math.round((img.width || 1) * scale));
                const h = Math.max(1, Math.round((img.height || 1) * scale));
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const c2d = canvas.getContext('2d');
                c2d.fillStyle = '#ffffff';
                c2d.fillRect(0, 0, w, h);
                c2d.drawImage(img, 0, 0, w, h);
                let dataUrl = canvas.toDataURL('image/png');
                if (dataUrl.length > 900000) dataUrl = canvas.toDataURL('image/jpeg', quality || 0.88);
                resolve(dataUrl);
            };
            img.onerror = () => reject(new Error('图片解析失败'));
            img.src = reader.result;
        };
        reader.onerror = () => reject(new Error('图片读取失败'));
        reader.readAsDataURL(file);
    });
}

function loadChapterContent(chapter) {
    const container = document.getElementById('learn-content');
    if (!container) return;

    const content = getChapterContent(chapter.id);
    const exampleData = []; // 存储谱例完整数据，供渲染与播放使用
    const xmlBlocks = [];   // MusicXML 谱例块（老师通过页面编辑器插入）

    // 构建教学内容区块
    const teachingHtml = content.teaching.map(block => {
        if (block.type === 'heading') {
            return `<h3 class="ch-subheading">${block.text}</h3>`;
        }
        if (block.type === 'text') {
            return `<p class="ch-text">${block.content}</p>`;
        }
        if (block.type === 'image') {
            return `<figure class="ch-image">
                    <img src="${block.src}" alt="${block.caption || '教学内容图片'}" loading="lazy">
                    ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}
                </figure>`;
        }
        if (block.type === 'musicxml') {
            const idx = xmlBlocks.length;
            xmlBlocks.push(block);
            return `<div class="ch-example ch-xml-block">
                    <div class="ch-example-title">${block.title || '谱例（MusicXML）'}</div>
                    <div class="ch-score ch-xml-score" data-xml-idx="${idx}"></div>
                </div>`;
        }
        if (block.type === 'example') {
            const idx = exampleData.length;
            exampleData.push(block);
            return `
                <div class="ch-example">
                    <div class="ch-example-title">${block.title}</div>
                    <div class="ch-score" data-example-idx="${idx}"></div>
                    <button class="btn btn-small ch-play-btn" data-example-idx="${idx}">
                        <i class="fas fa-play"></i> 播放
                    </button>
                </div>`;
        }
        if (block.type === 'practice') {
            return `<button class="btn ch-inline-practice" data-chapter-id="${chapter.id}"><i class="fas fa-dumbbell"></i> ${block.label}</button>`;
        }
        if (block.type === 'html') {
            return `<div class="ch-html-block">${block.html}</div>`;
        }
        return '';
    }).join('');

    const analysisItems = getAnalysisItems(content);
    const hasAnalysis = content.analysis || analysisItems.length;
    const analysisHtml = hasAnalysis ? `
        <div class="ch-section">
            <h2 class="ch-section-title"><i class="fas fa-search"></i> 和声分析</h2>
            ${content.analysis ? `<p class="ch-text">${content.analysis}</p>` : ''}
            ${analysisItems.length ? `<ol class="ch-analysis-list">
                ${analysisItems.map((item, i) => `
                    <li>
                        <span>${item.title || ('谱例' + (i + 1))}${(!item.musicxml && !(item.fourPart && item.fourPart.length)) ? '<span class="ce-subhint">（未配谱例）</span>' : ''}</span>
                        <button class="btn btn-small ch-analysis-btn" data-chapter-id="${chapter.id}" data-analysis-idx="${i}"><i class="fas fa-edit"></i> 去练习</button>
                    </li>`).join('')}
            </ol>` : ''}
        </div>` : '';

    const exercisesHtml = content.exercises && content.exercises.length ? `
        <div class="ch-section">
            <h2 class="ch-section-title"><i class="fas fa-pen-to-square"></i> 课后习题</h2>
            <ol class="ch-exercises">
                ${content.exercises.map((ex, i) => `
                    <li>
                        ${ex}
                        <button class="btn btn-small hw-ex-btn" data-exercise-index="${i}" style="margin-top:6px;"><i class="fas fa-edit"></i> 去练习</button>
                    </li>`).join('')}
            </ol>
        </div>` : '';

    container.innerHTML = `
        <div class="chapter-detail">
            <div class="ch-section">
                <h2 class="ch-section-title"><i class="fas fa-book-open"></i> 教学内容
                    ${isTeacherUser() ? '<button class="ch-edit-btn" id="ch-edit-btn" type="button"><i class="fas fa-pen"></i> 编辑本页</button>' : ''}
                </h2>
                <div class="ch-teaching">${teachingHtml}</div>
            </div>
            ${analysisHtml}
            ${exercisesHtml}
            <div class="note"><strong>💡 提示：</strong> 点击谱例旁的"播放"按钮可聆听和弦音响；点击"集中练习"按钮进入针对本内容的键盘练习。</div>
        </div>
    `;

    // 渲染所有谱例（VexFlow 静态渲染）
    document.querySelectorAll('.ch-score[data-example-idx]').forEach(el => {
        const idx = parseInt(el.dataset.exampleIdx);
        const block = exampleData[idx];
        if (!block) return;
        if (block.fourPart) renderFourPartScore(el, block.fourPart, null, block.duration);
        else if (block.measures) renderProgressionScore(el, block.measures, block.duration);
        else renderTriadScore(el, block.notes, block.duration);
    });

    // 渲染老师插入的 MusicXML 谱例块
    document.querySelectorAll('.ch-xml-score').forEach(el => {
        const idx = parseInt(el.dataset.xmlIdx, 10);
        const block = xmlBlocks[idx];
        if (!block) return;
        renderMusicXmlSource(el, block.xml || block.musicxml || '', { maxWidth: 1100 });
    });

    // 任课教师：打开「编辑本页」
    const chEditBtn = container.querySelector('#ch-edit-btn');
    if (chEditBtn) chEditBtn.addEventListener('click', () => openChapterEditor(chapter));

    // 绑定和声分析「去练习」按钮
    document.querySelectorAll('.ch-analysis-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.analysisIdx, 10);
            const item = analysisItems[idx];
            if (item) openAnalysisExercise(chapter, item);
        });
    });

    // 绑定谱例播放按钮（支持进行：依次播放每个和弦）
    document.querySelectorAll('.ch-play-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.exampleIdx);
            const block = exampleData[idx];
            if (!block) return;
            let chords = [];
            if (block.fourPart) {
                chords = block.fourPart.map(m => [...(m.s || []), ...(m.a || []), ...(m.t || []), ...(m.b || [])]);
            } else if (block.measures) {
                chords = block.measures;
            } else {
                chords = [block.notes];
            }
            chords.forEach((chord, i) => {
                setTimeout(() => playChord(chord), i * 1200);
            });
        });
    });

    // 绑定内联练习按钮
    document.querySelectorAll('.ch-inline-practice').forEach(btn => {
        btn.addEventListener('click', () => {
            const chapterId = Number(btn.dataset.chapterId);
            const ch = textbookChapters.find(item => item.id === chapterId);
            if (ch) startChapterPractice(ch);
        });
    });

    // 绑定每道课后习题的「去练习」按钮（打开可写五线谱编辑器并显示题干）
    document.querySelectorAll('.hw-ex-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.exerciseIndex, 10);
            const ex = content.exercises[idx];
            if (ex) hwOpenHomeworkEditor(ex, idx);
        });
    });

    // 教学观看追踪：滚动到内容底部时，标记「看完教学」（占掌握度 10%）
    const endMarker = container.querySelector('.note');
    if (endMarker && window.IntersectionObserver) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                const prog = appState.chapterProgress[chapter.id];
                if (prog && !prog.teachingWatched) {
                    prog.teachingWatched = 100;
                    refreshChapterMastery(chapter.id);
                    saveProgress();
                }
                observer.disconnect();
            }
        }, { threshold: 0.3 });
        observer.observe(endMarker);
    }
}

// ==================== 教学内容在线编辑（弹窗） ====================
function openChapterEditor(chapter) {
    if (!isTeacherUser()) { alert('仅「任课教师」可以编辑教学内容'); return; }
    const content = getChapterContent(chapter.id);
    chapterEditState = {
        chapter: chapter,
        blocks: JSON.parse(JSON.stringify(content.teaching || [])),
        analysisText: content.analysis || '',
        analysisItems: JSON.parse(JSON.stringify(getAnalysisItems(content) || [])),
        exercises: (content.exercises || []).slice(),
        tab: 'teaching',
        xmlTargetKind: 'teaching',
        xmlTargetIdx: -1,
        imageTargetIdx: -1
    };
    const titleEl = document.getElementById('chapter-edit-title');
    if (titleEl) titleEl.textContent = '✏️ 编辑章节 · ' + chapter.title;
    // 先显示弹窗再渲染（谱例预览需要真实宽度）
    const modal = document.getElementById('chapter-edit-modal');
    if (modal) modal.style.display = 'flex';
    updateCeTabBadges();
    switchCeTab('teaching');
}
// 切换三个页签：教学内容 / 和声分析 / 课后习题
function switchCeTab(tab) {
    if (!chapterEditState) return;
    chapterEditState.tab = tab;
    const map = { teaching: 'chapter-edit-blocks', analysis: 'chapter-edit-analysis', exercises: 'chapter-edit-exercises' };
    Object.keys(map).forEach(k => {
        const el = document.getElementById(map[k]);
        if (el) el.style.display = (k === tab) ? '' : 'none';
    });
    const toolbar = document.getElementById('chapter-edit-teaching-toolbar');
    if (toolbar) toolbar.style.display = (tab === 'teaching') ? '' : 'none';
    document.querySelectorAll('#chapter-edit-modal .ce-tab').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.ceTab === tab);
    });
    // 只渲染当前页签的 MusicXML 预览，避免一次画太多谱例
    if (tab === 'teaching') renderChapterEditBlocks();
    else if (tab === 'analysis') renderChapterEditAnalysis();
    else renderChapterEditExercises();
}
function renderChapterEditAll() {
    renderChapterEditBlocks();
    renderChapterEditAnalysis();
    renderChapterEditExercises();
    updateCeTabBadges();
}
function updateCeTabBadges() {
    if (!chapterEditState) return;
    const counts = {
        teaching: chapterEditState.blocks.length,
        analysis: chapterEditState.analysisItems.length,
        exercises: chapterEditState.exercises.length
    };
    document.querySelectorAll('#chapter-edit-modal .ce-tab').forEach(btn => {
        const n = counts[btn.dataset.ceTab];
        const base = btn.textContent.replace(/\s*·\s*\d+$/, '');
        btn.textContent = base + (typeof n === 'number' ? ' · ' + n : '');
    });
}
function closeChapterEditor() {
    const modal = document.getElementById('chapter-edit-modal');
    if (modal) modal.style.display = 'none';
    chapterEditState = null;
}
function ceEscape(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
function ceActions(idx, total) {
    return `<span class="ce-actions">
        <button type="button" data-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" data-act="down" ${idx === total - 1 ? 'disabled' : ''}>↓</button>
        <button type="button" data-act="del">删除</button>
    </span>`;
}
function ceBlockRowHtml(b, i, total) {
    const type = b.type || 'text';
    const label = CE_BLOCK_LABELS[type] || type;
    const head = `<div class="ce-block-head"><span class="ce-type">${label}</span><span class="ce-spacer"></span>${ceActions(i, total)}</div>`;
    let body = '';
    if (type === 'heading') {
        body = `<input class="ce-input" data-field="text" value="${ceEscape(b.text)}" placeholder="小标题文字">`;
    } else if (type === 'text') {
        body = `<textarea class="ce-textarea" rows="3" data-field="content" placeholder="正文内容">${ceEscape(b.content)}</textarea>`;
    } else if (type === 'image') {
        body = `${b.src ? `<img class="ce-thumb" src="${b.src}" alt="图片预览">` : '<div class="ce-readonly">尚未选择图片</div>'}
            <input class="ce-input" data-field="caption" value="${ceEscape(b.caption || '')}" placeholder="图片说明（可选）" style="margin-bottom:6px;">
            <button type="button" class="btn btn-small" data-act="replace-image">${b.src ? '更换图片' : '选择图片'}</button>`;
    } else if (type === 'musicxml') {
        let status = '尚未上传 MusicXML';
        let ok = false;
        if (b.xml) {
            try {
                const p = parseMusicXmlToMeasures(b.xml);
                if (p.measures.length) {
                    status = '调：' + (hwKeyLabelFromIndex(p.keyIndex) || '未识别') + ' · 拍号 ' + p.timeSig + ' · ' + p.measures.length + ' 小节';
                    ok = true;
                } else status = '未解析到小节';
            } catch (e) { status = '解析失败：' + (e.message || e); }
        }
        body = `<input class="ce-input" data-field="title" value="${ceEscape(b.title || '')}" placeholder="谱例标题（可选）" style="margin-bottom:6px;">
            <div class="ce-xml-status${ok ? '' : ' error'}">${ceEscape(status)}</div>
            <div class="ce-xml-preview"></div>
            <button type="button" class="btn btn-small" data-act="replace-xml">${b.xml ? '更换 MusicXML' : '上传 MusicXML'}</button>`;
    } else {
        const desc = type === 'example' ? (b.title || '谱例')
            : type === 'practice' ? (b.label || '集中练习入口')
            : 'HTML 图形块（如需修改请改代码）';
        body = `<div class="ce-readonly">${ceEscape(desc)}</div>`;
    }
    return `<div class="ce-block" data-kind="teaching" data-type="${type}" data-idx="${i}">${head}${body}</div>`;
}

function renderChapterEditBlocks() {
    const wrap = document.getElementById('chapter-edit-blocks');
    if (!wrap || !chapterEditState) return;
    const blocks = chapterEditState.blocks;
    if (!blocks.length) {
        wrap.innerHTML = '<div class="ce-readonly">本章暂无教学内容块，可用上方按钮添加。</div>';
        return;
    }
    wrap.innerHTML = blocks.map((b, i) => ceBlockRowHtml(b, i, blocks.length)).join('');
    // MusicXML 预览（放在可见的弹窗内才测量得到宽度）
    wrap.querySelectorAll('.ce-block[data-type="musicxml"]').forEach(row => {
        const idx = parseInt(row.dataset.idx, 10);
        const b = blocks[idx];
        const holder = row.querySelector('.ce-xml-preview');
        if (!b || !holder || !b.xml) return;
        try { renderParsedMusicXml(holder, parseMusicXmlToMeasures(b.xml), { maxWidth: 660, systemH: 180 }); }
        catch (e) { holder.innerHTML = '<p class="quiz-xml-error">预览失败：' + ceEscape(e.message || e) + '</p>'; }
    });
}
// 和声分析：导语 + 逐道分析题（标题 + MusicXML 谱例）
function ceAnalysisRowHtml(it, i, total) {
    let status = '未上传谱例（学生点「去练习」会提示缺谱例）';
    let ok = false;
    let hasPreview = false;
    if (it.musicxml) {
        const src = String(it.musicxml).trim();
        if (src.charAt(0) === '<') {
            try {
                const p = parseMusicXmlToMeasures(src);
                if (p.measures.length) {
                    status = '调：' + (hwKeyLabelFromIndex(p.keyIndex) || '未识别') + ' · 拍号 ' + p.timeSig + ' · ' + p.measures.length + ' 小节';
                    ok = true;
                    hasPreview = true;
                } else status = '未解析到小节';
            } catch (e) { status = '解析失败：' + (e.message || e); }
        } else {
            status = '谱例文件：' + src;
            ok = true;
            hasPreview = true;
        }
    } else if (it.fourPart && it.fourPart.length) {
        status = '内置四部和声谱例（可上传 MusicXML 替换）';
        ok = true;
    }
    return `<div class="ce-block" data-kind="analysis" data-idx="${i}">
        <div class="ce-block-head"><span class="ce-type">分析题 ${i + 1}</span><span class="ce-spacer"></span>${ceActions(i, total)}</div>
        <input class="ce-input" data-field="title" value="${ceEscape(it.title || '')}" placeholder="题目标题，如：吴式锴《和声分析351例》谱例1" style="margin-bottom:6px;">
        <div class="ce-xml-status${ok ? '' : ' error'}">${ceEscape(status)}</div>
        <div class="ce-xml-preview"${hasPreview ? '' : ' style="display:none"'}></div>
        <button type="button" class="btn btn-small" data-act="replace-xml">${it.musicxml ? '更换 MusicXML' : '上传 MusicXML'}</button>
    </div>`;
}
function renderChapterEditAnalysis() {
    const wrap = document.getElementById('chapter-edit-analysis');
    if (!wrap || !chapterEditState) return;
    const items = chapterEditState.analysisItems;
    wrap.innerHTML = `
        <div class="ce-block" data-kind="analysis-intro">
            <div class="ce-block-head"><span class="ce-type">分析导语</span></div>
            <textarea class="ce-textarea" rows="3" data-field="analysisText" placeholder="本章和声分析的说明文字（可留空）">${ceEscape(chapterEditState.analysisText)}</textarea>
        </div>
        <div class="chapter-edit-toolbar"><button type="button" class="btn btn-small" data-ce-add="analysis">＋ 添加分析题</button></div>
        ${items.map((it, i) => ceAnalysisRowHtml(it, i, items.length)).join('') || '<div class="ce-readonly">暂无分析题，点上方「＋ 添加分析题」。</div>'}`;
    wrap.querySelectorAll('.ce-block[data-kind="analysis"]').forEach(row => {
        const idx = parseInt(row.dataset.idx, 10);
        const it = items[idx];
        const holder = row.querySelector('.ce-xml-preview');
        if (!it || !holder || !it.musicxml) return;
        const src = String(it.musicxml).trim();
        if (src.charAt(0) === '<') {
            try { renderParsedMusicXml(holder, parseMusicXmlToMeasures(src), { maxWidth: 660, systemH: 180 }); }
            catch (e) { holder.innerHTML = '<p class="quiz-xml-error">预览失败：' + ceEscape(e.message || e) + '</p>'; }
        } else {
            renderMusicXmlSource(holder, src, { maxWidth: 660, systemH: 180 });
        }
    });
}
// 课后习题：逐条文本，学生端每条后面有「去练习」按钮
function renderChapterEditExercises() {
    const wrap = document.getElementById('chapter-edit-exercises');
    if (!wrap || !chapterEditState) return;
    const list = chapterEditState.exercises;
    wrap.innerHTML = `
        <div class="chapter-edit-toolbar"><button type="button" class="btn btn-small" data-ce-add="exercise">＋ 添加课后习题</button></div>
        ${list.map((ex, i) => `<div class="ce-block" data-kind="exercise" data-idx="${i}">
            <div class="ce-block-head"><span class="ce-type">习题 ${i + 1}</span><span class="ce-spacer"></span>${ceActions(i, list.length)}</div>
            <textarea class="ce-textarea" rows="2" data-field="text" placeholder="如：书面习题：在不同的大调与和声小调上连接 T—D……">${ceEscape(ex)}</textarea>
            <div class="ce-subhint">提示：可引用书上原题；学生端会显示「去练习」按钮，直接打开五线谱作答。</div>
        </div>`).join('') || '<div class="ce-readonly">暂无课后习题，点上方「＋ 添加课后习题」。</div>'}`;
}
function saveChapterEdit() {
    if (!chapterEditState) return;
    const chapter = chapterEditState.chapter;
    const clean = chapterEditState.blocks.filter(b => {
        if (!b || typeof b !== 'object') return false;
        if (b.type === 'text') return String(b.content || '').trim() !== '';
        if (b.type === 'heading') return String(b.text || '').trim() !== '';
        if (b.type === 'image') return !!b.src;
        if (b.type === 'musicxml') return !!b.xml;
        return true;
    });
    // 和声分析：保留有谱例（MusicXML / 路径 / 内置四部和声）的条目
    const cleanItems = chapterEditState.analysisItems.map(it => {
        const item = { title: String(it.title || '').trim(), musicxml: it.musicxml || '' };
        if (!item.musicxml && it.fourPart) {
            item.fourPart = it.fourPart;
            if (it.chords) item.chords = it.chords;
        }
        return item;
    }).filter(it => it.musicxml || (it.fourPart && it.fourPart.length));
    // 课后习题：去掉空行
    const cleanExercises = chapterEditState.exercises.map(s => String(s || '').trim()).filter(Boolean);
    const payload = {
        teaching: clean,
        analysis: String(chapterEditState.analysisText || ''),
        analysisItems: cleanItems,
        exercises: cleanExercises
    };
    if (!saveChapterOverride(chapter.id, payload)) return;
    closeChapterEditor();
    loadChapterContent(chapter);
    const container = document.getElementById('learn-content');
    if (container) {
        const tip = document.createElement('div');
        tip.className = 'ch-save-tip';
        tip.textContent = '✅ 已保存，本机立即生效。点「⬇ 导出 chapter-data.js」并覆盖项目同名文件提交后，学生端才会同步。';
        container.insertBefore(tip, container.firstChild);
        setTimeout(() => { if (tip.parentNode) tip.parentNode.removeChild(tip); }, 9000);
    }
}

// 编辑弹窗的事件绑定（只绑定一次）
// 新增一个教学内容块
function addTeachingBlock(type) {
    if (!chapterEditState) return;
    let block;
    if (type === 'heading') block = { type: 'heading', text: '' };
    else if (type === 'text') block = { type: 'text', content: '' };
    else if (type === 'image') block = { type: 'image', src: '', caption: '' };
    else block = { type: 'musicxml', xml: '', title: '' };
    chapterEditState.blocks.push(block);
    renderChapterEditBlocks();
    updateCeTabBadges();
    const wrapEl = document.getElementById('chapter-edit-blocks');
    if (wrapEl) wrapEl.scrollTop = wrapEl.scrollHeight;
    const idx = chapterEditState.blocks.length - 1;
    if (type === 'image') {
        chapterEditState.imageTargetIdx = idx;
        const inp = document.getElementById('chapter-edit-img-input');
        if (inp) inp.click();
    } else if (type === 'musicxml') {
        chapterEditState.xmlTargetKind = 'teaching';
        chapterEditState.xmlTargetIdx = idx;
        const inp = document.getElementById('chapter-edit-xml-input');
        if (inp) inp.click();
    }
}
// 新增一道分析题 / 一条课后习题
function addCeItem(which) {
    if (!chapterEditState) return;
    if (which === 'analysis') {
        chapterEditState.analysisItems.push({ title: '', musicxml: '' });
        renderChapterEditAnalysis();
        const idx = chapterEditState.analysisItems.length - 1;
        chapterEditState.xmlTargetKind = 'analysis';
        chapterEditState.xmlTargetIdx = idx;
        const inp = document.getElementById('chapter-edit-xml-input');
        if (inp) inp.click();
    } else {
        chapterEditState.exercises.push('');
        renderChapterEditExercises();
        const wrapEl = document.getElementById('chapter-edit-exercises');
        if (wrapEl) wrapEl.scrollTop = wrapEl.scrollHeight;
    }
    updateCeTabBadges();
}
function rerenderCeSection(kind) {
    if (kind === 'analysis') renderChapterEditAnalysis();
    else if (kind === 'exercise') renderChapterEditExercises();
    else renderChapterEditBlocks();
    updateCeTabBadges();
}

// 编辑弹窗的事件绑定（只绑定一次）
function setupChapterEditEvents() {
    const modal = document.getElementById('chapter-edit-modal');
    if (!modal) return;
    // 页签切换
    modal.querySelectorAll('.ce-tab').forEach(btn => {
        btn.addEventListener('click', () => switchCeTab(btn.dataset.ceTab));
    });
    // 输入 → 直接写回状态（保存时不用再读 DOM）
    modal.addEventListener('input', e => {
        if (!chapterEditState) return;
        const field = e.target.dataset ? e.target.dataset.field : null;
        if (!field) return;
        const row = e.target.closest('.ce-block');
        if (!row) return;
        const kind = row.dataset.kind;
        const idx = parseInt(row.dataset.idx, 10);
        if (kind === 'analysis-intro') { chapterEditState.analysisText = e.target.value; return; }
        if (kind === 'teaching') { const b = chapterEditState.blocks[idx]; if (b) b[field] = e.target.value; return; }
        if (kind === 'analysis') { const it = chapterEditState.analysisItems[idx]; if (it && field === 'title') it.title = e.target.value; return; }
        if (kind === 'exercise') { if (chapterEditState.exercises[idx] !== undefined) chapterEditState.exercises[idx] = e.target.value; }
    });
    // 点击：新增 / 排序 / 删除 / 换图 / 换谱
    modal.addEventListener('click', e => {
        if (!chapterEditState) return;
        const addBtn = e.target.closest('[data-add], [data-ce-add]');
        if (addBtn) {
            if (addBtn.dataset.ceAdd) addCeItem(addBtn.dataset.ceAdd);
            else addTeachingBlock(addBtn.dataset.add);
            return;
        }
        const btn = e.target.closest('button[data-act]');
        if (!btn) return;
        const row = btn.closest('.ce-block');
        if (!row) return;
        const kind = row.dataset.kind || 'teaching';
        const idx = parseInt(row.dataset.idx, 10);
        const list = kind === 'analysis' ? chapterEditState.analysisItems
            : (kind === 'exercise' ? chapterEditState.exercises : chapterEditState.blocks);
        if (!list || idx < 0 || idx >= list.length) return;
        const act = btn.dataset.act;
        if (act === 'up' && idx > 0) {
            [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
            rerenderCeSection(kind);
        } else if (act === 'down' && idx < list.length - 1) {
            [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
            rerenderCeSection(kind);
        } else if (act === 'del') {
            if (!confirm('确定删除这一项？')) return;
            list.splice(idx, 1);
            rerenderCeSection(kind);
        } else if (act === 'replace-image') {
            chapterEditState.imageTargetIdx = idx;
            const inp = document.getElementById('chapter-edit-img-input');
            if (inp) inp.click();
        } else if (act === 'replace-xml') {
            chapterEditState.xmlTargetKind = (kind === 'analysis') ? 'analysis' : 'teaching';
            chapterEditState.xmlTargetIdx = idx;
            const inp = document.getElementById('chapter-edit-xml-input');
            if (inp) inp.click();
        }
    });

    // 图片文件
    const imgInput = document.getElementById('chapter-edit-img-input');
    if (imgInput) imgInput.addEventListener('change', async e => {
        const file = e.target.files && e.target.files[0];
        imgInput.value = '';
        if (!file || !chapterEditState) return;
        const idx = chapterEditState.imageTargetIdx;
        if (typeof idx !== 'number' || !chapterEditState.blocks[idx]) return;
        try {
            const dataUrl = await readImageCompressed(file, 1400);
            chapterEditState.blocks[idx].src = dataUrl;
            renderChapterEditBlocks();
        } catch (err) { alert('图片处理失败：' + (err.message || err)); }
    });

    // MusicXML 文件（.xml / .musicxml / .mxl）—— 可能来自教学内容块，也可能来自分析题
    const xmlInput = document.getElementById('chapter-edit-xml-input');
    if (xmlInput) xmlInput.addEventListener('change', async e => {
        const file = e.target.files && e.target.files[0];
        xmlInput.value = '';
        if (!file || !chapterEditState) return;
        const kind = chapterEditState.xmlTargetKind || 'teaching';
        const list = (kind === 'analysis') ? chapterEditState.analysisItems : chapterEditState.blocks;
        const idx = chapterEditState.xmlTargetIdx;
        const item = (typeof idx === 'number' && idx >= 0) ? list[idx] : null;
        if (!item) return;
        try {
            const xml = await readMusicXmlFile(file);
            const parsed = parseMusicXmlToMeasures(xml);
            if (!parsed.measures.length) throw new Error('没有解析到小节，请确认是 MusicXML 文件');
            // 教学内容块用 .xml 字段；分析题用 .musicxml 字段（与 openAnalysisExercise 一致）
            if (kind === 'analysis') item.musicxml = xml; else item.xml = xml;
            if (!item.title) item.title = file.name.replace(/\.[^.]*$/, '');
            rerenderCeSection(kind);
        } catch (err) { alert('MusicXML 读取失败：' + (err.message || err)); }
    });

    // 底部按钮
    const saveBtn = document.getElementById('chapter-edit-save');
    if (saveBtn) saveBtn.addEventListener('click', saveChapterEdit);
    const cancelBtn = document.getElementById('chapter-edit-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', closeChapterEditor);
    const exportBtn = document.getElementById('chapter-edit-export');
    if (exportBtn) exportBtn.addEventListener('click', exportChapterData);
    const resetBtn = document.getElementById('chapter-edit-reset');
    if (resetBtn) resetBtn.addEventListener('click', () => {
        if (!chapterEditState) return;
        if (!confirm('确定恢复课本内置内容？本机对该章的自定义修改会被清除（已导出的 chapter-data.js 不受影响）。')) return;
        const chapter = chapterEditState.chapter;
        clearChapterOverride(chapter.id);
        closeChapterEditor();
        loadChapterContent(chapter);
    });
}

// 针对章节内容的集中练习（使用现有键盘答题系统）
function startChapterPractice(chapter) {
    if (!appState.userInfo.saved) { alert('请先保存学生信息'); return; }
    appState.currentChapter = chapter;
    // 第 1 章（大小三和弦）使用「听辨 + 构建」两种题型
    if (chapter.id === 1) { showTriadTypeSelector(); return; }
    // 第 2 章（四部和声）使用「判断排列法 + 构建上方三声部 + 四部和声排列」三种题型
    if (chapter.id === 2) { showFourPartTypeSelector(); return; }
    // 默认使用 1 级调范围（C大调/a小调）进行集中练习
    appState.currentLevel = 1;
    const questions = Array(20).fill().map(() => generateQuestionForLevel(appState.currentLevel));
    appState.levelSession = { level: appState.currentLevel, questions, currentIndex: 0, correct: 0, wrong: 0, score: 0, currentQuestion: questions[0], selectedNotes: [] };
    appState.triadSession = null;
    appState.fourPartSession = null;
    appState.currentMode = 'practice';
    document.getElementById('learn-content').style.display = 'none';
    document.getElementById('homework-content').style.display = 'none';
    document.getElementById('practice-content').style.display = 'block';
    updateBackBtnLabel();
    setStatsPanelVisible(true);
    loadPracticeQuestion();
}

// ==================== 三和弦练习（听辨 + 构建） ====================
const TRIAD_QUALITIES = [
    { id: 'major', label: '大三和弦', semis: [0, 4, 7] },
    { id: 'minor', label: '小三和弦', semis: [0, 3, 7] },
    { id: 'dim', label: '减三和弦', semis: [0, 3, 6] },
    { id: 'aug', label: '增三和弦', semis: [0, 4, 8] }
];
function triadQualityLabel(id) { const q = TRIAD_QUALITIES.find(t => t.id === id); return q ? q.label : id; }
function triadNoteAtOffset(rootNote, semis) {
    const idx = allNotes.findIndex(n => n.note === rootNote);
    return idx >= 0 ? allNotes[idx + semis]?.note : null;
}
function triadBuildNotes(rootNote, qualityId) {
    const q = TRIAD_QUALITIES.find(t => t.id === qualityId);
    return q.semis.map(s => triadNoteAtOffset(rootNote, s)).filter(Boolean);
}
function triadRandomRoot() {
    const low = allNotes.findIndex(n => n.note === 'C3');
    const high = allNotes.findIndex(n => n.note === 'B4');
    return allNotes[low + Math.floor(Math.random() * (high - low + 1))].note;
}
// 构建题型的根音范围（C4–B4，适配高音谱表，避免过低音加线过多）
function triadRandomBuildRoot() {
    const low = allNotes.findIndex(n => n.note === 'C4');
    const high = allNotes.findIndex(n => n.note === 'B4');
    return allNotes[low + Math.floor(Math.random() * (high - low + 1))].note;
}
// 四部和声排列题型的根音范围（F3–B3）：使密集排列的五音旋律位置（最高声部）落在小字一组 C4–B4
function fourPartRandomRoot() {
    const low = allNotes.findIndex(n => n.note === 'F3');
    const high = allNotes.findIndex(n => n.note === 'B3');
    return allNotes[low + Math.floor(Math.random() * (high - low + 1))].note;
}
function triadPitchClass(note) {
    const m = /^([A-G])([#b]*)(-?\d+)$/.exec(note);
    if (!m) return null;
    const semis = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    let alt = 0;
    (m[2] || '').split('').forEach(c => alt += (c === '#' ? 1 : -1));
    return ((semis[m[1]] + alt) % 12 + 12) % 12;
}
// 根据根音与音程，按和弦性质正确拼写三音/五音（等音处理）
// rootNote: 'G#4'；semis: 音程半音数；letterOffset: 字母偏移（三音=2，五音=4）
function spellChordTone(rootNote, semis, letterOffset) {
    const rm = /^([A-G])([#b]*)(-?\d+)$/.exec(rootNote);
    if (!rm) return null;
    const SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    const LETTERS = 'CDEFGAB';
    let rootAcc = 0;
    (rm[2] || '').split('').forEach(c => rootAcc += (c === '#' ? 1 : -1));
    const rootMidi = (parseInt(rm[3], 10) + 1) * 12 + SEMIS[rm[1]] + rootAcc;
    const targetMidi = rootMidi + semis;
    const targetLetter = LETTERS[(LETTERS.indexOf(rm[1]) + letterOffset) % 7];
    const targetPc = ((targetMidi % 12) + 12) % 12;
    let acc = targetPc - SEMIS[targetLetter];
    if (acc > 6) acc -= 12;
    if (acc < -6) acc += 12;
    const octave = Math.round((targetMidi - SEMIS[targetLetter] - acc) / 12) - 1;
    const accStr = acc > 0 ? '#'.repeat(acc) : (acc < 0 ? 'b'.repeat(-acc) : '');
    return targetLetter + accStr + octave;
}
// 等音拼写归一化：保留原音的实际音高，只把音名替换为目标音名（等音处理）
// 例：note='F4', target='F5' → 'F4'；note='B#4', target='C5' → 'C5'（音高不变，仅改等音拼写）
function respellKeepOctave(note, target) {
    const nm = /^([A-G])([#b]*)(-?\d+)$/.exec(note);
    const tm = /^([A-G])([#b]*)(-?\d+)$/.exec(target);
    if (!nm || !tm) return note;
    const SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    let noteAcc = 0;
    (nm[2] || '').split('').forEach(c => noteAcc += (c === '#' ? 1 : -1));
    let targetAcc = 0;
    (tm[2] || '').split('').forEach(c => targetAcc += (c === '#' ? 1 : -1));
    const noteMidi = (parseInt(nm[3], 10) + 1) * 12 + SEMIS[nm[1]] + noteAcc;
    const targetOctave = Math.round((noteMidi - SEMIS[tm[1]] - targetAcc) / 12) - 1;
    return tm[1] + tm[2] + targetOctave;
}
// 将钢琴点击的音（等音）映射到题目和弦的正确拼写（保留点击的八度）
function spellBuildNote(note, q) {
    const pc = triadPitchClass(note);
    if (pc == null) return note;
    const list = q.chordNotes || q.answerNotes;
    if (!list) return note;
    const target = list.find(cn => triadPitchClass(cn) === pc);
    return target ? respellKeepOctave(note, target) : note;
}
function generateTriadListenQuestion() {
    const q = TRIAD_QUALITIES[Math.floor(Math.random() * TRIAD_QUALITIES.length)];
    const notes = triadBuildNotes(triadRandomRoot(), q.id);
    return { type: 'listen', quality: q.id, qualityLabel: q.label, notes, answer: q.id };
}
function generateTriadBuildQuestion() {
    const q = TRIAD_QUALITIES[Math.floor(Math.random() * TRIAD_QUALITIES.length)];
    const root = triadRandomBuildRoot();
    // 按和弦性质正确拼写三音、五音（等音处理），如 G#大三和弦 → G#4-B#4-D#5
    const third = spellChordTone(root, q.semis[1], 2);
    const fifth = spellChordTone(root, q.semis[2], 4);
    const notes = [root, third, fifth];
    const giveRoot = Math.random() < 0.5;
    return {
        type: 'build', quality: q.id, qualityLabel: q.label,
        givenNote: giveRoot ? notes[0] : notes[2],
        givenWhich: giveRoot ? '根音' : '五音',
        chordNotes: notes
    };
}
function setPracticeTip(html) {
    const tip = document.querySelector('#practice-content .practice-tip');
    if (tip) tip.innerHTML = html;
}
// 显示/隐藏练习记分板（题型选择页隐藏，具体练习页显示）
function setStatsPanelVisible(visible) {
    const el = document.querySelector('#practice-content .stats-panel-mini');
    if (el) el.style.display = visible ? 'flex' : 'none';
}
function renderTypeButtons(buttons) {
    const wrap = document.getElementById('practice-type-btns');
    if (!wrap) return;
    wrap.innerHTML = buttons.map(b => `
        <button class="btn ${b.cls} triad-type-btn" data-type="${b.type}">${b.label}</button>
        <div class="triad-score-line" id="triad-scores-${b.type}">暂无成绩</div>
    `).join('');
}
function showTriadTypeSelector() {
    appState.currentMode = 'triad-select';
    appState.triadSession = null;
    appState.fourPartSession = null;
    setPracticeTip('<i class="fas fa-lightbulb"></i> 请选择练习题型（听辨 / 构建三和弦）');
    document.getElementById('learn-content').style.display = 'none';
    document.getElementById('homework-content').style.display = 'none';
    document.getElementById('practice-content').style.display = 'block';
    document.getElementById('triad-type-selector').style.display = 'block';
    document.getElementById('practice-question').style.display = 'none';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'none';
    document.getElementById('fourpart-voice').style.display = 'none';
    document.getElementById('fourpart-staff').style.display = 'none';
    document.getElementById('play-controls').style.display = 'none';
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    renderTypeButtons([
        { type: 'listen', cls: 'primary', label: '🎧 听辨三和弦' },
        { type: 'build', cls: 'success', label: '🎹 构建三和弦' }
    ]);
    renderTriadScores();
    updateBackBtnLabel();
    setStatsPanelVisible(false);
}
function startTriadPractice(type) {
    if (type === 'listen') { startTriadListenPractice(); return; }
    appState.currentMode = 'triad-build';
    const questions = Array(10).fill().map(() => generateTriadBuildQuestion());
    appState.triadSession = { type: 'build', questions, currentIndex: 0, currentQuestion: questions[0], correct: 0, wrong: 0, score: 0, selectedOption: null, selectedNotes: [] };
    document.getElementById('triad-type-selector').style.display = 'none';
    document.getElementById('practice-question').style.display = 'block';
    document.getElementById('fourpart-voice').style.display = 'none';
    document.getElementById('fourpart-staff').style.display = 'none';
    document.getElementById('play-controls').style.display = 'flex';
    document.getElementById('submit-practice-btn').style.display = 'block';
    document.getElementById('next-practice-btn').style.display = 'none';
    updateBackBtnLabel();
    setStatsPanelVisible(true);
    loadTriadQuestion();
}
function startTriadListenPractice() {
    appState.currentMode = 'triad-listen';
    appState.triadSession = { type: 'listen', currentChord: null, selectedOption: null, correct: 0, wrong: 0, score: 0, totalQuestions: 0 };
    document.getElementById('triad-type-selector').style.display = 'none';
    document.getElementById('practice-question').style.display = 'block';
    document.getElementById('practice-question').innerHTML = '<div>🎧 听辨：请点击「随机播放」，然后选择三和弦性质</div>';
    document.getElementById('triad-options').innerHTML = '<button class="triad-option-btn" data-quality="major">大三和弦</button><button class="triad-option-btn" data-quality="minor">小三和弦</button><button class="triad-option-btn" data-quality="dim">减三和弦</button><button class="triad-option-btn" data-quality="aug">增三和弦</button>';
    document.getElementById('triad-options').style.display = 'flex';
    document.getElementById('triad-build-staff').style.display = 'none';
    document.getElementById('fourpart-voice').style.display = 'none';
    document.getElementById('fourpart-staff').style.display = 'none';
    document.getElementById('play-controls').style.display = 'flex';
    setPracticeTip('<i class="fas fa-headphones"></i> 点击「随机播放」听和弦，选择性质后提交');
    document.getElementById('play-question-btn').style.display = 'inline-block';
    document.getElementById('triad-random-btn').style.display = 'inline-block';
    document.getElementById('triad-random-btn').textContent = '🎲 随机播放';
    document.getElementById('triad-melodic-btn').style.display = 'inline-block';
    document.getElementById('show-answer-btn').style.display = 'inline-block';
    document.getElementById('submit-practice-btn').style.display = 'block';
    document.getElementById('next-practice-btn').style.display = 'none';
    document.getElementById('reset-practice-btn').style.display = 'none';
    document.querySelectorAll('.triad-option-btn').forEach(b => b.classList.remove('active'));
    updateTriadListenStats();
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    updateBackBtnLabel();
    setStatsPanelVisible(true);
}
function updateTriadListenStats() {
    const s = appState.triadSession;
    if (!s || s.type !== 'listen') return;
    document.getElementById('practice-correct').textContent = s.correct;
    document.getElementById('practice-wrong').textContent = s.wrong;
    document.getElementById('practice-score').textContent = s.score;
    document.getElementById('practice-progress').textContent = s.totalQuestions + '/10';
}
function loadTriadQuestion() {
    const s = appState.triadSession;
    if (!s || s.type !== 'build' || !s.questions) return;
    if (s.currentIndex >= s.questions.length) return completeTriadPractice();
    s.currentQuestion = s.questions[s.currentIndex];
    const q = s.currentQuestion;
    s.selectedNotes = [];
    document.getElementById('practice-correct').textContent = s.correct;
    document.getElementById('practice-wrong').textContent = s.wrong;
    document.getElementById('practice-score').textContent = s.score;
    document.getElementById('practice-progress').textContent = (s.currentIndex + 1) + '/10';
    document.getElementById('submit-practice-btn').style.display = 'block';
    document.getElementById('next-practice-btn').style.display = 'none';
    document.getElementById('reset-practice-btn').style.display = 'inline-block';
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    document.getElementById('triad-random-btn').style.display = 'none';
    document.getElementById('triad-melodic-btn').style.display = 'none';
    document.getElementById('show-answer-btn').style.display = 'none';
    setPracticeTip('<i class="fas fa-lightbulb"></i> 请点击钢琴琴键补全另外两个音');
    document.getElementById('practice-question').innerHTML = '<div>🎹 构建' + q.qualityLabel + '：已给出' + q.givenWhich + ' <b>' + q.givenNote + '</b>，请点击钢琴再选 2 个音完成和弦</div>';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'block';
    document.getElementById('play-question-btn').style.display = 'none';
    renderTriadBuildStaff();
}
function selectTriadOption(qualityId) {
    if (!appState.triadSession) return;
    appState.triadSession.selectedOption = qualityId;
    document.querySelectorAll('.triad-option-btn').forEach(b => b.classList.toggle('active', b.dataset.quality === qualityId));
}
// 重新作答：保留当前题目，仅清空已选答案，让用户重新输入
function resetTriadAnswer() {
    const s = appState.triadSession;
    if (!s) return;
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    if (s.type === 'listen') {
        s.selectedOption = null;
        document.querySelectorAll('.triad-option-btn').forEach(b => b.classList.remove('active'));
    } else {
        s.selectedNotes = [];
        renderTriadBuildStaff();
    }
}
function triadListenRandomPlay() {
    const s = appState.triadSession;
    if (!s || s.type !== 'listen') return;
    s.currentChord = generateTriadListenQuestion();
    s.selectedOption = null;
    document.querySelectorAll('.triad-option-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    setPracticeTip('<i class="fas fa-headphones"></i> 请听辨音响，选择三和弦性质');
    playChord(s.currentChord.notes);
}
function triadListenRepeatPlay() {
    const s = appState.triadSession;
    if (!s || !s.currentChord) { document.getElementById('practice-feedback').innerHTML = '请先点击「随机播放」出题'; return; }
    playChord(s.currentChord.notes);
}
function triadListenMelodicPlay() {
    const s = appState.triadSession;
    if (!s || !s.currentChord) { document.getElementById('practice-feedback').innerHTML = '请先点击「随机播放」出题'; return; }
    s.currentChord.notes.forEach((n, i) => setTimeout(() => playSingleNote(n), i * 500));
}
function triadListenShowAnswer() {
    const s = appState.triadSession;
    if (!s || !s.currentChord) { document.getElementById('practice-feedback').innerHTML = '请先点击「随机播放」出题'; return; }
    document.querySelectorAll('.triad-option-btn').forEach(b => b.classList.remove('active'));
    const correctBtn = document.querySelector('.triad-option-btn[data-quality="' + s.currentChord.answer + '"]');
    if (correctBtn) correctBtn.classList.add('active');
    playChord(s.currentChord.notes);
    document.getElementById('practice-feedback').innerHTML = '正确答案是：' + s.currentChord.qualityLabel;
    document.getElementById('practice-feedback').className = 'feedback-message';
}
function renderTriadBuildStaff() {
    const container = document.getElementById('triad-build-staff');
    const s = appState.triadSession;
    if (!container || !s || !s.currentQuestion || s.currentQuestion.type !== 'build') return;
    const q = s.currentQuestion;
    const all = [q.givenNote, ...s.selectedNotes].filter(Boolean);
    if (!vexFlowReady()) return;
    const VF = Vex.Flow;
    // 记录练习内容滚动位置，渲染后恢复，避免 SVG 重建导致页面“跳动”
    const pc = document.getElementById('practice-content');
    const savedScrollTop = pc ? pc.scrollTop : 0;
    container.innerHTML = '';
    // 宽屏上限 1000px，避免单和弦谱表被拉得过长
    const w = Math.min(Math.max(container.clientWidth - 12, 200), 1000);
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(w, 200);
    const ctx = renderer.getContext();
    // 将五线谱于画布垂直居中（谱表高 40px，画布 200px → 谱表顶部 y=80），上下留白充足
    const stave = new VF.Stave(10, 40, w - 24);
    stave.addClef('treble').setContext(ctx).draw();
    if (all.length) {
        const keys = all.map(toVexKey).filter(Boolean);
        const note = new VF.StaveNote({ keys, duration: 'w' });
        addVexAccidentals(note, keys);
        const voice = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
        voice.addTickables([note]);
        const justify = stave.getNoteEndX() - stave.getNoteStartX() - 10;
        new VF.Formatter().joinVoices([voice]).format([voice], justify);
        voice.draw(ctx, stave);
    }
    if (pc) pc.scrollTop = savedScrollTop;
}
function checkTriadBuild(q, selected) {
    const pcs = [q.givenNote, ...selected].map(triadPitchClass);
    const expected = q.chordNotes.map(triadPitchClass);
    const u1 = [...new Set(pcs)].sort((a, b) => a - b);
    const u2 = [...new Set(expected)].sort((a, b) => a - b);
    return u1.length === 3 && u2.length === u1.length && u1.every((v, i) => v === u2[i]);
}
function submitTriadAnswer() {
    const s = appState.triadSession;
    if (!s) return;
    if (s.type === 'listen') submitTriadListenAnswer();
    else submitTriadBuildAnswer();
}
function submitTriadListenAnswer() {
    const s = appState.triadSession;
    if (!s.currentChord) { document.getElementById('practice-feedback').innerHTML = '请先点击「随机播放」出题'; return; }
    if (!s.selectedOption) { document.getElementById('practice-feedback').innerHTML = '请先选择一个和弦性质'; return; }
    const correct = s.selectedOption === s.currentChord.answer;
    if (correct) { s.correct++; s.score += 10; }
    else { s.wrong++; }
    s.totalQuestions++;
    updateTriadListenStats();
    document.getElementById('practice-feedback').innerHTML = correct ? '✅ 正确！+10分' : ('❌ 错误！正确答案是 ' + s.currentChord.qualityLabel);
    document.getElementById('practice-feedback').className = 'feedback-message ' + (correct ? 'correct' : 'wrong');
    if (s.totalQuestions >= 10) {
        setTimeout(() => completeTriadPractice(), 1200);
    } else {
        setPracticeTip('<i class="fas fa-headphones"></i> 请点击「随机播放」继续下一题');
    }
}
function submitTriadBuildAnswer() {
    const s = appState.triadSession;
    const q = s.currentQuestion;
    if (!q) return;
    let correct = false, feedback = '';
    if (s.selectedNotes.length < 2) { document.getElementById('practice-feedback').innerHTML = '请点击钢琴选择 2 个音'; return; }
    correct = checkTriadBuild(q, s.selectedNotes);
    feedback = correct ? '✅ 正确！' : ('❌ 错误！正确答案是 ' + q.chordNotes.join('、'));
    if (correct) { s.correct++; s.score += 10; }
    else { s.wrong++; }
    document.getElementById('practice-correct').textContent = s.correct;
    document.getElementById('practice-wrong').textContent = s.wrong;
    document.getElementById('practice-score').textContent = s.score;
    document.getElementById('practice-feedback').innerHTML = feedback;
    document.getElementById('practice-feedback').className = 'feedback-message ' + (correct ? 'correct' : 'wrong');
    document.getElementById('submit-practice-btn').style.display = 'none';
    if (s.currentIndex >= s.questions.length - 1) {
        // 最后一题：答完自动完成并保存成绩（延迟，让用户先看到反馈）
        setTimeout(() => completeTriadPractice(), 1200);
    } else {
        document.getElementById('next-practice-btn').style.display = 'block';
    }
}
function completeTriadPractice() {
    const s = appState.triadSession;
    const passed = s.correct >= 7;
    recordTriadScore(s.type, s.correct);
    // 答完不自动退出：保留当前练习界面，让用户先导出结果，再点「返回上层」
    document.getElementById('practice-question').style.display = 'none';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'none';
    // 保留「导出」按钮：隐藏答题相关按钮，让用户答完后仍可导出结果
    document.getElementById('play-controls').style.display = 'flex';
    ['play-question-btn', 'triad-random-btn', 'triad-melodic-btn', 'submit-practice-btn', 'show-answer-btn', 'next-practice-btn', 'reset-practice-btn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    const emoji = passed ? '🎉' : '⚠️';
    document.getElementById('practice-feedback').innerHTML = emoji + (passed ? ' 闯关成功！' : ' 未通过（需答对 7 题以上）') + ' 本次答对 ' + s.correct + '/10 题。可点「⬇ 导出」保存结果，再点「返回上层」退出。';
    document.getElementById('practice-feedback').className = 'feedback-message ' + (passed ? 'correct' : 'wrong');
    renderTriadScores();
}
// 各练习题型每题满分（10 题，每题 10 分 = 100）
const PRACTICE_PER_QUESTION = { listen: 10, build: 10, arrange: 10, upper: 10, fourpart: 10 };
// 练习得分：各练习题型（百分制取最高）的平均值
function computePracticeScore(prog) {
    const scores = [];
    const s = prog.scores || {};
    for (const type in PRACTICE_PER_QUESTION) {
        const arr = s[type] || [];
        if (arr.length) scores.push(Math.max(...arr) * PRACTICE_PER_QUESTION[type]);
    }
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
}
// 习题得分：各习题小题（百分制取最高）的平均值（兼容旧数组数据：取最高）
function computeHomeworkScore(prog) {
    const hw = (prog.scores || {}).homework;
    if (!hw) return 0;
    if (Array.isArray(hw)) {
        const arr = hw.filter(v => typeof v === 'number');
        return arr.length ? Math.round(Math.max(...arr)) : 0;
    }
    const values = Object.values(hw).filter(v => typeof v === 'number' && !isNaN(v));
    return values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0;
}
// 章节掌握度 = 教学观看 10% + 练习 40% + 习题 50%
function computeChapterMastery(chapterId) {
    const prog = appState.chapterProgress[chapterId];
    if (!prog) return 0;
    const teaching = prog.teachingWatched || 0;
    const practice = computePracticeScore(prog);
    const homework = computeHomeworkScore(prog);
    // 无习题章节：习题 50% 权重并入练习（避免习题空占权重拉低掌握度）
    const content = chapterContent[chapterId];
    const hasExercises = !!(content && content.exercises && content.exercises.length);
    if (hasExercises) {
        return Math.round(teaching * 0.1 + practice * 0.4 + homework * 0.5);
    }
    return Math.round(teaching * 0.1 + practice * 0.9);
}
// 刷新章节掌握度与通关状态：掌握度 ≥ 70% 视为通关
function refreshChapterMastery(chapterId) {
    const prog = appState.chapterProgress[chapterId];
    if (!prog) return;
    prog.mastery = computeChapterMastery(chapterId);
    prog.completed = prog.mastery >= 70;
}
function recordTriadScore(type, correct) {
    let prog = appState.chapterProgress[1];
    if (!prog) prog = appState.chapterProgress[1] = { unlocked: true, completed: false, mastery: 0 };
    if (!prog.scores) prog.scores = { listen: [], build: [] };
    prog.scores[type] = prog.scores[type] || [];
    prog.scores[type].push(correct);
    prog.scores[type].sort((a, b) => b - a);
    prog.scores[type] = prog.scores[type].slice(0, 5);
    refreshChapterMastery(1);
    saveProgress();
}
function renderTriadScores() {
    const prog = appState.chapterProgress[1];
    const scores = (prog && prog.scores) ? prog.scores : { listen: [], build: [] };
    ['listen', 'build'].forEach(type => {
        const el = document.getElementById('triad-scores-' + type);
        if (!el) return;
        const arr = scores[type] || [];
        const best = arr.length ? Math.max(...arr) : null;
        el.textContent = best == null ? '未练习' : (best >= 7 ? '✅ 已通关（' + best + '/10）' : '❌ 未通关（' + best + '/10）');
    });
}

// ==================== 四部和声排列练习（第 2 章） ====================
function shiftOctave(note, delta) {
    const m = /^([A-G])([#b]*)(-?\d+)$/.exec(note);
    if (!m) return note;
    return m[1] + m[2] + (parseInt(m[3], 10) + delta);
}
function noteLetter(note) {
    const m = /^([A-G][#b]*)/.exec(note);
    return m ? m[1] : note;
}
// 生成三和弦的四部和声（密集/开放 × 根音/三音/五音旋律位置），返回 { S, A, T, B }
// melodyPos: 'root'（根音旋律位置）| 'third'（三音旋律位置）| 'fifth'（五音旋律位置）
function buildFourPartVoicing(rootNote, qualityId, isClose, melodyPos) {
    const q = TRIAD_QUALITIES.find(t => t.id === qualityId);
    const root = rootNote;
    const third = spellChordTone(root, q.semis[1], 2);
    const fifth = spellChordTone(root, q.semis[2], 4);
    const rootUp = shiftOctave(root, 1);
    const thirdUp = shiftOctave(third, 1);
    const thirdDown = shiftOctave(third, -1);
    const fifthDown = shiftOctave(fifth, -1);
    const B = shiftOctave(root, -1); // 低音重复根音
    const pos = melodyPos || 'fifth';
    if (isClose) {
        if (pos === 'root') return { S: rootUp, A: fifth, T: third, B: B };
        if (pos === 'third') return { S: thirdUp, A: rootUp, T: fifth, B: B };
        return { S: fifth, A: third, T: root, B: B };
    }
    if (pos === 'root') return { S: rootUp, A: third, T: fifthDown, B: B };
    if (pos === 'third') return { S: thirdUp, A: fifth, T: root, B: B };
    return { S: fifth, A: root, T: thirdDown, B: B };
}
function randomMelodyPos() {
    return ['root', 'third', 'fifth'][Math.floor(Math.random() * 3)];
}
function melodyPosLabel(pos) {
    return { root: '根音旋律位置', third: '三音旋律位置', fifth: '五音旋律位置' }[pos] || '五音旋律位置';
}
function generateArrangeQuestion() {
    const q = TRIAD_QUALITIES[Math.floor(Math.random() * TRIAD_QUALITIES.length)];
    const root = triadRandomBuildRoot();
    const isClose = Math.random() < 0.5;
    const v = buildFourPartVoicing(root, q.id, isClose, randomMelodyPos());
    return { type: 'arrange', qualityLabel: q.label, rootName: root, upperNotes: [v.S, v.A, v.T], answer: isClose ? 'close' : 'open' };
}
function generateUpperQuestion() {
    const q = TRIAD_QUALITIES[Math.floor(Math.random() * TRIAD_QUALITIES.length)];
    const root = triadRandomBuildRoot();
    const isClose = Math.random() < 0.5;
    const v = buildFourPartVoicing(root, q.id, isClose, randomMelodyPos());
    return {
        type: 'upper',
        qualityLabel: q.label,
        rootName: root,
        melodyNote: v.S,
        answerNotes: [v.S, v.A, v.T],
        positionLabel: isClose ? '密集排列' : '开放排列',
        topDown: Math.random() < 0.5
    };
}
function generateFourPartQuestion() {
    const q = TRIAD_QUALITIES[Math.floor(Math.random() * TRIAD_QUALITIES.length)];
    const root = fourPartRandomRoot();
    const isClose = Math.random() < 0.5;
    const melodyPos = randomMelodyPos();
    const v = buildFourPartVoicing(root, q.id, isClose, melodyPos);
    return {
        type: 'fourpart',
        qualityLabel: q.label,
        rootName: root,
        positionLabel: isClose ? '密集排列' : '开放排列',
        melodyLabel: melodyPosLabel(melodyPos),
        answer: { S: v.S, A: v.A, T: v.T, B: v.B }
    };
}
function showFourPartTypeSelector() {
    appState.currentMode = 'fourpart-select';
    appState.triadSession = null;
    appState.fourPartSession = null;
    setPracticeTip('<i class="fas fa-lightbulb"></i> 请选择练习题型');
    document.getElementById('learn-content').style.display = 'none';
    document.getElementById('homework-content').style.display = 'none';
    document.getElementById('practice-content').style.display = 'block';
    document.getElementById('triad-type-selector').style.display = 'block';
    document.getElementById('practice-question').style.display = 'none';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'none';
    document.getElementById('fourpart-voice').style.display = 'none';
    document.getElementById('fourpart-staff').style.display = 'none';
    document.getElementById('play-controls').style.display = 'none';
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    renderTypeButtons([
        { type: 'arrange', cls: 'primary', label: '📋 判断排列法' },
        { type: 'upper', cls: 'success', label: '🎹 构建上方三声部' },
        { type: 'fourpart', cls: 'warning', label: '🎼 四部和声排列' }
    ]);
    renderFourPartScores();
    updateBackBtnLabel();
    setStatsPanelVisible(false);
}
function startFourPartPractice(type) {
    const gen = type === 'arrange' ? generateArrangeQuestion : (type === 'upper' ? generateUpperQuestion : generateFourPartQuestion);
    const questions = Array(10).fill().map(() => gen());
    appState.fourPartSession = { type, questions, currentIndex: 0, currentQuestion: questions[0], correct: 0, wrong: 0, score: 0, totalQuestions: 0, selectedOption: null, selectedNotes: [], voices: { S: null, A: null, T: null, B: null }, currentVoice: 'S' };
    appState.currentMode = type === 'arrange' ? 'fourpart-arrange' : (type === 'upper' ? 'fourpart-upper' : 'fourpart-build');
    document.getElementById('triad-type-selector').style.display = 'none';
    document.getElementById('practice-question').style.display = 'block';
    document.getElementById('play-controls').style.display = 'flex';
    document.getElementById('submit-practice-btn').style.display = 'block';
    document.getElementById('next-practice-btn').style.display = 'none';
    updateBackBtnLabel();
    setStatsPanelVisible(true);
    loadFourPartQuestion();
}
function loadFourPartQuestion() {
    const s = appState.fourPartSession;
    if (!s || s.currentIndex >= s.questions.length) return completeFourPartPractice();
    s.currentQuestion = s.questions[s.currentIndex];
    s.selectedOption = null;
    s.selectedNotes = [];
    s.voices = { S: null, A: null, T: null, B: null };
    s.currentVoice = 'S';
    document.getElementById('practice-correct').textContent = s.correct;
    document.getElementById('practice-wrong').textContent = s.wrong;
    document.getElementById('practice-score').textContent = s.score;
    document.getElementById('practice-progress').textContent = (s.currentIndex + 1) + '/10';
    document.getElementById('submit-practice-btn').style.display = 'block';
    document.getElementById('next-practice-btn').style.display = 'none';
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'none';
    document.getElementById('fourpart-voice').style.display = 'none';
    document.getElementById('fourpart-staff').style.display = 'none';
    document.getElementById('play-question-btn').style.display = 'none';
    document.getElementById('triad-random-btn').style.display = 'none';
    document.getElementById('triad-melodic-btn').style.display = 'none';
    document.getElementById('show-answer-btn').style.display = 'none';
    document.getElementById('reset-practice-btn').style.display = 'inline-block';
    const q = s.currentQuestion;
    if (q.type === 'arrange') {
        setPracticeTip('<i class="fas fa-lightbulb"></i> 请判断和弦排列法');
        document.getElementById('practice-question').innerHTML = '<div>📋 上方三声部的音高分别为 <b>' + q.upperNotes.join('、') + '</b>，此时的和弦排列法为：</div>';
        document.getElementById('triad-options').style.display = 'flex';
        document.getElementById('triad-options').innerHTML = '<button class="triad-option-btn" data-arrange="close">密集排列</button><button class="triad-option-btn" data-arrange="open">开放排列</button>';
        document.getElementById('play-question-btn').style.display = 'inline-block';
        document.getElementById('play-question-btn').textContent = '▶ 播放题目';
        setTimeout(() => playChord(q.upperNotes), 400);
    } else if (q.type === 'upper') {
        setPracticeTip('<i class="fas fa-lightbulb"></i> 请点击钢琴依次输入上方三个声部');
        const direction = q.topDown ? '从高到低' : '从低到高';
        document.getElementById('practice-question').innerHTML = '<div>🎹 请' + direction + '依次点击 <b>' + noteLetter(q.rootName) + q.qualityLabel + '</b> 的上方三个声部（共 3 个音）<br>旋律位置（最高音）：<b>' + q.melodyNote + '</b>　排列法：<b>' + q.positionLabel + '</b></div>';
        document.getElementById('triad-build-staff').style.display = 'block';
        renderUpperPracticeStaff();
    } else {
        setPracticeTip('<i class="fas fa-lightbulb"></i> 请选择声部后点击钢琴输入该声部的音');
        document.getElementById('practice-question').innerHTML = '<div>🎼 请写出 <b>' + noteLetter(q.rootName) + q.qualityLabel + '</b> 的' + q.positionLabel + '（' + q.melodyLabel + '，四个声部）</div>';
        document.getElementById('fourpart-voice').style.display = 'block';
        document.getElementById('fourpart-staff').style.display = 'block';
        document.querySelectorAll('#fourpart-voice .voice-btn').forEach(b => b.classList.toggle('active', b.dataset.voice === 'S'));
        renderFourPartPracticeStaff();
    }
}
function selectArrangeOption(opt) {
    if (!appState.fourPartSession) return;
    appState.fourPartSession.selectedOption = opt;
    document.querySelectorAll('#triad-options .triad-option-btn').forEach(b => b.classList.toggle('active', b.dataset.arrange === opt));
}
function selectFourPartVoice(voice) {
    if (!appState.fourPartSession) return;
    appState.fourPartSession.currentVoice = voice;
    document.querySelectorAll('#fourpart-voice .voice-btn').forEach(b => b.classList.toggle('active', b.dataset.voice === voice));
}
function renderUpperPracticeStaff() {
    const container = document.getElementById('triad-build-staff');
    const s = appState.fourPartSession;
    if (!container || !s || !s.currentQuestion || s.currentQuestion.type !== 'upper') return;
    if (!vexFlowReady()) return;
    const VF = Vex.Flow;
    // 记录练习内容滚动位置，渲染后恢复，避免 SVG 重建导致页面“跳动”
    const pc = document.getElementById('practice-content');
    const savedScrollTop = pc ? pc.scrollTop : 0;
    container.innerHTML = '';
    const w = Math.min(Math.max(container.clientWidth - 12, 200), 1000);
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(w, 200);
    const ctx = renderer.getContext();
    const stave = new VF.Stave(10, 40, w - 24);
    stave.addClef('treble').setContext(ctx).draw();
    const keys = s.selectedNotes.map(toVexKey).filter(Boolean);
    if (keys.length) {
        const note = new VF.StaveNote({ keys, duration: 'w' });
        addVexAccidentals(note, keys);
        const voice = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
        voice.addTickables([note]);
        const justify = stave.getNoteEndX() - stave.getNoteStartX() - 10;
        new VF.Formatter().joinVoices([voice]).format([voice], justify);
        voice.draw(ctx, stave);
    }
    if (pc) pc.scrollTop = savedScrollTop;
}
function renderFourPartPracticeStaff() {
    const container = document.getElementById('fourpart-staff');
    const s = appState.fourPartSession;
    if (!container || !s || !s.currentQuestion || s.currentQuestion.type !== 'fourpart') return;
    if (!vexFlowReady()) return;
    const VF = Vex.Flow;
    // 记录练习内容滚动位置，渲染后恢复，避免 SVG 重建导致页面“跳动”
    const pc = document.getElementById('practice-content');
    const savedScrollTop = pc ? pc.scrollTop : 0;
    container.innerHTML = '';
    const w = Math.min(Math.max(container.clientWidth - 12, 200), 1000);
    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(w, 350);
    const ctx = renderer.getContext();
    const treble = new VF.Stave(20, 20, w - 20);
    // 高低音谱表间距加宽一倍：避免第 2 声部（A）与第 3 声部（T）符干交叉
    const bass = new VF.Stave(20, 220, w - 20);
    treble.addClef('treble'); bass.addClef('bass');
    treble.setContext(ctx).draw(); bass.setContext(ctx).draw();
    new VF.StaveConnector(treble, bass).setType('brace').setContext(ctx).draw();
    new VF.StaveConnector(treble, bass).setType('singleLeft').setContext(ctx).draw();
    new VF.StaveConnector(treble, bass).setType('singleRight').setContext(ctx).draw();
    function makeNote(key, clef, dir) {
        const n = new VF.StaveNote({ keys: [key], duration: 'w', clef: clef });
        n.setStemDirection(dir);
        addVexAccidentals(n, [key]);
        return n;
    }
    function makeVoice(list) {
        const v = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
        list.forEach(t => v.addTickable(t));
        return v;
    }
    const vo = s.voices || {};
    const sNotes = vo.S ? [makeNote(toVexKey(vo.S), 'treble', VF.Stem.UP)] : [];
    const aNotes = vo.A ? [makeNote(toVexKey(vo.A), 'treble', VF.Stem.DOWN)] : [];
    const tNotes = vo.T ? [makeNote(toVexKey(vo.T), 'bass', VF.Stem.UP)] : [];
    const bNotes = vo.B ? [makeNote(toVexKey(vo.B), 'bass', VF.Stem.DOWN)] : [];
    const voiceS = makeVoice(sNotes), voiceA = makeVoice(aNotes);
    const voiceT = makeVoice(tNotes), voiceB = makeVoice(bNotes);
    const jT = treble.getNoteEndX() - treble.getNoteStartX() - 10;
    const jB = bass.getNoteEndX() - bass.getNoteStartX() - 10;
    if (sNotes.length || aNotes.length) new VF.Formatter().joinVoices([voiceS, voiceA]).format([voiceS, voiceA], jT);
    if (tNotes.length || bNotes.length) new VF.Formatter().joinVoices([voiceT, voiceB]).format([voiceT, voiceB], jB);
    voiceS.draw(ctx, treble); voiceA.draw(ctx, treble);
    voiceT.draw(ctx, bass); voiceB.draw(ctx, bass);
    if (pc) pc.scrollTop = savedScrollTop;
}
function checkUpperAnswer(q, selected) {
    const pcs = selected.map(triadPitchClass).sort((a, b) => a - b);
    const expected = q.answerNotes.map(triadPitchClass).sort((a, b) => a - b);
    return pcs.length === 3 && pcs.every((v, i) => v === expected[i]);
}
function checkFourPartAnswer(q, voices) {
    for (const v of ['S', 'A', 'T', 'B']) {
        if (!voices[v]) return false;
        if (triadPitchClass(voices[v]) !== triadPitchClass(q.answer[v])) return false;
    }
    return true;
}
function submitFourPartAnswer() {
    const s = appState.fourPartSession;
    const q = s.currentQuestion;
    if (!q) return;
    let correct = false, feedback = '';
    if (q.type === 'arrange') {
        if (!s.selectedOption) { document.getElementById('practice-feedback').innerHTML = '请先选择一个答案'; return; }
        correct = s.selectedOption === q.answer;
        feedback = correct ? '✅ 正确！' : ('❌ 错误！正确答案是 ' + (q.answer === 'close' ? '密集排列' : '开放排列'));
    } else if (q.type === 'upper') {
        if (s.selectedNotes.length < 3) { document.getElementById('practice-feedback').innerHTML = '请点击钢琴选择 3 个音'; return; }
        correct = checkUpperAnswer(q, s.selectedNotes);
        feedback = correct ? '✅ 正确！' : ('❌ 错误！正确答案是 ' + q.answerNotes.join('、'));
    } else {
        if (Object.values(s.voices).some(v => !v)) { document.getElementById('practice-feedback').innerHTML = '请完成四个声部的输入'; return; }
        correct = checkFourPartAnswer(q, s.voices);
        feedback = correct ? '✅ 正确！' : ('❌ 错误！正确答案是 S:' + q.answer.S + ' A:' + q.answer.A + ' T:' + q.answer.T + ' B:' + q.answer.B);
    }
    if (correct) { s.correct++; s.score += 10; }
    else { s.wrong++; }
    s.totalQuestions++;
    document.getElementById('practice-correct').textContent = s.correct;
    document.getElementById('practice-wrong').textContent = s.wrong;
    document.getElementById('practice-score').textContent = s.score;
    document.getElementById('practice-feedback').innerHTML = feedback;
    document.getElementById('practice-feedback').className = 'feedback-message ' + (correct ? 'correct' : 'wrong');
    document.getElementById('submit-practice-btn').style.display = 'none';
    if (s.currentIndex >= s.questions.length - 1) {
        // 最后一题：答完自动完成并保存成绩（延迟，让用户先看到反馈）
        setTimeout(() => completeFourPartPractice(), 1200);
    } else {
        document.getElementById('next-practice-btn').style.display = 'block';
    }
}
function resetFourPartAnswer() {
    const s = appState.fourPartSession;
    if (!s) return;
    s.selectedOption = null;
    s.selectedNotes = [];
    s.voices = { S: null, A: null, T: null, B: null };
    s.currentVoice = 'S';
    document.getElementById('practice-feedback').innerHTML = '';
    document.getElementById('practice-feedback').className = 'feedback-message';
    if (s.currentQuestion.type === 'arrange') {
        document.querySelectorAll('#triad-options .triad-option-btn').forEach(b => b.classList.remove('active'));
    } else if (s.currentQuestion.type === 'upper') {
        renderUpperPracticeStaff();
    } else {
        document.querySelectorAll('#fourpart-voice .voice-btn').forEach(b => b.classList.toggle('active', b.dataset.voice === 'S'));
        renderFourPartPracticeStaff();
    }
}
function completeFourPartPractice() {
    const s = appState.fourPartSession;
    const passed = s.correct >= 7;
    recordFourPartScore(s.type, s.correct);
    // 答完不自动退出：保留当前练习界面，让用户先导出结果，再点「返回上层」
    document.getElementById('practice-question').style.display = 'none';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'none';
    document.getElementById('fourpart-voice').style.display = 'none';
    document.getElementById('fourpart-staff').style.display = 'none';
    // 保留「导出」按钮：隐藏答题相关按钮，让用户答完后仍可导出结果
    document.getElementById('play-controls').style.display = 'flex';
    ['play-question-btn', 'triad-random-btn', 'triad-melodic-btn', 'submit-practice-btn', 'show-answer-btn', 'next-practice-btn', 'reset-practice-btn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    document.getElementById('practice-feedback').innerHTML = (passed ? '🎉 闯关成功！' : '⚠️ 未通过（需答对 7 题以上）') + ' 本次答对 ' + s.correct + '/10 题。可点「⬇ 导出」保存结果，再点「返回上层」退出。';
    document.getElementById('practice-feedback').className = 'feedback-message ' + (passed ? 'correct' : 'wrong');
    renderFourPartScores();
}
function recordFourPartScore(type, correct) {
    let prog = appState.chapterProgress[2];
    if (!prog) prog = appState.chapterProgress[2] = { unlocked: true, completed: false, mastery: 0 };
    if (!prog.scores) prog.scores = { arrange: [], upper: [], fourpart: [] };
    prog.scores[type] = prog.scores[type] || [];
    prog.scores[type].push(correct);
    prog.scores[type].sort((a, b) => b - a);
    prog.scores[type] = prog.scores[type].slice(0, 5);
    refreshChapterMastery(2);
    saveProgress();
}
function renderFourPartScores() {
    const prog = appState.chapterProgress[2];
    const scores = (prog && prog.scores) ? prog.scores : { arrange: [], upper: [], fourpart: [] };
    ['arrange', 'upper', 'fourpart'].forEach(type => {
        const el = document.getElementById('triad-scores-' + type);
        if (!el) return;
        const arr = scores[type] || [];
        const best = arr.length ? Math.max(...arr) : null;
        el.textContent = best == null ? '未练习' : (best >= 7 ? '✅ 已通关（' + best + '/10）' : '❌ 未通关（' + best + '/10）');
    });
}

// 更新练习页返回按钮文字：题型选择页显示「返回教学」，具体练习页显示「返回上层」
function updateBackBtnLabel() {
    const btn = document.getElementById('back-to-teach-btn');
    if (!btn) return;
    const mode = appState.currentMode;
    btn.innerHTML = '<i class="fas fa-arrow-left"></i> ' + ((mode === 'triad-select' || mode === 'fourpart-select') ? '返回教学' : '返回上层');
}
// 从具体练习页返回上一层的练习题型选择页
function backToPracticeTypeSelector() {
    const mode = appState.currentMode;
    if (mode === 'triad-listen' || mode === 'triad-build') showTriadTypeSelector();
    else if (mode === 'fourpart-arrange' || mode === 'fourpart-upper' || mode === 'fourpart-build') showFourPartTypeSelector();
    else backToTeaching(); // 无题型选择页的练习（如等级练习）直接返回教学
}
function backToTeaching() {
    appState.currentMode = 'learn';
    appState.triadSession = null;
    appState.fourPartSession = null;
    document.getElementById('practice-content').style.display = 'none';
    document.getElementById('homework-content').style.display = 'none';
    document.getElementById('learn-content').style.display = 'block';
    hwClearPlaybackCursor();
}

function openTextbookPractice(chapter) {
    appState.currentChapter = chapter;
    const practiceTitle = document.getElementById('chapter-practice-title');
    const practiceMeta = document.getElementById('chapter-practice-meta');
    if (practiceTitle) practiceTitle.textContent = chapter.title;
    if (practiceMeta) practiceMeta.textContent = chapter.practiceFocus;

    appState.staffNotes = [];
    renderBlankStaff();
    pageManager.switchToPage('chapter-practice-page');
}

function addStaffNote(x, y, label = '♪') {
    appState.staffNotes.push({ x, y, label });
    renderBlankStaff();
}

function clearStaffNotes() {
    appState.staffNotes = [];
    renderBlankStaff();
}

function renderBlankStaff() {
    const canvas = document.getElementById('blank-staff-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(rect.width, 320);
    const height = Math.max(rect.height, 180);
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const leftPadding = 18;
    const top = 30;
    const lineSpacing = 12;
    const lines = 5;

    ctx.strokeStyle = '#2a2a2a';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < lines; i++) {
        const y = top + i * lineSpacing;
        ctx.beginPath();
        ctx.moveTo(leftPadding, y);
        ctx.lineTo(width - 18, y);
        ctx.stroke();
    }

    ctx.strokeStyle = '#bdbdbd';
    ctx.beginPath();
    ctx.moveTo(leftPadding, 0);
    ctx.lineTo(leftPadding, height);
    ctx.stroke();

    ctx.fillStyle = '#5c5c5c';
    ctx.font = '12px sans-serif';
    ctx.fillText('空白五线谱练习', leftPadding + 8, 18);

    appState.staffNotes.forEach(note => {
        ctx.fillStyle = '#7b1fa2';
        ctx.beginPath();
        ctx.arc(note.x, note.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#333';
        ctx.font = '11px sans-serif';
        ctx.fillText(note.label, note.x + 8, note.y - 8);
    });
}
// 音名（如 'C#4'）→ MIDI 编号（C4=60）
function noteToMidi(note) {
    const m = /^([A-G])([#b]*)(-?\d+)$/.exec(note);
    if (!m) return null;
    const SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    let acc = 0;
    (m[2] || '').split('').forEach(c => acc += (c === '#' ? 1 : -1));
    return (parseInt(m[3], 10) + 1) * 12 + SEMIS[m[1]] + acc;
}
// 将音移入小字一组（C4–B4，MIDI 60–71）：超界则整八度移位（转位无所谓）
function shiftIntoC4B4(note) {
    let n = note, guard = 0;
    while (guard++ < 4) {
        const midi = noteToMidi(n);
        if (midi == null) break;
        if (midi < 60) n = shiftOctave(n, 1);
        else if (midi > 71) n = shiftOctave(n, -1);
        else break;
    }
    return n;
}
function generateQuestionForLevel(level) {
    const keyRange = keyRanges[level];
    const randomKeyName = keyRange.keys[Math.floor(Math.random() * keyRange.keys.length)];
    const keyInfo = keys[randomKeyName];
    const chordTypes = keyInfo.mode === 'major' ? ['T', 'S', 'D'] : ['t', 's', 'D'];
    const randomChord = chordTypes[Math.floor(Math.random() * chordTypes.length)];
    const chordNote = keyInfo.chords[randomChord];
    const chordDisplay = randomChord === 'T' || randomChord === 't' ? '主和弦' : (randomChord === 'S' || randomChord === 's' ? '下属和弦' : '属和弦');
    // 和弦性质：大调全为大三和弦；和声小调中 t、s 为小三和弦、D 为大三和弦
    const isMajor = keyInfo.mode === 'major' || randomChord === 'D';
    const rootNote = chordNote + '4';
    const third = spellChordTone(rootNote, isMajor ? 4 : 3, 2);
    const fifth = spellChordTone(rootNote, 7, 4);
    // 三个答案音统一移入小字一组（C4–B4），原位/转位均可
    const answerNotes = [rootNote, third, fifth].filter(Boolean).map(shiftIntoC4B4);
    // 判分只看音级集合（忽略八度与转位）
    const answerPcs = answerNotes.map(triadPitchClass).filter(pc => pc != null).sort((a, b) => a - b);
    return { question: `在${keyInfo.name}中，请点击钢琴键盘上的${chordDisplay}的三个和弦音，小字一组范围内（C4-B4）`, answerPcs, answerNotes, keyName: keyInfo.name, chordDisplay, chordNotes: [rootNote, third, fifth].filter(Boolean) };
}
function getChordThird(root, oct) { const idx = allNotes.findIndex(n => n.note === root + oct); return idx >= 0 ? allNotes[idx + 4]?.note : null; }
function getChordFifth(root, oct) { const idx = allNotes.findIndex(n => n.note === root + oct); return idx >= 0 ? allNotes[idx + 7]?.note : null; }
function startPracticeMode() {
    if (!appState.userInfo.saved) { alert('请先保存学生信息'); return; }
    const questions = Array(20).fill().map(() => generateQuestionForLevel(appState.currentLevel));
    appState.levelSession = { level: appState.currentLevel, questions, currentIndex: 0, correct: 0, wrong: 0, score: 0, currentQuestion: questions[0], selectedNotes: [] };
    appState.triadSession = null;
    appState.currentMode = 'practice';
    document.getElementById('learn-content').style.display = 'none';
    document.getElementById('practice-content').style.display = 'block';
    updateBackBtnLabel();
    setStatsPanelVisible(true);
    loadPracticeQuestion();
}
function loadPracticeQuestion() {
    const session = appState.levelSession;
    if (session.currentIndex >= session.questions.length) return completeLevel();
    session.currentQuestion = session.questions[session.currentIndex];
    session.selectedNotes = [];
    // 复位三和弦练习的 UI 元素，确保普通题型正常显示
    setPracticeTip('<i class="fas fa-lightbulb"></i> 请根据题目要求，点击钢琴键盘上的正确音高');
    document.getElementById('triad-type-selector').style.display = 'none';
    document.getElementById('triad-options').style.display = 'none';
    document.getElementById('triad-build-staff').style.display = 'none';
    document.getElementById('triad-random-btn').style.display = 'none';
    document.getElementById('triad-melodic-btn').style.display = 'none';
    document.getElementById('show-answer-btn').style.display = 'none';
    document.getElementById('play-controls').style.display = 'flex';
    const q = session.currentQuestion;
    document.getElementById('practice-question').innerHTML = `<div>${q.question}</div><div style="margin-top:8px;font-size:0.85rem;">🎹 请点击琴键选择三个和弦音（小字一组 C4-B4）</div>`;
    document.getElementById('practice-correct').textContent = session.correct;
    document.getElementById('practice-wrong').textContent = session.wrong;
    document.getElementById('practice-score').textContent = session.score;
    document.getElementById('practice-progress').textContent = `${session.currentIndex + 1}/20`;
    document.getElementById('next-practice-btn').style.display = 'none';
    document.getElementById('submit-practice-btn').style.display = 'block';
    document.getElementById('practice-feedback').innerHTML = '';
    if (q.chordNotes) setTimeout(() => playChord(q.chordNotes), 500);
}
function submitPracticeAnswer() {
    const session = appState.levelSession;
    const q = session.currentQuestion;
    const selected = session.selectedNotes || [];
    if (selected.length < 3) { document.getElementById('practice-feedback').innerHTML = '请点击钢琴键盘选择三个和弦音（小字一组 C4-B4）！'; return; }
    // 判分：比较音级集合（忽略八度与转位，原位/转位均可）
    const selPcs = selected.map(triadPitchClass).filter(pc => pc != null).sort((a, b) => a - b);
    const isCorrect = selPcs.length === q.answerPcs.length && selPcs.every((pc, i) => pc === q.answerPcs[i]);
    if (isCorrect) { session.correct++; session.score += 5; document.getElementById('practice-feedback').innerHTML = `✅ 正确！正确答案是 ${q.answerNotes.join('、')}`; document.getElementById('practice-feedback').className = 'feedback-message correct'; }
    else { session.wrong++; document.getElementById('practice-feedback').innerHTML = `❌ 错误！您点击了 ${selected.join('、')}，正确答案是 ${q.answerNotes.join('、')}`; document.getElementById('practice-feedback').className = 'feedback-message wrong'; }
    document.getElementById('practice-correct').textContent = session.correct;
    document.getElementById('practice-wrong').textContent = session.wrong;
    document.getElementById('practice-score').textContent = session.score;
    document.getElementById('submit-practice-btn').style.display = 'none';
    document.getElementById('next-practice-btn').style.display = 'block';
}
function nextPracticeQuestion() { appState.levelSession.currentIndex++; loadPracticeQuestion(); }
function resetPractice() { if (confirm('重置练习？')) startPracticeMode(); }
function completeLevel() {
    const session = appState.levelSession;
    const accuracy = session.correct / 20 * 100;
    const passed = accuracy >= 75;
    keyRanges[appState.currentLevel].progress = { correct: session.correct, total: 20 };
    keyRanges[appState.currentLevel].completed = passed;
    if (passed && appState.currentLevel < 5) keyRanges[appState.currentLevel + 1].unlocked = true;
    saveProgress(); updateRangeLevelsUI();
    document.getElementById('level-score').textContent = session.score;
    document.getElementById('level-correct').textContent = session.correct;
    document.getElementById('level-percent').textContent = Math.floor(accuracy) + '%';
    const analysis = passed ? `<p>✅ 通过！正确率 ${Math.floor(accuracy)}%</p><p>得分 ${session.score}</p><p>${accuracy === 100 ? '🌟 满分！' : ''}${appState.currentLevel < 5 ? '🔓 下一等级已解锁' : ''}</p>` : `<p>⚠️ 未通过，正确率 ${Math.floor(accuracy)}% (需≥75%)</p><p>请重新挑战</p>`;
    document.getElementById('level-analysis').innerHTML = analysis;
    if (appState.currentCourse) {
        const c = appState.currentCourse;
        c.bestAccuracy = Math.max(c.bestAccuracy || 0, Math.floor(accuracy));
        if (passed) { c.passed75 = true; c.progress = Math.max(c.progress || 0, Math.floor(accuracy)); c.status = 'mastered'; }
        else if (c.status !== 'locked') c.status = 'learning';
        syncCourseUnlockChain(); saveProgress(); updateStats(); renderZhengSanHub();
    }
    pageManager.switchToPage('level-complete-page');
}
function nextLevel() { if (appState.currentLevel < 5) { appState.currentLevel++; pageManager.switchToPage('learn-page'); document.getElementById('learn-content').style.display = 'block'; document.getElementById('practice-content').style.display = 'none'; document.getElementById('homework-content').style.display = 'none'; appState.currentMode = 'learn'; setTimeout(() => { if (window.refreshPianoLayout) window.refreshPianoLayout(); }, 50); } else alert('恭喜完成所有等级！'); }
function retryLevel() { startPracticeMode(); }
function updateRangeLevelsUI() {
    document.querySelectorAll('.range-level').forEach((btn, idx) => { const lvl = idx + 1; if (!keyRanges[lvl].unlocked) btn.classList.add('locked'); else btn.classList.remove('locked'); if (lvl === appState.currentLevel) btn.classList.add('active'); else btn.classList.remove('active'); });
    const range = keyRanges[appState.currentLevel];
    const total = range.progress.total || 20, correct = range.progress.correct || 0, percent = total > 0 ? correct / total * 100 : 0;
    const fill = document.getElementById('range-progress-fill');
    const text = document.getElementById('range-progress-text');
    if (fill) fill.style.width = percent + '%';
    if (text) text.textContent = `${correct}/${total} (${Math.floor(percent)}%)`;
}
// ==================== 音频系统（Web Audio 钢琴音色，参考 APP_WebPiano） ====================
const NOTE_SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// 真实钢琴采样（从听音 app 复制 samples/piano，MusyngKite 开源采样）
const pianoSamples = {};          // MIDI -> AudioBuffer
let pianoSamplesLoading = false;
let pianoSamplesReady = false;
const PIANO_SAMPLE_PATH = 'samples/piano/';
// 采样文件覆盖 C3–C6 半音；黑键用降号命名（Db/Eb/Gb/Ab/Bb）
const PIANO_SAMPLE_NOTES = (function () {
    const out = [];
    const names = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
    for (let oct = 3; oct <= 5; oct++) names.forEach(n => out.push(n + oct));
    out.push('C6');
    return out;
})();

function midiFromNoteName(note) {
    if (!note) return null;
    const m = String(note).match(/^([A-G])([#b]?)(-?\d+)$/);
    if (!m) return null;
    const semis = (NOTE_SEMIS[m[1]] || 0) + (m[2] === '#' ? 1 : (m[2] === 'b' ? -1 : 0));
    return (parseInt(m[3], 10) + 1) * 12 + semis;
}

function loadPianoSamples() {
    if (pianoSamplesLoading || pianoSamplesReady) return;
    if (!audioCtx || typeof fetch !== 'function') return;
    pianoSamplesLoading = true;
    let pending = PIANO_SAMPLE_NOTES.length;
    PIANO_SAMPLE_NOTES.forEach(name => {
        const midi = midiFromNoteName(name);
        fetch(PIANO_SAMPLE_PATH + name + '.mp3')
            .then(res => {
                if (!res.ok) throw new Error('missing ' + name);
                return res.arrayBuffer();
            })
            .then(buf => audioCtx.decodeAudioData(buf))
            .then(audioBuf => { if (midi != null) pianoSamples[midi] = audioBuf; })
            .catch(() => { /* 单个采样失败忽略，走合成兜底 */ })
            .finally(() => {
                if (--pending === 0) {
                    pianoSamplesLoading = false;
                    pianoSamplesReady = Object.keys(pianoSamples).length > 0;
                    console.log(`🎹 和声 app 钢琴采样就绪：${Object.keys(pianoSamples).length}/${PIANO_SAMPLE_NOTES.length}`);
                }
            });
    });
}

function findNearestPianoSample(midi) {
    let bestMidi = null, bestDist = Infinity;
    Object.keys(pianoSamples).forEach(k => {
        const sm = Number(k);
        const d = Math.abs(sm - midi);
        if (d < bestDist) { bestDist = d; bestMidi = sm; }
    });
    return bestMidi == null ? null : { midi: bestMidi, dist: bestDist };
}

function playSampleNote(note, dur, volume) {
    if (!pianoSamplesReady) return false;
    const midi = midiFromNoteName(note);
    if (midi == null) return false;
    const nearest = findNearestPianoSample(midi);
    if (!nearest || nearest.dist > 12) return false; // 超过八度用合成，避免变调失真
    const buf = pianoSamples[nearest.midi];
    if (!buf) return false;

    dur = dur || 1.2;
    const peak = Math.min(1, (volume != null ? volume : 1) * 0.85);
    const now = audioCtx.currentTime;
    const end = now + dur;
    const src = audioCtx.createBufferSource();
    const gain = audioCtx.createGain();
    src.buffer = buf;
    src.playbackRate.value = Math.pow(2, (midi - nearest.midi) / 12);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.005);
    gain.gain.setValueAtTime(peak, Math.max(now + 0.005, end - 0.12));
    gain.gain.exponentialRampToValueAtTime(0.001, end);
    src.connect(gain);
    gain.connect(audioOutputNode());
    src.start(now);
    try { src.stop(end + 0.05); } catch (e) { }
    src.onended = () => {
        try { src.disconnect(); } catch (e) { }
        try { gain.disconnect(); } catch (e) { }
    };
    return true;
}

function initAudio() {
    if (audioCtx) {
        ensureAudioMaster();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        loadPianoSamples();
        return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { console.warn('当前环境不支持 Web Audio'); return; }
    audioCtx = new AC();
    appState.audioInitialized = true;
    ensureAudioMaster();
    loadPianoSamples();
}

// 'C4' / 'C#4' / 'Bb4' -> 频率（Hz）
function freqOfNote(note) {
    if (!note) return null;
    const m = note.match(/^([A-G])([#b]?)(-?\d+)$/);
    if (!m) return null;
    const midi = (parseInt(m[3], 10) + 1) * 12 + NOTE_SEMIS[m[1]] + (m[2] === '#' ? 1 : (m[2] === 'b' ? -1 : 0));
    return 440 * Math.pow(2, (midi - 69) / 12);
}

// 钢琴音色（合成）：基频正弦 + 2次谐波三角 + 3/4次谐波正弦 + 击锤噪音
function playPianoNote(note, dur, volume) {
    initAudio();
    if (!audioCtx) return;
    dur = dur || 1.2;
    volume = (volume != null ? volume : 1.0);
    // 优先真实钢琴采样；采样未就绪/超出范围时走下方合成兜底
    if (playSampleNote(note, dur, volume)) return;
    const freq = freqOfNote(note);
    if (!freq) return;
    const now = audioCtx.currentTime;
    const master = audioCtx.createGain();
    master.gain.value = volume;
    master.connect(audioOutputNode());

    function addOsc(type, f, peak, peakAt, decayDur) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = f;
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(peak, now + peakAt);
        g.gain.exponentialRampToValueAtTime(0.001, now + decayDur);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + decayDur + 0.05);
    }
    addOsc('sine', freq, 0.4, 0.02, dur);
    addOsc('triangle', freq * 2, 0.15, 0.015, dur * 0.7);
    addOsc('sine', freq * 3, 0.08, 0.01, dur * 0.5);
    addOsc('sine', freq * 4, 0.04, 0.008, dur * 0.4);

    // 击锤噪音
    const noiseDur = 0.05;
    const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * noiseDur), audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.3;
    const noise = audioCtx.createBufferSource();
    noise.buffer = buf;
    const nf = audioCtx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = freq * 2;
    nf.Q.value = 1;
    const ng = audioCtx.createGain();
    ng.gain.setValueAtTime(0.15, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + noiseDur);
    noise.connect(nf); nf.connect(ng); ng.connect(master);
    noise.start(now); noise.stop(now + noiseDur);
}

function playChord(notes) {
    initAudio();
    if (!notes || notes.length === 0) return;
    notes.forEach(n => playPianoNote(n, 1.0, 0.85));
}

function playSingleNote(note) {
    playPianoNote(note, 0.9, 1.0);
}

// ==================== 新钢琴（滑动演奏、黑键紫色） ====================
let pianoKeyMap = new Map();
let whiteKeyList = [];

function buildPianoSequence() {
    const sequence = [];
    for (let octave = 0; octave <= 8; octave++) {
        const octaveNotes = octave === 0 ? ['A', 'A#', 'B'] : (octave === 8 ? ['C'] : noteNames);
        for (const noteName of octaveNotes) {
            sequence.push(noteName + octave);
        }
    }
    return sequence;
}

function centerPianoOnNote(targetNote) {
    const wrapper = document.getElementById('pianoScrollWrapper');
    const pianoArea = document.getElementById('pianoKeyboard');
    if (!wrapper || !pianoArea) return;

    const targetKey = pianoKeyMap.get(targetNote) || pianoArea.querySelector(`[data-note="${targetNote}"]`);
    if (!targetKey) return;

    const targetCenter = targetKey.offsetLeft + targetKey.offsetWidth / 2;
    const wrapperCenter = wrapper.clientWidth / 2;
    wrapper.scrollLeft = Math.max(0, targetCenter - wrapperCenter);
}

// 钢琴展开时，按实际面板高度计算内容画布需要预留的空间：
// 让画布下沿正好落在钢琴上沿，消除旧固定 250px 留下的一大块空白。
function updatePianoReserve() {
    const wrapper = document.getElementById('pianoScrollWrapper');
    const page = document.querySelector('#learn-page .exercise-page');
    if (!wrapper || !page) return;
    if (wrapper.classList.contains('piano-hidden')) {
        page.style.setProperty('--piano-reserve', '0px');
        document.documentElement.style.setProperty('--piano-height', '0px');
        if (typeof hwSyncVoiceFloat === 'function') hwSyncVoiceFloat();
        return;
    }
    requestAnimationFrame(() => {
        const pianoHeight = wrapper.getBoundingClientRect().height;
        // 供「声部浮动按钮」定位：贴在钢琴上沿
        document.documentElement.style.setProperty('--piano-height', Math.round(pianoHeight) + 'px');
        const pageRect = page.getBoundingClientRect();
        const pageStyle = getComputedStyle(page);
        // flex 子元素的下沿 = 页面下沿 - 下内边距 - 下边框 - margin-bottom
        const contentBottom = pageRect.bottom - parseFloat(pageStyle.paddingBottom) - parseFloat(pageStyle.borderBottomWidth);
        // 钢琴面板被 .app-wrapper 的 backdrop-filter 困住，底边贴的是应用容器而非视口
        const container = wrapper.closest('.app-wrapper') || document.body;
        const containerRect = container.getBoundingClientRect();
        const containerStyle = getComputedStyle(container);
        const containerBottom = containerRect.bottom - parseFloat(containerStyle.borderBottomWidth);
        const pianoTop = containerBottom - pianoHeight;
        // 声部浮动按钮贴在钢琴上沿，也要计入预留高度，避免它盖住谱面
        if (typeof hwSyncVoiceFloat === 'function') hwSyncVoiceFloat();
        const barEl = document.getElementById('hw-voice-float');
        const barH = (barEl && barEl.classList.contains('show')) ? (barEl.getBoundingClientRect().height + 10) : 0;
        const reserve = Math.max(0, Math.round(contentBottom - pianoTop)) + barH;
        page.style.setProperty('--piano-reserve', reserve + 'px');
    });
}

function buildNewPiano() {
    const pianoDiv = document.getElementById('pianoKeyboard');
    if (!pianoDiv) return;
    pianoDiv.innerHTML = '';
    whiteKeyList = [];
    pianoKeyMap.clear();

    const notesOrder = buildPianoSequence();
    const whiteNotes = notesOrder.filter(n => !n.includes('#'));
    whiteNotes.forEach(note => {
        const oct = parseInt(note.slice(-1), 10);
        const groupName = getGroupNameForOctave(oct);
        const keyDiv = document.createElement('div');
        keyDiv.className = 'white-key';
        const topDiv = document.createElement('div');
        topDiv.className = 'white-key-top';
        topDiv.innerText = groupName;
        const bottomDiv = document.createElement('div');
        bottomDiv.className = 'white-key-bottom';
        bottomDiv.innerText = note;
        keyDiv.appendChild(topDiv);
        keyDiv.appendChild(bottomDiv);
        keyDiv.setAttribute('data-note', note);
        pianoDiv.appendChild(keyDiv);
        whiteKeyList.push(keyDiv);
        pianoKeyMap.set(note, keyDiv);
    });

    setTimeout(() => {
        const blackNotes = notesOrder.filter(n => n.includes('#'));
        blackNotes.forEach(black => {
            const base = black.slice(0, -1);
            const oct = black.slice(-1);
            let leftNote = '';
            let rightNote = '';
            if (base === 'C#') { leftNote = 'C' + oct; rightNote = 'D' + oct; }
            else if (base === 'D#') { leftNote = 'D' + oct; rightNote = 'E' + oct; }
            else if (base === 'F#') { leftNote = 'F' + oct; rightNote = 'G' + oct; }
            else if (base === 'G#') { leftNote = 'G' + oct; rightNote = 'A' + oct; }
            else if (base === 'A#') { leftNote = 'A' + oct; rightNote = 'B' + oct; }
            const leftDom = pianoKeyMap.get(leftNote);
            const rightDom = pianoKeyMap.get(rightNote);
            if (leftDom && rightDom) {
                // 注意：.app-wrapper 设有 zoom，getBoundingClientRect() 返回的是
                // 缩放后的视口坐标，直接赋给 style.left 会产生逐键累积的偏差。
                // 必须使用本地布局坐标 offsetLeft / offsetWidth（不受 zoom 影响）。
                const leftEdge = leftDom.offsetLeft + leftDom.offsetWidth;
                const rightEdge = rightDom.offsetLeft;
                const center = (leftEdge + rightEdge) / 2;
                const bk = document.createElement('div');
                bk.className = 'black-key';
                const sharpSpan = document.createElement('div');
                sharpSpan.className = 'black-note-sharp';
                sharpSpan.innerText = black;
                const flatMap = { 'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab', 'A#': 'Bb' };
                const flatSpan = document.createElement('div');
                flatSpan.className = 'black-note-flat';
                flatSpan.innerText = flatMap[base] + oct;
                bk.appendChild(sharpSpan);
                bk.appendChild(flatSpan);
                bk.setAttribute('data-note', black);
                pianoDiv.appendChild(bk);
                // 先加入 DOM 再读取实际宽度（响应式媒体查询下为 30px 或 26px）
                const bw = bk.offsetWidth || 30;
                bk.style.left = (center - bw / 2) + 'px';
                pianoKeyMap.set(black, bk);
            }
        });

        // 记录当前白键宽度：窗口跨断点缩放时黑键绝对定位需要按新布局重算
        lastPianoKeyWidth = whiteKeyList.length ? whiteKeyList[0].offsetWidth : 0;

        requestAnimationFrame(() => centerPianoOnNote('F4'));
        updatePianoReserve();
    }, 20);
}
function onPianoKeyPress(note, domElement) {
    playSingleNote(note);
    domElement.classList.add('active');
    setTimeout(() => domElement.classList.remove('active'), 180);
    if (appState.currentMode === 'homework' && hwState) {
        const m = /^([A-G])([#b]?)(-?\d+)$/.exec(note);
        if (m) {
            const midi = (parseInt(m[3], 10) + 1) * 12 + NOTE_SEMIS[m[1]] + (m[2] === '#' ? 1 : (m[2] === 'b' ? -1 : 0));
            hwInsertNote(hwSpellDefault(midi));
        }
        return;
    }
    if (appState.currentMode === 'triad-build' && appState.triadSession) {
        const s = appState.triadSession;
        const q = s.currentQuestion;
        // 将钢琴点击的音按和弦性质做等音拼写（如 C5 → B#4）
        const spelled = spellBuildNote(note, q);
        if (s.selectedNotes.length < 2 && spelled !== q.givenNote && !s.selectedNotes.includes(spelled)) {
            s.selectedNotes.push(spelled);
            renderTriadBuildStaff();
        }
        return;
    }
    if (appState.currentMode === 'fourpart-upper' && appState.fourPartSession) {
        const s = appState.fourPartSession;
        const q = s.currentQuestion;
        const spelled = spellBuildNote(note, q);
        if (s.selectedNotes.length < 3 && !s.selectedNotes.includes(spelled)) {
            s.selectedNotes.push(spelled);
            renderUpperPracticeStaff();
        }
        return;
    }
    if (appState.currentMode === 'fourpart-build' && appState.fourPartSession) {
        const s = appState.fourPartSession;
        const q = s.currentQuestion;
        const voice = s.currentVoice;
        const target = q.answer && q.answer[voice];
        const spelled = (target && triadPitchClass(note) === triadPitchClass(target)) ? respellKeepOctave(note, target) : note;
        s.voices[voice] = spelled;
        renderFourPartPracticeStaff();
        return;
    }
    if (appState.currentMode === 'practice' && appState.levelSession) {
        const session = appState.levelSession;
        if (!session.selectedNotes) session.selectedNotes = [];
        const pc = triadPitchClass(note);
        const midi = noteToMidi(note);
        const feedbackEl = document.getElementById('practice-feedback');
        // 题目限定小字一组（C4–B4）：范围外的音仅提示，不计入选择
        if (midi == null || midi < 60 || midi > 71) {
            if (feedbackEl) { feedbackEl.innerHTML = '请在「小字一组」范围内（C4-B4）点击'; feedbackEl.className = 'feedback-message'; }
            return;
        }
        if (session.selectedNotes.length < 3 && !session.selectedNotes.some(n => triadPitchClass(n) === pc)) {
            session.selectedNotes.push(note);
        }
        if (feedbackEl) {
            feedbackEl.innerHTML = `已选择：${session.selectedNotes.join('、')}（${session.selectedNotes.length}/3），请点击"提交答案"`;
            feedbackEl.className = 'feedback-message';
        }
    }
}
let pianoSlidePlayBound = false; // 防止重复绑定累积监听器（每次切换页面都会调用 initSlidePlay）
function initSlidePlay() {
    const pianoArea = document.getElementById('pianoKeyboard');
    if (!pianoArea || pianoSlidePlayBound) return;
    pianoSlidePlayBound = true;
    // —— 触摸：区分「点击」（静止抬起发音）与「滑动」（移动不发音，仅滚动） ——
    let touchStartX = 0, touchStartY = 0, touchStartNote = null, isSwiping = false;
    let suppressMouseUntil = 0; // 触摸抬起后短时间内忽略浏览器合成的 mouse 事件，避免重复触发
    pianoArea.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        isSwiping = false;
        touchStartNote = null;
        const el = document.elementsFromPoint(touch.clientX, touch.clientY);
        for (let elem of el) {
            if (elem.getAttribute && elem.getAttribute('data-note')) {
                touchStartNote = elem.getAttribute('data-note');
                break;
            }
        }
    }, { passive: true });
    pianoArea.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        if (Math.abs(touch.clientX - touchStartX) > 10 || Math.abs(touch.clientY - touchStartY) > 10) {
            isSwiping = true;
        }
    }, { passive: true });
    pianoArea.addEventListener('touchend', (e) => {
        if (!isSwiping && touchStartNote) {
            const key = pianoKeyMap.get(touchStartNote) || pianoArea.querySelector(`[data-note="${touchStartNote}"]`);
            onPianoKeyPress(touchStartNote, key || pianoArea);
            suppressMouseUntil = Date.now() + 500; // 阻止随后由触摸合成的 mousedown 再次触发
        }
        touchStartNote = null;
        isSwiping = false;
    });
    // —— 鼠标：点击发音 + 按住滑动连续发音 ——
    let mouseDown = false;
    let lastNote = null;
    pianoArea.addEventListener('mousedown', (e) => {
        if (Date.now() < suppressMouseUntil) return; // 忽略触摸合成的 mouse 事件
        mouseDown = true;
        let target = e.target.closest('[data-note]');
        if (target) {
            let note = target.getAttribute('data-note');
            onPianoKeyPress(note, target);
            lastNote = note;
        }
    });
    window.addEventListener('mousemove', (e) => {
        if (mouseDown && Date.now() >= suppressMouseUntil) {
            let els = document.elementsFromPoint(e.clientX, e.clientY);
            for (let el of els) {
                if (el.getAttribute && el.getAttribute('data-note')) {
                    let note = el.getAttribute('data-note');
                    if (note !== lastNote) {
                        onPianoKeyPress(note, el);
                        lastNote = note;
                    }
                    break;
                }
            }
        }
    });
    window.addEventListener('mouseup', () => { mouseDown = false; lastNote = null; });
    // 桌面宽屏：鼠标滚轮 / 触控板上下滑 = 钢琴左右滚动（手机端不受影响）
    const pianoWrapper = document.getElementById('pianoScrollWrapper');
    if (pianoWrapper) {
        pianoWrapper.addEventListener('wheel', (e) => {
            if (window.innerWidth < 1024) return;
            const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (!dx) return;
            pianoWrapper.scrollLeft += dx;
            e.preventDefault();
        }, { passive: false });
    }
}
// 时钟更新
function updateAllClocks() {
    const now = new Date();
    const str = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    ['homeClock', 'hubClock', 'learnClock', 'endClock'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = str;
    });
}
setInterval(updateAllClocks, 1000);

// ==================== 宽屏自适应：窗口尺寸变化后重排 ====================
let viewportResizeTimer = null;
let lastPianoKeyWidth = 0;
// 断点切换会改变琴键宽度，黑键是绝对定位的，必须按新布局重建钢琴
function rebuildPianoForViewport() {
    const pianoArea = document.getElementById('pianoKeyboard');
    if (!pianoArea) return;
    const firstWhite = pianoArea.querySelector('.white-key');
    const keyW = firstWhite ? firstWhite.offsetWidth : 0;
    if (!keyW || keyW === lastPianoKeyWidth) return;
    lastPianoKeyWidth = keyW;
    if (window.refreshPianoLayout) window.refreshPianoLayout();
}
// 五线谱按新宽度重排（每行小节数、放大比例都随窗口宽度变化）
function rerenderStaffForViewport() {
    const hwContent = document.getElementById('homework-content');
    if (hwContent && hwContent.style.display !== 'none' && hwContent.offsetParent !== null) {
        hwRender();
        return;
    }
    const pc = document.getElementById('practice-content');
    if (!pc || pc.offsetParent === null) return;
    if (appState.currentMode === 'triad-build') renderTriadBuildStaff();
    else if (appState.currentMode === 'fourpart-upper') renderUpperPracticeStaff();
    else if (appState.currentMode === 'fourpart-build') renderFourPartPracticeStaff();
}
function handleViewportChange(delay) {
    clearTimeout(viewportResizeTimer);
    viewportResizeTimer = setTimeout(() => {
        rebuildPianoForViewport();
        rerenderStaffForViewport();
    }, delay);
}
window.addEventListener('resize', () => handleViewportChange(220));
window.addEventListener('orientationchange', () => handleViewportChange(320));

const pageManager = {
    switchToPage(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const target = document.getElementById(pageId);
        if (target) target.classList.add('active');
        if (pageId === 'learn-page') {
            setTimeout(() => { buildNewPiano(); initSlidePlay(); }, 50);
        }
        if (pageId === 'chapter-practice-page') {
            setTimeout(() => renderBlankStaff(), 50);
        }
        if (pageId === 'zheng-san-page') {
            updateStats(); renderZhengSanHub();
        }
        // 声部浮动按钮只在「课后习题/答题」页 + 钢琴展开时出现
        if (typeof hwSyncVoiceFloat === 'function') hwSyncVoiceFloat();
    }
};
// 题库脚本（bank-data.js ≈4.7MB + quiz.js）在 app.js 之后才下载：等它就绪再进入考试。
// 等待期间给明确提示，并防止重复点击叠加多个轮询。
let quizWaitTimer = null;
function waitForQuiz(onReady, timeoutMs) {
    if (quizWaitTimer) return;   // 已在等待中，忽略重复点击
    const limit = typeof timeoutMs === 'number' ? timeoutMs : 90000;
    const started = Date.now();
    let hinted = false;
    const tick = () => {
        quizWaitTimer = null;
        // 除了 Quiz 已定义，还要求 DOMContentLoaded 已过（quiz.js 的 init 在里面）
        if (typeof Quiz !== 'undefined' && Quiz.openStudentQuiz && document.readyState !== 'loading') {
            onReady();
            return;
        }
        if (Date.now() - started > limit) { alert('题库加载失败，请检查网络后刷新页面重试'); return; }
        const hint = document.getElementById('practice-mode-hint');
        if (hint && !hinted) {
            hinted = true;
            hint.textContent = '题库正在加载，请稍候…（首次打开约十几秒，加载好会自动进入）';
        }
        quizWaitTimer = setTimeout(tick, 400);
    };
    quizWaitTimer = setTimeout(tick, 400);
}

function handleModeSelection(mode) {
    if (!appState.userInfo.saved) { alert('请先填写并保存学生信息'); return; }
    if (mode === 'zheng-san') {
        appState.currentPhase = 'basic';
        document.querySelectorAll('.zs-phase-tab').forEach(t => t.classList.toggle('active', t.dataset.phase === 'basic'));
        pageManager.switchToPage('zheng-san-page');
        updateStats(); renderZhengSanHub();
    } else if (mode === 'exam') {
        // 题库脚本（bank-data.js 约 4.7MB + quiz.js）比 app.js 晚下载完，
        // 首页交互已提前可用，这里等它就绪再进入考试，避免"点了没反应"。
        if (typeof Quiz !== 'undefined' && Quiz.openStudentQuiz) Quiz.openStudentQuiz();
        else waitForQuiz(() => Quiz.openStudentQuiz());
    } else {
        alert(`“${mode}”模块正在开发中，敬请期待！`);
    }
}
// ==================== 课后习题编辑器（移植自 vexflow_practice_demo.html） ====================
const HW_VOICES = ['S', 'A', 'T', 'B'];
const HW_VOICE_NAMES = { S: '女高', A: '女低', T: '男高', B: '男低' };
const HW_VOICE_COLORS = { S: '#d32f2f', A: '#1976d2', T: '#388e3c', B: '#f57c00' };
// 休止符按声部上下分开：上声部（S/T）放在第 4 线，下声部（A/B）放在第 2 线
function hwRestKeyForVoice(v) {
    if (v === 'S') return 'd/5';
    if (v === 'A') return 'g/4';
    if (v === 'T') return 'f/3';
    if (v === 'B') return 'b/2';
    return 'b/4';
}
const HW_DUR_BEATS = { w: 4, hd: 3, h: 2, qd: 1.5, q: 1, '8d': 0.75, '8': 0.5, '16': 0.25 };
const HW_DUR_LABEL = { w: '全音符', hd: '附点二分', h: '二分音符', qd: '附点四分', q: '四分音符', '8d': '附点八分', '8': '八分音符', '16': '十六分音符' };
// 浮动栏「点」附点：基础时值 → 附点时值（全/十六当前网格与引擎不支持附点）
const HW_DOT_MAP = { h: 'hd', q: 'qd', '8': '8d' };
const HW_UNIT_DURS = [['w', 16], ['hd', 12], ['h', 8], ['qd', 6], ['q', 4], ['8d', 3], ['8', 2], ['16', 1]];
const HW_INV_OPTIONS = [
    { id: 'none', label: '原位', figures: [] },
    { id: '6', label: '6', figures: [['6', 'sub']] },
    { id: '64', label: '4/6', figures: [['4', 'sub'], ['6', 'sup']] },
    { id: '7', label: '7', figures: [['7', 'sub']] },
    { id: '56', label: '5/6', figures: [['5', 'sub'], ['6', 'sup']] },
    { id: '34', label: '3/4', figures: [['3', 'sub'], ['4', 'sup']] },
    { id: '2', label: '2', figures: [['2', 'sub']] }
];
const HW_KEY_OPTIONS = [
    { letter: 'C', acc: '', major: true, spec: 'C' }, { letter: 'G', acc: '', major: true, spec: 'G' },
    { letter: 'D', acc: '', major: true, spec: 'D' }, { letter: 'A', acc: '', major: true, spec: 'A' },
    { letter: 'E', acc: '', major: true, spec: 'E' }, { letter: 'B', acc: '', major: true, spec: 'B' },
    { letter: 'F', acc: '♯', major: true, spec: 'F#' }, { letter: 'F', acc: '', major: true, spec: 'F' },
    { letter: 'B', acc: '♭', major: true, spec: 'Bb' }, { letter: 'E', acc: '♭', major: true, spec: 'Eb' },
    { letter: 'A', acc: '♭', major: true, spec: 'Ab' }, { letter: 'D', acc: '♭', major: true, spec: 'Db' },
    { letter: 'G', acc: '♭', major: true, spec: 'Gb' },
    { letter: 'a', acc: '', major: false, spec: 'C' }, { letter: 'e', acc: '', major: false, spec: 'G' },
    { letter: 'b', acc: '', major: false, spec: 'D' }, { letter: 'f', acc: '♯', major: false, spec: 'A' },
    { letter: 'c', acc: '♯', major: false, spec: 'E' }, { letter: 'g', acc: '♯', major: false, spec: 'B' },
    { letter: 'd', acc: '♯', major: false, spec: 'F#' }, { letter: 'd', acc: '', major: false, spec: 'F' },
    { letter: 'g', acc: '', major: false, spec: 'Bb' }, { letter: 'c', acc: '', major: false, spec: 'Eb' },
    { letter: 'f', acc: '', major: false, spec: 'Ab' }, { letter: 'b', acc: '♭', major: false, spec: 'Db' },
    { letter: 'e', acc: '♭', major: false, spec: 'Gb' }
];
// 大谱表间距加宽一倍：高音谱表与低音谱表顶距 100 → 200，避免 A/T 声部符干交叉
const HW_STAVE_X = 40, HW_TREBLE_Y = 30, HW_BASS_Y = 150, HW_SYSTEM_HEIGHT = 290, HW_CHORD_LABEL_OFFSET = 260;

let hwState = null;
function hwNewMeasure() { return { voices: { S: [], A: [], T: [], B: [] }, chordLabels: [], texts: [] }; }
function hwResetState() {
    hwState = {
        currentVoice: 'S', currentDuration: 'q', mode: 'note', keyIndex: 0, keySet: true, keyScored: false, timeSig: '4/4', dotPending: false,
        endBarType: 'boldDoubleRight', measureBarTypes: {}, caret: null, tieStart: null,
        chordFunc: 'T', chordInv: 'none', checkResults: null, selectedBarline: null, selNote: null,
        lockVoice: null,
        measures: [hwNewMeasure(), hwNewMeasure(), hwNewMeasure(), hwNewMeasure()],
        ties: [], manualBreaks: new Set(), undoStack: [],
        ui: { svg: null, systems: [], measureGeom: [], noteObjs: { S: {}, A: {}, T: {}, B: {} } }
    };
    if (typeof hwSyncVoiceLockUI === 'function') hwSyncVoiceLockUI();
}
function hwSetStatus(msg, isError) { const el = document.getElementById('hw-status'); if (el) { el.textContent = msg; el.className = isError ? 'hw-status error' : 'hw-status'; } }
function hwMeasureBeats() { return parseInt(hwState.timeSig.split('/')[0], 10); }
function hwEnsureMeasure(i) { while (hwState.measures.length <= i) hwState.measures.push(hwNewMeasure()); }
function hwNormalizeMeasure(m) {
    const src = (m && typeof m === 'object') ? m : {};
    const vs = src.voices || {};
    return {
        voices: {
            S: Array.isArray(vs.S) ? vs.S : [],
            A: Array.isArray(vs.A) ? vs.A : [],
            T: Array.isArray(vs.T) ? vs.T : [],
            B: Array.isArray(vs.B) ? vs.B : []
        },
        chordLabels: Array.isArray(src.chordLabels) ? src.chordLabels : [],
        texts: Array.isArray(src.texts) ? src.texts : []
    };
}
function hwApplyDraftSnapshot(snap) {
    if (!hwState || !snap) return false;
    const clone = JSON.parse(JSON.stringify(snap));
    hwState.measures = clone.measures.map(hwNormalizeMeasure);
    hwState.ties = Array.isArray(clone.ties) ? clone.ties : [];
    if (typeof clone.keyIndex === 'number' && HW_KEY_OPTIONS[clone.keyIndex]) hwState.keyIndex = clone.keyIndex;
    hwState.keySet = clone.keySet !== false;
    if (typeof clone.keyScored === 'boolean') hwState.keyScored = clone.keyScored;
    if (clone.timeSig) hwState.timeSig = clone.timeSig;
    if (clone.currentVoice && ['S', 'A', 'T', 'B'].includes(clone.currentVoice)) hwState.currentVoice = clone.currentVoice;
    if (clone.currentDuration && HW_DUR_BEATS[clone.currentDuration]) hwState.currentDuration = clone.currentDuration;
    if (clone.mode) hwState.mode = clone.mode;
    hwState.lockVoice = clone.lockVoice || null;
    if (clone.chordFunc) hwState.chordFunc = clone.chordFunc;
    if (clone.chordInv) hwState.chordInv = clone.chordInv;
    hwState.caret = (clone.caret && typeof clone.caret.m === 'number')
        ? { m: clone.caret.m, beat: Number(clone.caret.beat) || 0 } : null;
    hwState.dotPending = false;
    hwState.tieStart = null;
    hwState.checkResults = null;
    hwState.undoStack = [];
    const timeSel = document.getElementById('hw-time-select');
    if (timeSel) timeSel.value = hwState.timeSig;
    if (typeof hwBuildKeySelect === 'function') hwBuildKeySelect();
    if (typeof hwBuildFuncButtons === 'function') hwBuildFuncButtons();
    if (typeof hwBuildInvButtons === 'function') hwBuildInvButtons();
    if (typeof hwSyncVoiceLockUI === 'function') hwSyncVoiceLockUI();
    document.querySelectorAll('#homework-content .voice-btn').forEach(b => b.classList.toggle('active', b.dataset.voice === hwState.currentVoice));
    if (typeof hwSyncDurationUI === 'function') hwSyncDurationUI();
    if (typeof hwSyncModeUI === 'function') hwSyncModeUI();
    return true;
}
function hwClearCurrentDraft() {
    if (!hwDraftContextId) return;
    try { localStorage.removeItem(hwDraftStorageKey(hwDraftContextId)); } catch (e) { }
    hwDraftDirty = false;
}
// 交卷后清理该次考试留下的主观题谱面草稿
function hwClearDraftsByPrefix(prefix) {
    try {
        const uk = (typeof currentUserKey === 'function' && currentUserKey()) || 'anon';
        const full = HW_DRAFT_PREFIX + uk + '_' + prefix;
        for (let i = localStorage.length - 1; i >= 0; i--) {
            const k = localStorage.key(i);
            if (k && k.indexOf(full) === 0) localStorage.removeItem(k);
        }
    } catch (e) { }
}
function hwSyncDurationUI() {
    if (!hwState) return;
    document.querySelectorAll('.dur-btn').forEach(b => b.classList.toggle('active', b.dataset.dur === hwState.currentDuration));
    document.querySelectorAll('#hw-voice-float .vf-dur-btn').forEach(b => b.classList.toggle('active', b.dataset.dur === hwState.currentDuration));
    const dotBtn = document.querySelector('#hw-voice-float .vf-dot-btn');
    if (dotBtn) {
        dotBtn.classList.toggle('active', !!hwState.dotPending);
        dotBtn.classList.toggle('disabled', !HW_DOT_MAP[hwState.currentDuration]);
    }
}
function hwSyncModeUI() {
    if (!hwState) return;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === hwState.mode));
    const restBtn = document.querySelector('#hw-voice-float .vf-rest-btn');
    if (restBtn) restBtn.classList.toggle('active', hwState.mode === 'rest');
    const tieBtn = document.querySelector('#hw-voice-float .vf-tie-btn');
    if (tieBtn) tieBtn.classList.toggle('active', hwState.mode === 'tie');
}
// 当前生效时值：时值按钮与「点」同时点亮时按下一次附点计算（不叠加多点）
function hwEffectiveDuration() {
    if (!hwState) return 'q';
    return (hwState.dotPending && HW_DOT_MAP[hwState.currentDuration])
        ? HW_DOT_MAP[hwState.currentDuration]
        : hwState.currentDuration;
}
// 浮动栏「点」：切换附点待用状态（只生效一次，点琴键/休后自动熄灭）
function hwToggleDotPending() {
    if (!hwState) return;
    if (!HW_DOT_MAP[hwState.currentDuration]) {
        hwSetStatus('附点仅支持二分、四分、八分音符，请先选择二分 / 四分 / 八分时值', true);
        return;
    }
    // 离开「标记」选项卡（点了附点按钮）时，自动切回输入音符模式
    if (hwState.mode === 'label') hwSetMode('note');
    hwState.dotPending = !hwState.dotPending;
    hwSyncDurationUI();
    hwUpdateStatus();
}
// 浮动栏「连」：把顶部工具栏的连线模式搬到钢琴上方（再点一次取消回音符模式）
function hwToggleTieFloatMode() {
    if (!hwState) return;
    const target = hwState.mode === 'tie' ? 'note' : 'tie';
    hwSetMode(target);
    if (target === 'tie') hwSetStatus('连线模式：请依次点击五线谱上同声部的两个同音高音符');
}
function hwSetDuration(dur) {
    if (!hwState || !HW_DUR_BEATS[dur]) return;
    // 离开「标记」选项卡（点了时值按钮）时，自动切回输入音符模式
    if (hwState.mode === 'label') hwSetMode('note');
    hwState.currentDuration = dur;
    // 直接选了带附点时值（hd/qd/8d），或选到不支持附点的时值（w/16）时，取消待用附点
    if (/d$/.test(dur) || !HW_DOT_MAP[dur]) hwState.dotPending = false;
    hwSyncDurationUI();
    hwUpdateStatus();
    hwMarkDraftDirty();
}
// ==================== 作答自动暂存与恢复（防待机/关闭浏览器丢失） ====================
const HW_DRAFT_PREFIX = 'harmony_hw_draft_';
let hwDraftContextId = '';
let hwDraftDirty = false;
let hwDraftTimer = null;
let hwDraftLastSavedAt = 0;
function hwSimpleHash(s) {
    let h = 0; const str = String(s || '');
    for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return Math.abs(h).toString(36);
}
function hwDraftStorageKey(id) {
    const uk = (typeof currentUserKey === 'function' && currentUserKey()) || 'anon';
    return HW_DRAFT_PREFIX + uk + '_' + id;
}
function hwSetDraftContext(id) {
    hwDraftContextId = id || '';
    hwDraftDirty = false;
    clearTimeout(hwDraftTimer);
    hwDraftTimer = null;
}
function hwDraftSnapshot() {
    if (!hwState) return null;
    return {
        measures: JSON.parse(JSON.stringify(hwState.measures || [])),
        ties: JSON.parse(JSON.stringify(hwState.ties || [])),
        keyIndex: hwState.keyIndex,
        keySet: hwState.keySet !== false,
        keyScored: !!hwState.keyScored,
        timeSig: hwState.timeSig,
        currentVoice: hwState.currentVoice,
        currentDuration: hwState.currentDuration,
        mode: hwState.mode,
        lockVoice: hwState.lockVoice || null,
        chordFunc: hwState.chordFunc,
        chordInv: hwState.chordInv,
        caret: hwState.caret ? { m: hwState.caret.m, beat: hwState.caret.beat } : null,
        question: hwCurrentQuestion || '',
        exerciseIndex: hwCurrentExerciseIndex,
        savedAt: Date.now()
    };
}
function hwSaveDraftNow(force) {
    if (!hwState || !hwDraftContextId) return false;
    if (!force && !hwDraftDirty) return false;
    try {
        const snap = hwDraftSnapshot();
        localStorage.setItem(hwDraftStorageKey(hwDraftContextId), JSON.stringify(snap));
        hwDraftDirty = false;
        hwDraftLastSavedAt = Date.now();
        return true;
    } catch (e) { return false; }
}
function hwDraftSaveSoon() {
    if (!hwState || !hwDraftContextId || !hwDraftDirty) return;
    clearTimeout(hwDraftTimer);
    hwDraftTimer = setTimeout(() => { hwDraftTimer = null; hwSaveDraftNow(); }, 300);
}
function hwMarkDraftDirty() { hwDraftDirty = true; hwDraftSaveSoon(); }
function hwLoadDraftSnapshot(id) {
    if (!id) return null;
    try {
        const raw = localStorage.getItem(hwDraftStorageKey(id));
        if (!raw) return null;
        const snap = JSON.parse(raw);
        if (!snap || !Array.isArray(snap.measures) || !snap.measures.length) return null;
        return snap;
    } catch (e) { return null; }
}
function hwNoteSpan(nt) { const d = HW_DUR_BEATS[nt.dur]; if (nt.tuplet) return [nt.beat, nt.beat + d * 2]; return [nt.beat, nt.beat + d]; }
function hwNoteOverlaps(nt, start, durBeats) { const s = hwNoteSpan(nt); return s[0] < start + durBeats && start < s[1]; }
function hwFindNoteAt(m, beat) { const v = hwState.currentVoice; return hwState.measures[m].voices[v].find(nt => { const s = hwNoteSpan(nt); return s[0] <= beat && beat < s[1]; }) || null; }
function hwSnapshot() { hwState.checkResults = null; hwState.undoStack.push({ measures: JSON.parse(JSON.stringify(hwState.measures)), ties: JSON.parse(JSON.stringify(hwState.ties)), timeSig: hwState.timeSig }); if (hwState.undoStack.length > 50) hwState.undoStack.shift(); hwMarkDraftDirty(); }
function hwUnitsOfDur(d) { return Math.round(HW_DUR_BEATS[d] * 4); }
function hwSplitDuration(startM, startBeat, dur) {
    const beats = hwMeasureBeats(); const segs = []; let m = startM, b = startBeat, left = hwUnitsOfDur(dur);
    while (left > 0) {
        const cap = Math.round((beats - b) * 4);
        if (cap <= 0) { m++; b = 0; continue; }
        const take = Math.min(cap, left); let rem = take;
        while (rem > 0) { for (const [d, u] of HW_UNIT_DURS) { if (u <= rem) { segs.push({ m: m, beat: b, dur: d }); b += HW_DUR_BEATS[d]; rem -= u; break; } } }
        left -= take; if (b >= beats) { m++; b = 0; }
    }
    return segs;
}
function hwPitchLetterAcc(pitch) { const m = /^([a-g])([#b]*)\/(\d+)$/.exec(pitch || ''); if (!m) return null; let acc = 0; (m[2] || '').split('').forEach(c => acc += (c === '#' ? 1 : -1)); return { letter: m[1], acc: acc }; }
function hwAccValueToSymbol(v) { return v === 0 ? 'n' : (v > 0 ? '#' : 'b'); }
function hwVexToApp(vexKey) { const m = /^([a-g])([#b]*)\/(\d+)$/.exec(vexKey || ''); if (!m) return null; return m[1].toUpperCase() + (m[2] || '') + m[3]; }
// —— 调号感知的音名拼写 ——
const HW_SEMIS = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const HW_LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
function hwParsePitch(p) { const m = /^([a-g])([#b]*)\/(\d+)$/.exec(p); if (!m) return null; let alt = 0; (m[2] || '').split('').forEach(c => alt += (c === '#' ? 1 : -1)); const base = HW_SEMIS[m[1]] + alt; return { pc: ((base % 12) + 12) % 12, midi: (parseInt(m[3], 10) + 1) * 12 + base }; }
function hwAccStr(n) { if (n > 0) return '#'.repeat(n); if (n < 0) return 'b'.repeat(-n); return ''; }
function hwSpellFrom(midi, letter, acc) { const base = HW_SEMIS[letter]; const octave = Math.round((midi - base - acc) / 12) - 1; return { letter, acc, octave, pitch: letter + hwAccStr(acc) + '/' + octave }; }
function hwEnharmonicCandidates(midi) { const pc = ((midi % 12) + 12) % 12; const out = []; HW_LETTERS.forEach(letter => { const base = HW_SEMIS[letter]; let diff = pc - base; diff = ((diff % 12) + 12) % 12; if (diff > 6) diff -= 12; if (Math.abs(diff) <= 2) out.push({ letter, acc: diff }); }); const seen = new Set(); const uniq = out.filter(o => { const k = o.letter + ':' + o.acc; if (seen.has(k)) return false; seen.add(k); return true; }); uniq.sort((a, b) => { const rank = x => (x.acc > 0 ? 0 : (x.acc === 0 ? 1 : 2)); if (rank(a) !== rank(b)) return rank(a) - rank(b); return a.acc - b.acc; }); return uniq; }
function hwKeySignatureAccidentals() { const k = HW_KEY_OPTIONS[hwState.keyIndex]; const map = {}; const sharps = ['f', 'c', 'g', 'd', 'a', 'e', 'b']; const flats = ['b', 'e', 'a', 'd', 'g', 'c', 'f']; const sigCount = ['C', 'G', 'D', 'A', 'E', 'B', 'F#'].indexOf(k.spec); const flatCount = ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'].indexOf(k.spec); if (sigCount >= 0) for (let i = 0; i < sigCount; i++) map[sharps[i]] = 1; if (flatCount >= 0) for (let i = 0; i <= flatCount; i++) map[flats[i]] = -1; return map; }
function hwSpellDefault(midi) { const cands = hwEnharmonicCandidates(midi); if (!cands.length) return hwSpellFrom(midi, 'c', 0).pitch; const keyAcc = hwKeySignatureAccidentals(); for (const c of cands) if ((keyAcc[c.letter] || 0) === c.acc) return hwSpellFrom(midi, c.letter, c.acc).pitch; const c0 = cands[0]; return hwSpellFrom(midi, c0.letter, c0.acc).pitch; }
// ==================== 宽屏自适应（课堂投屏） ====================
// 大屏上把谱面整体等比放大约 1.15~1.25 倍，教师投影讲解时更清晰；
// 点击坐标由 hwSvgPoint 依据实际渲染尺寸自动换算，不用改动定位逻辑。
function hwScoreLayoutScale() {
    const w = window.innerWidth || document.documentElement.clientWidth || 0;
    if (w >= 1600) return 1.25;
    if (w >= 1280) return 1.15;
    return 1;
}
// 每行小节数：手机仍为 4 小节；宽屏按可用宽度增加到 6~8 小节
function hwMeasuresPerSystem(usableWidth) {
    if (!usableWidth || usableWidth <= 0) return 4;
    const per = Math.round(usableWidth / 140);
    return Math.max(4, Math.min(8, per));
}
function hwComputeSystems(perSystem) {
    const per = Math.max(1, Math.round(perSystem) || 4);
    const n = hwState.measures.length; const systems = []; let start = 0;
    for (let i = 0; i < n - 1; i++) { if ((i + 1) % per === 0 || hwState.manualBreaks.has(i)) { systems.push({ start: start, end: i }); start = i + 1; } }
    systems.push({ start: start, end: n - 1 });
    return systems;
}
function hwMeasureNoteCount(mi) { let n = 0; HW_VOICES.forEach(v => { n = Math.max(n, (hwState.measures[mi].voices[v] || []).length); }); return n; }
function hwNaturalMeasureWidth(mi) { return 80 + 35 * hwMeasureNoteCount(mi); }
function hwRestDuration(dur) { return dur + 'r'; }

function hwRender() {
    const container = document.getElementById('hw-score');
    if (!container) return;
    // 记录滚动位置，渲染后恢复，避免 SVG 重建导致页面「跳动」（遵循开发规则）
    const hwScrollEl = document.getElementById('homework-content');
    const savedScrollTop = hwScrollEl ? hwScrollEl.scrollTop : 0;
    container.innerHTML = '';
    hwPlaybackCursorEl = null;
    if (!vexFlowReady()) { hwSetStatus('❌ 未找到 lib/vexflow-min.js', true); return; }
    const VF = Vex.Flow;
    const beats = hwMeasureBeats();
    const gridCount = beats * 4;
    const keyOpt = HW_KEY_OPTIONS[hwState.keyIndex];
    const keySpec = keyOpt.spec;
    // 宽屏：逻辑宽度按放大比例缩小（渲染后再撑满容器），每行小节数随可用宽度增加
    const layoutScale = hwScoreLayoutScale();
    const width = Math.max((container.clientWidth - 12) / layoutScale, 340);
    const systems = hwComputeSystems(hwMeasuresPerSystem(width - HW_STAVE_X - 110));
    const height = systems.length * HW_SYSTEM_HEIGHT + 50;
    const clefOffset = 72;
    const availW = width - HW_STAVE_X - 30;
    let maxNoteArea = 0;
    systems.forEach(sys => { let tot = 0; for (let mi = sys.start; mi <= sys.end; mi++) tot += hwNaturalMeasureWidth(mi); if (tot > maxNoteArea) maxNoteArea = tot; });
    const effNoteArea = Math.max(availW - clefOffset, maxNoteArea);
    const effWidth = HW_STAVE_X + clefOffset + effNoteArea + 30;

    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(effWidth, height);
    const ctx = renderer.getContext();
    hwState.ui.systems = []; hwState.ui.measureGeom = []; hwState.ui.width = effWidth;
    const noteObjs = { S: {}, A: {}, T: {}, B: {} };
    let finalTreble = null, finalBass = null;
    const beamsToDraw = [];

    systems.forEach((sys, r) => {
        const sysTop = r * HW_SYSTEM_HEIGHT + 15;
        const sysBottom = r * HW_SYSTEM_HEIGHT + (HW_BASS_Y + 85);
        const sysTrebleY = r * HW_SYSTEM_HEIGHT + HW_TREBLE_Y;
        const sysBassY = r * HW_SYSTEM_HEIGHT + HW_BASS_Y;
        hwState.ui.systems.push({ y1: sysTop, y2: sysBottom + 40, measures: [] });

        const weights = [];
        for (let mi = sys.start; mi <= sys.end; mi++) weights.push(hwNaturalMeasureWidth(mi));
        const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
        const noteWidths = weights.map(w => effNoteArea * w / totalWeight);

        const staves = [];
        let x = HW_STAVE_X;
        for (let mi = sys.start; mi <= sys.end; mi++) {
            const mWidth = noteWidths[mi - sys.start] + (mi === sys.start ? clefOffset : 0);
            const treble = new VF.Stave(x, sysTrebleY, mWidth);
            const bass = new VF.Stave(x, sysBassY, mWidth);
            if (mi === sys.start) {
                treble.addClef('treble').addKeySignature(keySpec).addTimeSignature(hwState.timeSig);
                bass.addClef('bass').addKeySignature(keySpec).addTimeSignature(hwState.timeSig);
            }
            const endType = mi === hwState.measures.length - 1 ? VF.Barline.type.BOLD_DOUBLE_RIGHT : VF.Barline.type.NONE;
            treble.setBegBarType(VF.Barline.type.NONE).setEndBarType(endType);
            bass.setBegBarType(VF.Barline.type.NONE).setEndBarType(endType);
            staves.push({ mi: mi, treble: treble, bass: bass });
            if (mi === hwState.measures.length - 1) { finalTreble = treble; finalBass = bass; }
            x += mWidth;
        }

        staves.forEach((s, idx) => {
            s.treble.setContext(ctx).draw();
            s.bass.setContext(ctx).draw();
            if (idx === 0) {
                new VF.StaveConnector(s.treble, s.bass).setType('brace').setContext(ctx).draw();
                new VF.StaveConnector(s.treble, s.bass).setType('singleLeft').setContext(ctx).draw();
            }
            const isLast = (s.mi === hwState.measures.length - 1);
            // 最后一小节只靠 stave 的 BOLD_DOUBLE_RIGHT 终止线，避免粗线跑到开头
            if (!isLast) {
                const rightType = hwState.measureBarTypes[s.mi] || 'singleRight';
                new VF.StaveConnector(s.treble, s.bass).setType(rightType).setContext(ctx).draw();
            }
        });
        staves.forEach(s => {
            const mi = s.mi;
            const gridTreble = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
            const gridBass = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
            for (let i = 0; i < gridCount; i++) { gridTreble.addTickable(new VF.GhostNote('16')); gridBass.addTickable(new VF.GhostNote('16')); }
            const realVoices = {};
            const beamNotes = { S: [], A: [], T: [], B: [] };
            const keyAccMap = hwKeySignatureAccidentals();
            const accNeeded = { treble: {}, bass: {} };
            ['treble', 'bass'].forEach(staff => {
                const vs = staff === 'treble' ? ['S', 'A'] : ['T', 'B'];
                const accState = {}; const events = [];
                vs.forEach(v => hwState.measures[mi].voices[v].forEach(nt => events.push({ v, nt })));
                events.sort((a, b) => (a.nt.beat - b.nt.beat) || (vs.indexOf(a.v) - vs.indexOf(b.v)));
                events.forEach(({ v, nt }) => {
                    if (nt.rest) return;
                    const la = hwPitchLetterAcc(nt.pitch); if (!la) return;
                    const expected = keyAccMap[la.letter] || 0;
                    const prev = accState[la.letter];
                    let symbol = null;
                    if (la.acc !== expected) symbol = (prev == null || prev !== la.acc) ? hwAccValueToSymbol(la.acc) : null;
                    else symbol = (prev != null && prev !== la.acc) ? hwAccValueToSymbol(la.acc) : null;
                    if (symbol) { accNeeded[staff][v + ':' + nt.beat] = symbol; accState[la.letter] = la.acc; }
                });
            });
            HW_VOICES.forEach(v => {
                const voice = new VF.Voice({ num_beats: beats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
                const isTreble = (v === 'S' || v === 'A');
                const clef = isTreble ? 'treble' : 'bass';
                const staff = isTreble ? 'treble' : 'bass';
                const notes = hwState.measures[mi].voices[v].slice().sort((a, b) => (a.beat - b.beat) || ((a.tuplet ? a.tuplet.index : 0) - (b.tuplet ? b.tuplet.index : 0)));
                notes.forEach(nt => {
                    let note;
                    const keys = (nt.pitches && nt.pitches.length ? nt.pitches : (nt.pitch ? [nt.pitch] : [])).filter(Boolean);
                    const durInfo = vexDurationInfo(nt.dur);
                    if (nt.rest || !keys.length) {
                        note = new VF.StaveNote({ keys: [hwRestKeyForVoice(v)], duration: durInfo.duration + 'r', clef });
                        addVexDot(note, durInfo);
                        note.setStyle({ fillStyle: HW_VOICE_COLORS[v], strokeStyle: HW_VOICE_COLORS[v] });
                    } else {
                        note = new VF.StaveNote({ keys: keys, duration: durInfo.duration, clef });
                        addVexDot(note, durInfo);
                        if (keys.length === 1) {
                            const symbol = accNeeded[staff][v + ':' + nt.beat];
                            if (symbol) note.addAccidental(0, new VF.Accidental(symbol));
                        } else {
                            addVexAccidentals(note, keys);
                        }
                        note.setStemDirection((v === 'S' || v === 'T') ? VF.Stem.UP : VF.Stem.DOWN);
                        note.setStyle({ fillStyle: HW_VOICE_COLORS[v], strokeStyle: HW_VOICE_COLORS[v] });
                        if (!nt.tuplet) beamNotes[v].push(note);
                    }
                    if (nt.fermata) {
                        try { note.addArticulation(0, new VF.Articulation('a@a').setPosition(VF.Modifier.Position.ABOVE)); } catch (e) { }
                    }
                    voice.addTickable(note);
                    if (!nt.rest && !nt.tuplet) noteObjs[v][mi + ':' + nt.beat] = note;
                });
                realVoices[v] = voice;
            });
            HW_VOICES.forEach(v => {
                if (beamNotes[v].length > 1) {
                    const dir = (v === 'S' || v === 'T') ? VF.Stem.UP : VF.Stem.DOWN;
                    beamsToDraw.push(...VF.Beam.generateBeams(beamNotes[v], { stem_direction: dir }));
                }
            });
            const justify = s.treble.getNoteEndX() - s.treble.getNoteStartX() - 6;
            const formatter = new VF.Formatter();
            formatter.joinVoices([realVoices.S, realVoices.A]).joinVoices([realVoices.T, realVoices.B]);
            formatter.format([realVoices.S, realVoices.A, realVoices.T, realVoices.B, gridTreble, gridBass], justify);
            realVoices.S.draw(ctx, s.treble); realVoices.A.draw(ctx, s.treble);
            realVoices.T.draw(ctx, s.bass); realVoices.B.draw(ctx, s.bass);
            gridTreble.draw(ctx, s.treble); gridBass.draw(ctx, s.bass);
            const beatXs = gridTreble.getTickables().map(t => t.getAbsoluteX());
            hwState.ui.measureGeom[mi] = { x1: s.treble.getX(), x2: s.treble.getX() + s.treble.getWidth(), beatXs: beatXs, sysTop: sysTop, sysBottom: sysBottom, chordY: sysBottom + 25 };
            hwState.ui.systems[r].measures.push(mi);
        });
    });

    hwState.ties = hwState.ties.filter(t => noteObjs[t.voice] && noteObjs[t.voice][t.m1 + ':' + t.b1] && noteObjs[t.voice][t.m2 + ':' + t.b2]);
    hwState.ties.forEach(t => {
        new VF.StaveTie({ first_note: noteObjs[t.voice][t.m1 + ':' + t.b1], last_note: noteObjs[t.voice][t.m2 + ':' + t.b2], first_indices: [0], last_indices: [0] }).setContext(ctx).draw();
    });

    // 连线（跨小节也接上）
    ['S', 'A', 'T', 'B'].forEach(v => {
        const pending = {};
        hwState.measures.forEach((m, mi) => {
            (m.voices[v] || []).slice().sort((a, b) => a.beat - b.beat).forEach(nt => {
                const note = noteObjs[v][mi + ':' + nt.beat];
                const keys = (nt.pitches && nt.pitches.length ? nt.pitches : (nt.pitch ? [nt.pitch] : []));
                const idxOf = pitch => {
                    if (!pitch) return 0;
                    const vx = hwMusicXmlPitchToVex(pitch);
                    const i = keys.indexOf(vx);
                    return i >= 0 ? i : 0;
                };
                (nt.slurStarts || []).forEach(raw => {
                    const info = (typeof raw === 'object' && raw) ? raw : { num: raw, pitch: nt.pitch, orientation: 'over' };
                    pending[info.num] = { note: note, idx: idxOf(info.pitch), orientation: info.orientation };
                });
                (nt.slurStops || []).forEach(raw => {
                    const info = (typeof raw === 'object' && raw) ? raw : { num: raw, pitch: nt.pitch, orientation: 'over' };
                    const from = pending[info.num];
                    if (from && note) drawMusicXmlSlur(ctx, from.note, from.idx, note, idxOf(info.pitch), info.orientation || from.orientation);
                    delete pending[info.num];
                });
            });
        });
    });

    // 方向文字（题目说明等）
    hwState.measures.forEach((m, mi) => {
        (m.texts || []).forEach(t => {
            const g = hwState.ui.measureGeom[mi];
            if (!g) return;
            try {
                const idx = Math.max(0, Math.min((g.beatXs || []).length - 1, Math.round((t.beat || 0) * 4)));
                let x = (g.beatXs && g.beatXs[idx]) || (g.x1 + 8);
                const txt = String(t.text || '').trim();
                if (txt === '(') x -= 18;
                // 原谱文字在五线谱下方（staff 2 跟随低音谱表位置，避免谱表加宽后错位）
                const ty = t.staff === 2 ? g.sysTop + (HW_BASS_Y - 15) + 42 : g.sysTop + 85;
                ctx.save();
                ctx.setFont('SimHei', 24);
                ctx.fillStyle = '#000';
                ctx.fillText(txt, x, ty);
                ctx.restore();
            } catch (e) { }
        });
    });

    beamsToDraw.forEach(b => b.setContext(ctx).draw());
    drawFinalDoubleBar(ctx, finalTreble, finalBass);

    hwState.ui.svg = container.querySelector('svg');
    // 大屏等比放大：给 SVG 补 viewBox 并撑满容器宽度，谱面整体变大；
    // hwSvgPoint 会用 rect.width / baseVal.width 自动换算点击坐标
    if (hwState.ui.svg && layoutScale > 1 && effWidth <= width + 1) {
        hwState.ui.svg.setAttribute('viewBox', '0 0 ' + effWidth + ' ' + height);
        hwState.ui.svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        hwState.ui.svg.style.width = '100%';
        hwState.ui.svg.style.height = 'auto';
    } else if (hwState.ui.svg && effWidth > width + 1) {
        // 小屏/4 小节强制一行时整体缩小到容器宽度，避免越出终止线
        hwState.ui.svg.setAttribute('viewBox', '0 0 ' + effWidth + ' ' + height);
        hwState.ui.svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        hwState.ui.svg.style.width = '100%';
        hwState.ui.svg.style.height = 'auto';
    }
    hwState.ui.noteObjs = noteObjs;
    hwDrawCaret();
    hwDrawKeyLabel();
    hwDrawChordLabels();
    hwDrawCheckResults();
    hwUpdateStatus();
    hwDraftSaveSoon();
    if (hwScrollEl) hwScrollEl.scrollTop = savedScrollTop;
}
// 钢琴展开时，把习题内容滚到"五线谱在钢琴上方"的状态。
// 只在钢琴刚展开/resize 时调用：若每次 hwRender 都调，会出现"点一下谱面就往上跳"。
function hwScrollScoreIntoView() {
    const wrapper = document.getElementById('pianoScrollWrapper');
    if (!wrapper || wrapper.classList.contains('piano-hidden')) return;
    const hw = document.getElementById('homework-content');
    const score = document.getElementById('hw-score');
    if (!hw || !score) return;
    const pianoTop = wrapper.getBoundingClientRect().top;
    const scoreRect = score.getBoundingClientRect();
    const overlap = scoreRect.bottom - pianoTop + 12;
    if (overlap <= 4) return;                       // 谱面已经在钢琴上方，不再滚动
    const maxScroll = Math.max(0, hw.scrollHeight - hw.clientHeight);
    hw.scrollTop = Math.min(hw.scrollTop + overlap, maxScroll);
}
function hwDrawCaret() {
    const svg = hwState.ui.svg; if (!svg || !hwState.caret) return;
    let line = svg.querySelector('.hw-caret'); if (line) line.remove();
    const g = hwState.ui.measureGeom[hwState.caret.m]; if (!g) return;
    const idx = Math.round(hwState.caret.beat * 4);
    const x = g.beatXs[Math.min(idx, g.beatXs.length - 1)];
    line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('class', 'hw-caret');
    line.setAttribute('x1', x); line.setAttribute('x2', x);
    line.setAttribute('y1', g.sysTop); line.setAttribute('y2', g.sysBottom);
    line.setAttribute('stroke', '#e91e63'); line.setAttribute('stroke-width', '3'); line.setAttribute('stroke-dasharray', '4 3');
    svg.appendChild(line);
}
// 调标记：在低音谱号下方空白处（与和弦标记同高度）用方框框住调字母
function hwDrawKeyLabel() {
    if (hwState.keySet === false) return;   // 学生还没选调：不显示调性标记
    const svg = hwState.ui.svg; if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const key = HW_KEY_OPTIONS[hwState.keyIndex];
    const g = hwState.ui.measureGeom[0]; if (!g) return;
    const y = g.chordY;                 // 第一个系统的和弦标记高度
    const x = HW_STAVE_X + 4;           // 低音谱号下方（系统最左侧）
    const w = 46, h = 30;
    const rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('x', x); rect.setAttribute('y', y - h / 2);
    rect.setAttribute('width', w); rect.setAttribute('height', h);
    rect.setAttribute('rx', '4');
    rect.setAttribute('fill', '#ffffff');
    rect.setAttribute('stroke', '#37474f');
    rect.setAttribute('stroke-width', '1.5');
    rect.setAttribute('data-key-label', '1');
    svg.appendChild(rect);
    const lx = x + w / 2 + 2;
    const ly = y + 6;
    const letter = document.createElementNS(NS, 'text');
    letter.setAttribute('x', lx); letter.setAttribute('y', ly);
    letter.setAttribute('text-anchor', 'middle');
    letter.setAttribute('font-size', '18');
    letter.setAttribute('font-weight', 'bold');
    letter.setAttribute('fill', '#1a1a1a');
    letter.textContent = key.letter;
    svg.appendChild(letter);
    if (key.acc) {
        const acc = document.createElementNS(NS, 'text');
        acc.setAttribute('x', lx - 9); acc.setAttribute('y', ly - 12);
        acc.setAttribute('text-anchor', 'middle');
        acc.setAttribute('font-size', '13');
        acc.setAttribute('fill', '#1a1a1a');
        acc.textContent = key.acc;
        svg.appendChild(acc);
    }
}
function hwDrawChordLabels() {
    const svg = hwState.ui.svg; if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    hwState.measures.forEach((measure, mi) => {
        measure.chordLabels.forEach(lbl => {
            const g = hwState.ui.measureGeom[mi]; if (!g) return;
            const idx = Math.round(lbl.beat * 4);
            const x = g.beatXs[Math.min(idx, g.beatXs.length - 1)];
            const spec = HW_INV_OPTIONS.find(o => o.id === lbl.inv) || HW_INV_OPTIONS[0];
            const hasDigit = spec.figures.length > 0;
            const lx = x - (hasDigit ? 5 : 0);
            const t = document.createElementNS(NS, 'text');
            t.setAttribute('x', lx); t.setAttribute('y', g.chordY + 5);
            t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '15'); t.setAttribute('font-weight', 'bold'); t.setAttribute('fill', '#111');
            t.textContent = lbl.func;
            svg.appendChild(t);
            if (hasDigit) {
                const dx = lx + 6;
                spec.figures.forEach(([num, pos]) => {
                    const n = document.createElementNS(NS, 'text');
                    n.setAttribute('x', dx); n.setAttribute('y', pos === 'sup' ? g.chordY - 6 : g.chordY + 9);
                    n.setAttribute('text-anchor', 'middle'); n.setAttribute('font-size', '11'); n.setAttribute('fill', '#111');
                    n.textContent = num;
                    svg.appendChild(n);
                });
            }
        });
    });
}
function hwDrawCheckResults() {
    const svg = hwState.ui.svg; if (!svg || !hwState.checkResults) return;
    const NS = 'http://www.w3.org/2000/svg';
    hwState.checkResults.forEach(r => {
        const g = hwState.ui.measureGeom[r.m]; if (!g) return;
        const idx = Math.round(r.beat * 4);
        const x = g.beatXs[Math.min(idx, g.beatXs.length - 1)];
        const t = document.createElementNS(NS, 'text');
        t.setAttribute('x', x); t.setAttribute('y', g.chordY + 22);
        t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '16'); t.setAttribute('font-weight', 'bold');
        t.setAttribute('fill', r.ok ? '#2e7d32' : '#c62828');
        t.textContent = r.ok ? '✓' : '✗';
        // （逐和弦分数已在 hwCheckChord 限制在 0~5）
        svg.appendChild(t);
    });
}
// 自适应吸附：按该小节四声部里已存在音符的最小时值确定点击吸附单位（4/2/1/0.5 拍）
function hwSnapUnitForMeasure(mi) {
    let minBeats = Infinity;
    HW_VOICES.forEach(v => {
        const arr = (hwState.measures[mi] && hwState.measures[mi].voices && hwState.measures[mi].voices[v]) || [];
        arr.forEach(nt => {
            const d = HW_DUR_BEATS[nt.dur];
            if (d && d > 0 && d < minBeats) minBeats = d;
        });
    });
    if (!isFinite(minBeats) || minBeats <= 0) return 0.5;
    if (minBeats >= 4) return 4;
    if (minBeats >= 2) return 2;
    if (minBeats >= 1) return 1;
    if (minBeats >= 0.5) return 0.5;
    return 0.25;
}
function hwSnapBeat(mi, rawBeat) {
    const unit = hwSnapUnitForMeasure(mi);
    return Math.round(rawBeat / unit) * unit;
}
function hwNearestIdx(xs, x) { let idx = 0, min = Infinity; xs.forEach((v, i) => { const d = Math.abs(v - x); if (d < min) { min = d; idx = i; } }); return idx; }
function hwLocate(x, y) {
    const sys = hwState.ui.systems.find(s => y >= s.y1 && y <= s.y2);
    if (!sys) return null;
    let mi = null;
    for (const m of sys.measures) { const g = hwState.ui.measureGeom[m]; if (g && x >= g.x1 && x <= g.x2) { mi = m; break; } }
    if (mi == null) return null;
    const g = hwState.ui.measureGeom[mi];
    const idx = hwNearestIdx(g.beatXs, x);
    return { type: 'beat', measure: mi, beat: hwSnapBeat(mi, idx * 0.25) };
}
function hwUpdateStatus() {
    let caret = '未选择';
    if (hwState.caret) caret = '第' + (hwState.caret.m + 1) + '小节 第' + (Math.floor(hwState.caret.beat) + 1) + '拍';
    const tie = hwState.tieStart ? '（连线起点已选）' : '';
    const effDur = hwEffectiveDuration();
    const dotHint = hwState.dotPending ? '（附点已待用，点琴键生效一次）' : '';
    const modeNames = { note: '音符', rest: '休止', erase: '橡皮', tie: '连线（依次点两个同音高音符）', label: '标记', select: '选择' };
    hwSetStatus('声部：' + HW_VOICE_NAMES[hwState.currentVoice] + (hwState.lockVoice ? '（' + HW_VOICE_NAMES[hwState.lockVoice] + '旋律已锁定）' : '') + ' ｜ 时值：' + (HW_DUR_LABEL[effDur] || effDur) + dotHint + ' ｜ 模式：' + (modeNames[hwState.mode] || hwState.mode) + ' ｜ 光标：' + caret + tie);
}
function hwToggleTie(voice, m1, b1, m2, b2) {
    const idx = hwState.ties.findIndex(t => t.voice === voice && ((t.m1 === m1 && t.b1 === b1 && t.m2 === m2 && t.b2 === b2) || (t.m1 === m2 && t.b1 === b2 && t.m2 === m1 && t.b2 === b1)));
    if (idx >= 0) hwState.ties.splice(idx, 1);
    else hwState.ties.push({ voice: voice, m1: m1, b1: b1, m2: m2, b2: b2 });
}
function hwVoiceLocked(v) {
    return !!(hwState && hwState.lockVoice && v === hwState.lockVoice);
}
// 声部锁定提示 + 按钮 UI（配和声题由 MusicXML 自动填旋律时使用）
function hwSyncVoiceLockUI() {
    document.querySelectorAll('#homework-content .voice-btn').forEach(b => {
        const locked = hwVoiceLocked(b.dataset.voice);
        const base = b.textContent.replace(/\s*🔒/g, '');
        b.textContent = locked ? base + ' 🔒' : base;
        b.classList.toggle('locked', locked);
        b.disabled = locked;
    });
    if (typeof hwSyncVoiceFloat === 'function') hwSyncVoiceFloat();
}
// 切换声部（工具栏按钮与钢琴上方浮动按钮共用）；锁定声部（题目给出的旋律）不可选
function hwSetVoice(voice) {
    if (!hwState || !voice) return;
    if (hwVoiceLocked(voice)) {
        hwSetStatus('本题旋律声部已给出并锁定，请在 A / T / B 声部作答', true);
        return;
    }
    // 离开「标记」选项卡（点了声部按钮）时，自动切回输入音符模式
    if (hwState.mode === 'label') hwSetMode('note');
    hwState.currentVoice = voice;
    hwState.tieStart = null;
    document.querySelectorAll('#homework-content .voice-btn').forEach(b => b.classList.toggle('active', b.dataset.voice === hwState.currentVoice));
    hwSyncVoiceFloat();
    hwUpdateStatus();
    hwMarkDraftDirty();
}
// 声部浮动按钮：只在「课后习题/答题」页且钢琴展开时出现，位置贴在钢琴上沿
function hwSyncVoiceFloat() {
    const bar = document.getElementById('hw-voice-float');
    const wrapper = document.getElementById('pianoScrollWrapper');
    const content = document.getElementById('homework-content');
    if (!bar || !wrapper || !content || !hwState) return;
    const learnPage = document.getElementById('learn-page');
    const visible = content.style.display !== 'none' && !!learnPage && learnPage.classList.contains('active');
    const pianoOpen = !wrapper.classList.contains('piano-hidden');
    bar.classList.toggle('show', visible && pianoOpen);
    bar.querySelectorAll('.vf-btn[data-voice]').forEach(b => {
        const v = b.dataset.voice;
        b.classList.toggle('active', v === hwState.currentVoice);
        const locked = hwVoiceLocked(v);
        b.classList.toggle('locked', locked);
        b.disabled = locked;
    });
    if (typeof hwSyncDurationUI === 'function') hwSyncDurationUI();
    if (typeof hwSyncModeUI === 'function') hwSyncModeUI();
}
function hwInsertNote(pitch) {
    if (!hwState.caret) { hwSetStatus('请先点击谱面选择拍位', true); return; }
    if (hwVoiceLocked(hwState.currentVoice)) { hwSetStatus('本题旋律声部已给出并锁定，请在 A / T / B 声部作答', true); return; }
    // 离开「标记」选项卡（点琴键输入音符）时，自动切回输入音符模式
    if (hwState.mode === 'label') hwSetMode('note');
    hwSnapshot();
    const v = hwState.currentVoice;
    const effDur = hwEffectiveDuration();
    const usedDot = effDur !== hwState.currentDuration;
    const segs = hwSplitDuration(hwState.caret.m, hwState.caret.beat, effDur);
    segs.forEach(seg => {
        hwEnsureMeasure(seg.m);
        const db = HW_DUR_BEATS[seg.dur];
        hwState.measures[seg.m].voices[v] = hwState.measures[seg.m].voices[v].filter(nt => !hwNoteOverlaps(nt, seg.beat, db));
    });
    segs.forEach(seg => { hwState.measures[seg.m].voices[v].push({ beat: seg.beat, dur: seg.dur, pitch: pitch, rest: false }); });
    for (let i = 0; i < segs.length - 1; i++) hwToggleTie(v, segs[i].m, segs[i].beat, segs[i + 1].m, segs[i + 1].beat);
    // 附点只触发一次：输入一个附点音后自动熄灭
    if (usedDot) { hwState.dotPending = false; hwSyncDurationUI(); }
    const last = segs[segs.length - 1];
    let nm = last.m, nb = last.beat + HW_DUR_BEATS[last.dur];
    if (nb >= hwMeasureBeats()) { nm++; nb = 0; }
    if (nm >= hwState.measures.length) hwState.caret = null;
    else hwState.caret = { m: nm, beat: nb };
    hwRender();
}
function hwInsertRestAt(m, beat) {
    if (hwVoiceLocked(hwState.currentVoice)) { hwSetStatus('本题旋律声部已给出并锁定，请在 A / T / B 声部作答', true); return; }
    hwSnapshot();
    const v = hwState.currentVoice;
    const effDur = hwEffectiveDuration();
    const usedDot = effDur !== hwState.currentDuration;
    const segs = hwSplitDuration(m, beat, effDur);
    segs.forEach(seg => {
        hwEnsureMeasure(seg.m);
        const db = HW_DUR_BEATS[seg.dur];
        hwState.measures[seg.m].voices[v] = hwState.measures[seg.m].voices[v].filter(nt => !hwNoteOverlaps(nt, seg.beat, db));
        hwState.measures[seg.m].voices[v].push({ beat: seg.beat, dur: seg.dur, rest: true });
    });
    // 附点只触发一次：输入一个附点休止符后自动熄灭
    if (usedDot) { hwState.dotPending = false; hwSyncDurationUI(); }
    const last = segs[segs.length - 1];
    let nm = last.m, nb = last.beat + HW_DUR_BEATS[last.dur];
    if (nb >= hwMeasureBeats()) { nm++; nb = 0; }
    if (nm >= hwState.measures.length) hwState.caret = null;
    else hwState.caret = { m: nm, beat: nb };
    hwRender();
}
// 快捷栏「休」键：在当前光标（虚线）位置按当前声部/时值插入休止符
function hwInsertRestAtCaret() {
    if (!hwState) return;
    if (!hwState.caret) { hwSetStatus('请先点击谱面选择拍位（虚线位置），再点「休」', true); return; }
    // 离开「标记」选项卡（点了「休」按钮）时，自动切回输入音符模式
    if (hwState.mode === 'label') hwSetMode('note');
    hwInsertRestAt(hwState.caret.m, hwState.caret.beat);
}
function hwDeleteNoteAt(m, beat) {
    if (hwVoiceLocked(hwState.currentVoice)) { hwSetStatus('本题旋律声部已给出并锁定，不能删除', true); return; }
    hwSnapshot();
    const v = hwState.currentVoice;
    hwState.measures[m].voices[v] = hwState.measures[m].voices[v].filter(nt => { const s = hwNoteSpan(nt); return !(s[0] <= beat && beat < s[1]); });
    hwRender();
}
// 只擦和弦标记（不连带音符）：用于修改某和弦标记时，避免把低音一起删掉
function hwDeleteLabelAt(m, beat) {
    hwSnapshot();
    hwState.measures[m].chordLabels = hwState.measures[m].chordLabels.filter(l => l.beat !== beat);
    hwRender();
}
function hwHandleTieClick(m, beat) {
    const v = hwState.currentVoice;
    const nt = hwFindNoteAt(m, beat);
    if (!nt) { hwSetStatus('该拍位没有音符，无法连线', true); return; }
    if (!hwState.tieStart) { hwState.tieStart = { voice: v, m: m, beat: nt.beat }; hwSetStatus('连线起点已选，请再点一个同声部音符'); return; }
    if (hwState.tieStart.voice !== v) { hwSetStatus('连线两端必须在同一声部', true); hwState.tieStart = null; return; }
    const a = hwState.tieStart;
    const b = { voice: v, m: m, beat: nt.beat };
    let first = a, second = b;
    if (a.m > b.m || (a.m === b.m && a.beat > b.beat)) { first = b; second = a; }
    if (first.m === second.m && first.beat === second.beat) { hwState.tieStart = null; hwUpdateStatus(); return; }
    const nf = hwFindNoteAt(first.m, first.beat);
    const ns = hwFindNoteAt(second.m, second.beat);
    if (nf && ns && nf.pitch !== ns.pitch) { hwSetStatus('延音线两端需同音高', true); hwState.tieStart = null; return; }
    hwSnapshot();
    hwToggleTie(v, first.m, first.beat, second.m, second.beat);
    hwState.tieStart = null;
    hwRender();
}
function hwPlaceChordLabel(m, beat) {
    hwSnapshot();
    hwEnsureMeasure(m);
    const func = hwState.chordFunc;
    const inv = (func === 'K') ? '64' : hwState.chordInv;
    hwState.measures[m].chordLabels = hwState.measures[m].chordLabels.filter(l => l.beat !== beat);
    hwState.measures[m].chordLabels.push({ beat: beat, func: func, inv: inv });
    hwRender();
}
function hwUndo() {
    if (!hwState.undoStack.length) { hwSetStatus('没有可撤销的操作', true); return; }
    const snap = hwState.undoStack.pop();
    hwState.measures = snap.measures;
    hwState.ties = snap.ties;
    hwState.caret = null; hwState.tieStart = null;
    hwMarkDraftDirty();
    hwRender();
}
function hwClearAll() {
    if (!confirm('确定清空当前课后习题吗？')) return;
    hwClearCurrentDraft();
    hwResetState();
    hwBuildKeySelect();
    hwBuildFuncButtons();
    hwBuildInvButtons();
    hwRender();
}
function hwAddMeasure() { hwSnapshot(); hwState.measures.push(hwNewMeasure()); hwRender(); }
function hwDeleteMeasure() {
    if (hwState.measures.length <= 1) { hwSetStatus('至少保留一个小节', true); return; }
    hwSnapshot();
    const removed = hwState.measures.length - 1;
    hwState.measures.pop();
    hwState.ties = hwState.ties.filter(t => t.m1 !== removed && t.m2 !== removed);
    hwState.manualBreaks.delete(removed);
    if (hwState.caret && hwState.caret.m >= hwState.measures.length) hwState.caret = null;
    hwRender();
}
function hwKeyTonicPc() {
    const k = HW_KEY_OPTIONS[hwState.keyIndex];
    const semis = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
    const base = semis[k.letter.toLowerCase()];
    const alt = k.acc === '♯' ? 1 : (k.acc === '♭' ? -1 : 0);
    return ((base + alt) % 12 + 12) % 12;
}
function hwVoiceNoteAt(m, beat, voice) {
    const list = hwState.measures[m].voices[voice];
    return list.find(nt => { if (nt.rest) return false; const s = hwNoteSpan(nt); return s[0] <= beat && beat < s[1]; }) || null;
}
function hwChordFromBeat(m, beat) {
    const notes = HW_VOICES.map(v => hwVoiceNoteAt(m, beat, v));
    if (notes.some(n => !n)) return { missing: true };
    const parsed = notes.map(n => hwParsePitch(n.pitch));
    if (parsed.some(p => !p)) return { missing: true };
    return { missing: false, notes, parsed };
}
function hwIdentifyChord(parsed) {
    const unique = [...new Set(parsed.map(p => p.pc))].sort((a, b) => a - b);
    const has = pc => unique.includes(((pc % 12) + 12) % 12);
    if (unique.length === 3) {
        for (const r of unique) {
            if (has(r + 4) && has(r + 7)) return { kind: 'triad', root: ((r % 12) + 12) % 12, quality: 'major' };
            if (has(r + 3) && has(r + 7)) return { kind: 'triad', root: ((r % 12) + 12) % 12, quality: 'minor' };
            if (has(r + 3) && has(r + 6)) return { kind: 'triad', root: ((r % 12) + 12) % 12, quality: 'dim' };
        }
        return { kind: null, root: null, quality: null };
    }
    if (unique.length === 4) {
        const patterns = [
            { q: 'dom7', iv: [0, 4, 7, 10] }, { q: 'maj7', iv: [0, 4, 7, 11] },
            { q: 'min7', iv: [0, 3, 7, 10] }, { q: 'halfdim7', iv: [0, 3, 6, 10] }, { q: 'dim7', iv: [0, 3, 6, 9] }
        ];
        for (const r of unique) for (const p of patterns) if (p.iv.every(x => has(r + x))) return { kind: 'seventh', root: ((r % 12) + 12) % 12, quality: p.q };
        return { kind: null, root: null, quality: null };
    }
    return { kind: null, root: null, quality: null };
}
function hwFuncRootPc(func) { const tonic = hwKeyTonicPc(); if (func === 'S' || func === 's') return ((tonic + 5) % 12 + 12) % 12; if (func === 'D') return ((tonic + 7) % 12 + 12) % 12; return tonic; }
function hwFuncQuality(func) { if (func === 'D') return 'major'; return HW_KEY_OPTIONS[hwState.keyIndex].major ? 'major' : 'minor'; }
function hwExpectedBassPc(func, inv) {
    const root = hwFuncRootPc(func); const q = hwFuncQuality(func);
    const pc = x => ((x % 12) + 12) % 12;
    const third = root + (q === 'minor' ? 3 : 4); const fifth = root + 7; const seventh = root + 10;
    switch (inv) {
        case 'none': return pc(root);
        case '6': return pc(third);
        case '64': return pc(fifth);
        case '7': return pc(root);
        case '56': return pc(third);
        case '34': return pc(fifth);
        case '2': return pc(seventh);
        default: return null;
    }
}
function hwCheckLabelMatch(lbl, info) {
    if (!info.func) return false;
    if (lbl.func === 'K') return (info.func === 'T' || info.func === 't') && info.inv === '64';
    return lbl.func === info.func && lbl.inv === info.inv;
}
// 连接题：学生标记与题干要求的和弦功能/转位是否一致
function hwLabelMatchesExpected(lbl, exp) {
    if (!lbl || !exp) return false;
    const inv = lbl.inv || 'none';
    const expInv = exp.inv || 'none';
    if (exp.func === 'K') return lbl.func === 'K' && inv === '64';
    return lbl.func === exp.func && inv === expInv;
}
// 连接题：题干要求的排列法 / 单复音程等写作规则的提示性扣分
function hwChordTonesPcs(ident) {
    const root = ident.root;
    const minorThird = ['minor', 'dim', 'min7', 'halfdim7', 'dim7'].includes(ident.quality);
    const dimFifth = ['dim', 'halfdim7', 'dim7'].includes(ident.quality);
    const third = ((root + (minorThird ? 3 : 4)) % 12 + 12) % 12;
    const fifth = ((root + (dimFifth ? 6 : 7)) % 12 + 12) % 12;
    return [root, third, fifth];
}
function hwSkipsChordTone(hi, lo, tones) {
    if (!(hi > lo)) return false;
    for (let midi = Math.ceil(lo); midi < hi; midi++) {
        if (tones.indexOf(((midi % 12) + 12) % 12) >= 0) return true;
    }
    return false;
}
function hwApplyChordRules(results, rules) {
    if (!Array.isArray(rules) || !rules.length) return;
    results.forEach((res, i) => {
        const rule = rules[i];
        if (!res || res.missingLabel || !rule || (!rule.arrangement && !rule.tbInterval)) return;
        const chord = hwChordFromBeat(res.m, res.beat);
        if (chord.missing) return;
        const ident = hwIdentifyChord(chord.parsed);
        if (!ident || ident.root == null) return;
        const S = chord.parsed[0].midi, A = chord.parsed[1].midi, T = chord.parsed[2].midi, B = chord.parsed[3].midi;
        const addErr = (msg, v) => {
            if (!res.errors) res.errors = [];
            if (res.errors.indexOf(msg) < 0) res.errors.push(msg);
            if (res.parts && (v === 'A' || v === 'T' || v === 'B')) res.parts[v] = 0;
        };
        if (rule.arrangement === 'close') {
            const tones = hwChordTonesPcs(ident);
            if (hwSkipsChordTone(S, A, tones) || hwSkipsChordTone(A, T, tones)) addErr('密集排列不应跳过和弦音', 'A');
        } else if (rule.arrangement === 'open') {
            const tones = hwChordTonesPcs(ident);
            if (!hwSkipsChordTone(S, A, tones) && !hwSkipsChordTone(A, T, tones)) addErr('开放排列应跳过和弦音（当前为密集排列）', 'A');
        }
        if (rule.tbInterval === 'simple' && (T - B) > 12) addErr('此处应为单音程（T 与 B 不超过八度）', 'B');
        else if (rule.tbInterval === 'compound' && (T - B) <= 12) addErr('此处应为复音程（T 与 B 超过八度）', 'B');
        if (res.parts) res.score = Math.round((res.parts.A + res.parts.T + res.parts.B + res.parts.label) * 1.25 * 100) / 100;
        res.ok = !(res.errors && res.errors.length);
    });
}
function hwDoubledPc(parsed) {
    const counts = {};
    parsed.forEach(p => { counts[p.pc] = (counts[p.pc] || 0) + 1; });
    for (const k of Object.keys(counts)) if (counts[k] >= 2) return parseInt(k, 10);
    return null;
}
function hwIntervalCategory(a, b) {
    const diff = Math.abs(a - b);
    if (diff === 0) return 'unison';
    const mod = ((diff % 12) + 12) % 12;
    if (mod === 7) return 'p5';
    if (mod === 0) return 'octave';
    return null;
}
function hwCheckChord(m, lbl) {
    const errors = [];
    const zeroParts = () => ({ A: 0, T: 0, B: 0, label: 0 });
    const chord = hwChordFromBeat(m, lbl.beat);
    if (chord.missing) {
        errors.push('该拍位四声部不完整');
        return { m, beat: lbl.beat, ok: false, errors, parts: zeroParts(), score: 0 };
    }
    const parsed = chord.parsed;
    const ident = hwIdentifyChord(parsed);
    if (ident.root == null) {
        errors.push('无法识别为和弦');
        return { m, beat: lbl.beat, ok: false, errors, parts: zeroParts(), score: 0 };
    }
    const tonic = hwKeyTonicPc();
    const deg = ((ident.root - tonic) % 12 + 12) % 12;
    const majorKey = HW_KEY_OPTIONS[hwState.keyIndex].major;
    let actualFunc = null;
    if (deg === 0) actualFunc = majorKey ? 'T' : 't';
    else if (deg === 5) actualFunc = majorKey ? 'S' : 's';
    else if (deg === 7) actualFunc = 'D';
    const minorThird = ['minor', 'dim', 'min7', 'halfdim7', 'dim7'].includes(ident.quality);
    const dimFifth = ['dim', 'halfdim7', 'dim7'].includes(ident.quality);
    const third = ((ident.root + (minorThird ? 3 : 4)) % 12 + 12) % 12;
    const fifth = ((ident.root + (dimFifth ? 6 : 7)) % 12 + 12) % 12;
    let seventh = null;
    if (ident.kind === 'seventh') {
        if (ident.quality === 'maj7') seventh = ((ident.root + 11) % 12 + 12) % 12;
        else if (ident.quality === 'dim7') seventh = ((ident.root + 9) % 12 + 12) % 12;
        else seventh = ((ident.root + 10) % 12 + 12) % 12;
    }
    const bass = parsed.reduce((a, p) => (p.midi < a.midi ? p : a));
    let actualInv = null;
    if (ident.kind === 'triad') {
        if (bass.pc === ident.root) actualInv = 'none';
        else if (bass.pc === third) actualInv = '6';
        else if (bass.pc === fifth) actualInv = '64';
    } else {
        if (bass.pc === ident.root) actualInv = '7';
        else if (bass.pc === third) actualInv = '56';
        else if (bass.pc === fifth) actualInv = '34';
        else if (bass.pc === seventh) actualInv = '2';
    }
    const info = { func: actualFunc, inv: actualInv, third, fifth };
    const [S, A, T, B] = parsed.map(p => p.midi);
    const voiceNames = ['S', 'A', 'T', 'B'];
    const pcs = voiceNames.map((v, i) => parsed[i].pc);
    // 每个和弦由第 2、3、4 声部音（A/T/B）及和弦标记 4 项平分分值（原位旋律声部 S 是题目给定，不计分）
    const parts = { A: 1, T: 1, B: 1, label: 0 };
    const failVoice = v => { if (v === 'A' || v === 'T' || v === 'B') parts[v] = 0; };
    // 声部交错（同拍位上下声部高低颠倒）
    if (S < A) { errors.push('声部交错（女低高于女高）'); failVoice('A'); }
    if (A < T) { errors.push('声部交错（男高高于女低）'); failVoice('T'); }
    if (T < B) { errors.push('声部交错（男低高于男高）'); failVoice('B'); }
    // 声部间距
    if (S - A > 12) { errors.push('高音-中音＞八度'); failVoice('A'); }
    if (A - T > 12) { errors.push('中音-次中音＞八度'); failVoice('T'); }
    if (T - B > 24) { errors.push('次中音-低音＞两个八度'); failVoice('B'); }
    // 低音与和弦标记相符
    const expectedBass = hwExpectedBassPc(lbl.func, lbl.inv);
    if (expectedBass != null && bass.pc !== expectedBass) { errors.push('低音错'); failVoice('B'); }
    if (hwCheckLabelMatch(lbl, info)) parts.label = 1;
    else errors.push('标记与和弦不符');
    // 重复音规则：定位重复音所在声部，只扣该声部的份额
    const bassIdx = parsed.reduce((mi, p, i) => p.midi < parsed[mi].midi ? i : mi, 0);
    const dupVoiceWithPc = pc => {
        const cands = voiceNames.map((v, i) => ({ v, i })).filter(o => o.i !== bassIdx && pcs[o.i] === pc);
        const scored = cands.find(o => o.v !== 'S');
        if (scored) return scored.v;
        return cands.length ? cands[0].v : null;
    };
    const doubled = hwDoubledPc(parsed);
    if (ident.kind === 'triad' && doubled != null) {
        const leading = ((tonic + 11) % 12 + 12) % 12;
        if (info.inv === '6' && doubled === info.third) {
            errors.push('六和弦重复了三音');
            failVoice(dupVoiceWithPc(doubled) || 'A');
        }
        if (info.inv === '64' && doubled !== info.fifth) {
            errors.push('四六和弦应重复五音');
            failVoice(dupVoiceWithPc(doubled) || 'A');
        }
        if (info.inv === 'none' && doubled === leading) {
            errors.push('重复了导音');
            failVoice(dupVoiceWithPc(doubled) || 'A');
        }
    }
    const score = Math.round((parts.A + parts.T + parts.B + parts.label) * 1.25 * 100) / 100;
    return { m, beat: lbl.beat, ok: errors.length === 0, errors, parts, score };
}
// 和弦 4 项（A/T/B 声部音 + 和弦标记）得分比例（0~1），兼容旧版只有 score 的记录
function hwChordPartsRatio(r) {
    if (r && r.parts) {
        const p = r.parts;
        const sum = (Number(p.A) || 0) + (Number(p.T) || 0) + (Number(p.B) || 0) + (Number(p.label) || 0);
        return Math.max(0, Math.min(1, sum / 4));
    }
    return Math.max(0, Math.min(1, (Number(r && r.score) || 0) / 5));
}
function hwFmtScore(n) { return String(Math.round((Number(n) || 0) * 100) / 100); }
function hwPartsFlagText(r) {
    if (!r || !r.parts) return '';
    const p = r.parts;
    return ' [A' + (p.A ? '✓' : '✗') + ' T' + (p.T ? '✓' : '✗') + ' B' + (p.B ? '✓' : '✗') + ' 标记' + (p.label ? '✓' : '✗') + ']';
}
// ==================== 配和声题：必答和弦位 + 长音拆分扩展和弦位 ====================
// 必答位：锁定旋律声部中每个非休止音符的起拍位置（不区分弱起，全部强制配和弦）
function hwHarmonizeRequiredSlots() {
    const lock = (hwState && hwState.lockVoice) || null;
    if (!lock) return [];
    const slots = [];
    const seen = new Set();
    hwState.measures.forEach((measure, mi) => {
        const notes = ((measure.voices && measure.voices[lock]) || []).slice()
            .sort((a, b) => (Number(a.beat) || 0) - (Number(b.beat) || 0));
        notes.forEach(nt => {
            if (!nt || nt.rest) return;
            const hasPitch = !!nt.pitch || (Array.isArray(nt.pitches) && nt.pitches.length);
            if (!hasPitch) return;
            const beat = Number(nt.beat) || 0;
            const key = mi + ':' + Math.round(beat * 100);
            if (seen.has(key)) return;
            seen.add(key);
            slots.push({ m: mi, beat: beat, gridBeat: Math.round(beat * 4) / 4 });
        });
    });
    return slots.sort((a, b) => (a.m - b.m) || (a.beat - b.beat));
}
// 锁定旋律声部每个音的发声区间（用于判断“长音内的扩展和弦标记”）
function hwMelodyNoteSpans() {
    const lock = (hwState && hwState.lockVoice) || null;
    const spans = {};
    if (!lock) return spans;
    hwState.measures.forEach((measure, mi) => {
        spans[mi] = [];
        ((measure.voices && measure.voices[lock]) || []).forEach(nt => {
            if (!nt || nt.rest) return;
            const hasPitch = !!nt.pitch || (Array.isArray(nt.pitches) && nt.pitches.length);
            if (!hasPitch) return;
            const start = Number(nt.beat) || 0;
            const dur = (typeof HW_DUR_BEATS !== 'undefined' && HW_DUR_BEATS[nt.dur]) || 1;
            spans[mi].push({ start: start, end: start + dur });
        });
    });
    return spans;
}
function hwMissingLabelResult(slot) {
    return {
        m: slot.m, beat: slot.beat, ok: false, required: true, missingLabel: true,
        errors: ['缺少和弦标记（该音必须配和弦）'],
        parts: { A: 0, T: 0, B: 0, label: 0 }, score: 0
    };
}
function hwHarmonizeCrashResult(m, beat, e) {
    return {
        m: m, beat: beat, ok: false,
        errors: ['检查出错：' + (e && e.message ? e.message : '')],
        parts: { A: 0, T: 0, B: 0, label: 0 }, score: 0
    };
}
// 生成配和声题检查列表：每个必答位一条（缺标记补 0 分条目）；长音内部额外标记作为“扩展和弦”正常计分；
// 落在休止符/无旋律音位置上的标记记入 ignoredCount，不计分。
function hwBuildHarmonizeCheckList() {
    const slots = hwHarmonizeRequiredSlots();
    const spans = hwMelodyNoteSpans();
    const labelsByMeasure = {};
    hwState.measures.forEach((measure, mi) => {
        const arr = ((measure.chordLabels || [])).slice()
            .sort((a, b) => (Number(a.beat) || 0) - (Number(b.beat) || 0));
        labelsByMeasure[mi] = arr.map(lbl => ({ lbl: lbl, beat: Number(lbl.beat) || 0, used: false }));
    });
    const results = [];
    let optionalCount = 0, ignoredCount = 0;
    // 必答位：按锁定旋律每个音的起拍匹配学生标记
    slots.forEach(slot => {
        const bucket = labelsByMeasure[slot.m] || [];
        let bestIdx = -1, bestDiff = Infinity;
        bucket.forEach((item, idx) => {
            if (item.used) return;
            const d = Math.abs(item.beat - slot.gridBeat);
            if (d < bestDiff) { bestDiff = d; bestIdx = idx; }
        });
        if (bestIdx >= 0 && bestDiff <= 0.13) {
            const item = bucket[bestIdx];
            item.used = true;
            const lbl = Object.assign({}, item.lbl, { beat: slot.beat });
            let res;
            try { res = hwCheckChord(slot.m, lbl); } catch (e) { res = hwHarmonizeCrashResult(slot.m, slot.beat, e); }
            res.required = true;
            results.push(res);
        } else {
            results.push(hwMissingLabelResult(slot));
        }
    });
    // 其余未使用的标记：位于长时值旋律音持续期间内 → 扩展和弦计分；否则忽略并提示
    Object.keys(labelsByMeasure).forEach(miStr => {
        const mi = Number(miStr);
        const bucket = labelsByMeasure[mi] || [];
        bucket.forEach(item => {
            if (item.used) return;
            const b = item.beat;
            const inSpan = (spans[mi] || []).some(sp => b > sp.start + 0.01 && b < sp.end - 0.01);
            if (!inSpan) { ignoredCount++; return; }
            let res;
            try { res = hwCheckChord(mi, item.lbl); } catch (e) { res = hwHarmonizeCrashResult(mi, b, e); }
            res.required = false;
            res.optional = true;
            optionalCount++;
            results.push(res);
        });
    });
    results.sort((a, b) => (a.m - b.m) || ((Number(a.beat) || 0) - (Number(b.beat) || 0)));
    return { results, requiredCount: slots.length, optionalCount, ignoredCount };
}

// 统一算分：作业每题每和弦 5 分；考试配和声题按「总分 - 调性2分」÷ 和弦数，每和弦再由 A/T/B/标记 4 项平分
function hwScoreBreakdown(results) {
    const list = (results || []).filter(Boolean).slice()
        .sort((a, b) => (a.m - b.m) || ((a.beat || 0) - (b.beat || 0)));
    const quizCfg = (typeof window.__hwQuizCheck === 'object' && window.__hwQuizCheck) ? window.__hwQuizCheck : null;
    if (quizCfg && quizCfg.type === 'harmonize' && Number(quizCfg.fullScore) > 0) {
        const full = Number(quizCfg.fullScore) || 0;
        const keyPoints = Math.max(0, Number(quizCfg.keyPoints) || 0);
        const chordCount = list.length || 1;
        const chordPool = Math.max(0, full - keyPoints);
        const perChord = chordPool / chordCount;
        const keyGot = (keyPoints > 0 && hwState && hwState.keySet !== false && hwState.keyIndex === quizCfg.expectedKey) ? keyPoints : 0;
        const chords = list.map(r => ({
            r: r,
            loc: '第' + (r.m + 1) + '小节 第' + (Math.floor(r.beat) + 1) + '拍',
            got: perChord * hwChordPartsRatio(r)
        }));
        const reqCount = list.filter(r => r.required !== false).length;
        const optCount = list.filter(r => r.optional).length;
        const metaIgnored = (hwState && hwState.harmonizeCheckMeta && typeof hwState.harmonizeCheckMeta.ignoredCount === 'number') ? hwState.harmonizeCheckMeta.ignoredCount : 0;
        const total = Math.max(0, Math.min(full, Math.round((keyGot + chords.reduce((s, c) => s + c.got, 0)) * 100) / 100));
        return { quiz: true, mode: 'harmonize', total, full, keyPoints, keyGot, chordCount, requiredCount: reqCount, optionalCount: optCount, perChord, chords, ignored: metaIgnored };
    }
    if (quizCfg && typeof quizCfg.maxChords === 'number' && quizCfg.maxChords >= 0) {
        const shown = list.slice(0, quizCfg.maxChords);
        const ignored = list.length - shown.length;
        const chords = shown.map(r => ({
            r: r,
            loc: '第' + (r.m + 1) + '小节 第' + (Math.floor(r.beat) + 1) + '拍',
            got: Math.max(0, Math.min(5, Number(r.score) || 0))
        }));
        return {
            quiz: true, mode: quizCfg.type || 'link',
            total: chords.reduce((s, c) => s + c.got, 0),
            full: shown.length * 5,
            chords, ignored
        };
    }
    const chords = list.map(r => ({
        r: r,
        loc: '第' + (r.m + 1) + '小节 第' + (Math.floor(r.beat) + 1) + '拍',
        got: Math.max(0, Math.min(5, Number(r.score) || 0))
    }));
    return {
        quiz: false, total: chords.reduce((s, c) => s + c.got, 0),
        full: chords.length * 5, chords, ignored: 0
    };
}
function hwRunCheck() {
    const quizCfg = (typeof window.__hwQuizCheck === 'object' && window.__hwQuizCheck) ? window.__hwQuizCheck : null;
    const labeled = [];
    hwState.measures.forEach((measure, mi) => { measure.chordLabels.forEach(lbl => labeled.push({ m: mi, lbl })); });
    labeled.sort((a, b) => (a.m - b.m) || (a.lbl.beat - b.lbl.beat));
    let results = [];
    if (quizCfg && quizCfg.type === 'harmonize' && hwState.lockVoice) {
        // 配和声题：按锁定旋律的必答音位 + 长音内扩展和弦生成完整检查列表（缺标记也会补 0 分条目，保证分母固定）
        const built = hwBuildHarmonizeCheckList();
        results = built.results;
        hwState.harmonizeCheckMeta = {
            requiredCount: built.requiredCount,
            optionalCount: built.optionalCount,
            ignoredCount: built.ignoredCount
        };
        quizCfg.requiredChordCount = built.requiredCount;
        quizCfg.optionalChordCount = built.optionalCount;
        quizCfg.ignoredChordCount = built.ignoredCount;
    } else {
        hwState.harmonizeCheckMeta = null;
        results = labeled.map(item => {
            try {
                return hwCheckChord(item.m, item.lbl);
            } catch (e) {
                return { m: item.m, beat: item.lbl.beat, ok: false, errors: ['检查出错：' + (e && e.message ? e.message : '')], parts: { A: 0, T: 0, B: 0, label: 0 }, score: 0 };
            }
        });
        // 连接题：校验每个和弦是否符合题干要求的功能/转位（如应写终止四六却写了下属 → 该和弦 0 分）
        if (quizCfg && Array.isArray(quizCfg.expectedChords) && quizCfg.expectedChords.length) {
            results.forEach((res, i) => {
                const exp = quizCfg.expectedChords[i];
                if (!res || res.missingLabel || !exp) return;
                const lbl = labeled[i] && labeled[i].lbl;
                if (lbl && !hwLabelMatchesExpected(lbl, exp)) {
                    res.parts = { A: 0, T: 0, B: 0, label: 0 };
                    res.score = 0;
                    res.ok = false;
                    if (!res.errors) res.errors = [];
                    const expName = exp.label || (exp.func + (exp.inv === 'none' ? '' : exp.inv));
                    res.errors.push('和弦不符合题目要求（应为' + expName + '）');
                }
            });
        }
        hwApplyChordRules(results, quizCfg && quizCfg.chordRules);
    }
    const voiceNames = ['S', 'A', 'T', 'B'];
    const failVoiceInResult = (res, v) => {
        if (res && res.parts && (v === 'A' || v === 'T' || v === 'B')) res.parts[v] = 0;
    };
    const addConnError = (res, msg, voices) => {
        if (!res) return;
        if (!res.errors) res.errors = [];
        if (res.errors.indexOf(msg) < 0) res.errors.push(msg);
        (voices || []).forEach(v => failVoiceInResult(res, v));
    };
    const recompute = res => {
        if (!res) return;
        if (res.parts) res.score = Math.round((res.parts.A + res.parts.T + res.parts.B + res.parts.label) * 1.25 * 100) / 100;
        res.ok = !(res.errors && res.errors.length);
    };
    for (let i = 1; i < results.length; i++) {
        try {
            const prevR = results[i - 1], curR = results[i];
            if (!prevR || !curR || prevR.missingLabel || curR.missingLabel) { recompute(curR); continue; }
            const pChord = hwChordFromBeat(prevR.m, prevR.beat);
            const cChord = hwChordFromBeat(curR.m, curR.beat);
            if (pChord.missing || cChord.missing) { recompute(curR); continue; }
            const pv = pChord.parsed, cv = cChord.parsed;
            const motions = cv.map((p, idx) => p.midi - pv[idx].midi);
            const cur = curR;
            // 四部同向（四个声部全部同向移动，禁止）
            if (motions.every(d => d > 0) || motions.every(d => d < 0)) {
                addConnError(cur, '四部同向（禁止）', ['A', 'T', 'B']);
            }
            // 任意两声部之间：平行五/八度、反向五/八度
            const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
            pairs.forEach(([x, y]) => {
                const c1 = hwIntervalCategory(pv[x].midi, pv[y].midi);
                const c2 = hwIntervalCategory(cv[x].midi, cv[y].midi);
                if (!c1 || !c2) return;
                const fifthPair = (c1 === 'p5' && c2 === 'p5');
                const octavePair = ((c1 === 'octave' || c1 === 'unison') && (c2 === 'octave' || c2 === 'unison'));
                if (!fifthPair && !octavePair) return;
                const d1 = motions[x], d2 = motions[y];
                const sameDir = d1 !== 0 && d2 !== 0 && ((d1 > 0 && d2 > 0) || (d1 < 0 && d2 < 0));
                const oppDir = d1 !== 0 && d2 !== 0 && ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0));
                const failVoices = [voiceNames[x], voiceNames[y]].filter(v => v !== 'S');
                const names = voiceNames[x] + '与' + voiceNames[y] + '声部';
                if (sameDir) addConnError(cur, '平行' + (fifthPair ? '五' : '八') + '度（' + names + '）', failVoices);
                else if (oppDir) addConnError(cur, '反向' + (fifthPair ? '五' : '八') + '度（' + names + '）', failVoices);
            });
            // 声部超越：相邻声部超过前一个和弦中相邻声部的音高
            [[0, 1], [1, 2], [2, 3]].forEach(([u, l]) => {
                if (cv[l].midi > pv[u].midi) {
                    addConnError(cur, '声部超越（' + voiceNames[l] + '高于前' + voiceNames[u] + '）', [voiceNames[l], voiceNames[u]].filter(v => v !== 'S'));
                }
                if (cv[u].midi < pv[l].midi) {
                    addConnError(cur, '声部超越（' + voiceNames[u] + '低于前' + voiceNames[l] + '）', [voiceNames[u], voiceNames[l]].filter(v => v !== 'S'));
                }
            });
            // 隐伏五/八度：外声部同向进入五/八度，且高声部跳进
            const outerBefore = hwIntervalCategory(pv[0].midi, pv[3].midi);
            const outerAfter = hwIntervalCategory(cv[0].midi, cv[3].midi);
            const targetPerf = (outerAfter === 'p5' || outerAfter === 'octave' || outerAfter === 'unison');
            const prevPerf = (outerBefore === 'p5' || outerBefore === 'octave' || outerBefore === 'unison');
            const dS = motions[0], dB = motions[3];
            if (targetPerf && !prevPerf && dS !== 0 && dB !== 0 && ((dS > 0 && dB > 0) || (dS < 0 && dB < 0)) && Math.abs(dS) > 2) {
                addConnError(cur, '隐伏' + (outerAfter === 'p5' ? '五' : '八') + '度（外声部）', ['B']);
            }
        } catch (e) { /* 单个和弦的连接检测失败不影响整体 */ }
        recompute(results[i]);
    }
    hwState.checkResults = results;
    hwRender();
    hwShowCheckSummary(results);
    // 习题得分计入章节掌握度（每个小题单独记录百分制得分，取最高）
    if (appState.currentChapter) {
        const chapterId = appState.currentChapter.id;
        const prog = appState.chapterProgress[chapterId];
        if (prog) {
            if (!prog.scores) prog.scores = {};
            if (!prog.scores.homework || Array.isArray(prog.scores.homework)) prog.scores.homework = {};
            const total = results.reduce((sum, r) => sum + (r && r.score ? r.score : 0), 0);
            const full = results.length * 5;
            const percent = full ? Math.round(total / full * 100) : 0;
            const key = (typeof hwCurrentExerciseIndex === 'number' && hwCurrentExerciseIndex >= 0) ? hwCurrentExerciseIndex : 'all';
            prog.scores.homework[key] = Math.max(prog.scores.homework[key] || 0, percent);
            refreshChapterMastery(chapterId);
            saveProgress();
        }
    }
}
function hwShowCheckSummary(results) {
    const el = document.getElementById('hw-check-summary');
    if (!el) return;
    if (!results.length) { el.innerHTML = '<div>尚未放置和弦标记，无法检查。请先用「标记」模式点拍位放置 T/S/D。</div>'; return; }
    const b = hwScoreBreakdown(results);
    let header = '<div class="hw-score-total">总分：' + hwFmtScore(b.total) + ' / ' + hwFmtScore(b.full) + ' 分</div>';
    if (b.mode === 'harmonize') {
        const countText = (b.optionalCount > 0)
            ? ('必答和弦位 ' + b.requiredCount + ' 个 + 扩展和弦位 ' + b.optionalCount + ' 个 = ' + b.chordCount + ' 个和弦')
            : ('必答和弦位 ' + b.requiredCount + ' 个');
        header += '<div class="hw-score-sub">调式调性：' + hwFmtScore(b.keyGot) + ' / ' + hwFmtScore(b.keyPoints)
            + ' 分；' + countText + '，每个和弦 ' + hwFmtScore(b.perChord)
            + ' 分（A/T/B 声部音与和弦标记各占 1/4）</div>';
    }
    el.innerHTML = header + b.chords.map(c => {
        const r = c.r;
        if (!r) return '';
        const flags = hwPartsFlagText(r);
        const s = hwFmtScore(c.got);
        const optTag = r.optional ? '（扩展和弦）' : '';
        const mark = r.optional ? '＋' : (r.ok ? '✓' : '✗');
        if (r.ok) return '<div class="hw-ok">' + mark + ' ' + c.loc + optTag + '：正确' + flags + '（' + s + '分）</div>';
        return '<div class="hw-bad">' + mark + ' ' + c.loc + optTag + '：' + (r.errors || []).join('；') + flags + '（' + s + '分）</div>';
    }).join('') + (b.ignored > 0 ? '<div class="hw-bad">⚠ 有 ' + b.ignored + ' 个标记不在旋律音上（或落在休止符处），未计分</div>' : '');
}
let hwPlaybackAnimId = null;
let hwPlaybackCursorEl = null;
function hwPlayScore() {
    initAudio();
    const beatDur = 0.6;
    hwState.measures.forEach((measure, mi) => {
        HW_VOICES.forEach(v => {
            measure.voices[v].forEach(nt => {
                if (nt.rest) return;
                const app = hwVexToApp(nt.pitch);
                if (!app) return;
                const startMs = (mi * hwMeasureBeats() + nt.beat) * beatDur * 1000;
                const dur = Math.max(HW_DUR_BEATS[nt.dur] * beatDur * 0.9, 0.25);
                setTimeout(() => playPianoNote(app, dur, 0.9), startMs);
            });
        });
    });
    hwClearPlaybackCursor();
    const startTime = performance.now();
    const perMeasure = hwMeasureBeats();
    const tick = () => {
        const totalBeats = (performance.now() - startTime) / 1000 / beatDur;
        const m = Math.floor(totalBeats / perMeasure);
        const beat = totalBeats - m * perMeasure;
        if (m >= hwState.measures.length) { hwClearPlaybackCursor(); return; }
        hwUpdatePlaybackCursor(m, beat);
        hwPlaybackAnimId = requestAnimationFrame(tick);
    };
    hwPlaybackAnimId = requestAnimationFrame(tick);
}
function hwUpdatePlaybackCursor(m, beat) {
    const svg = hwState.ui.svg;
    const g = hwState.ui.measureGeom[m];
    if (!svg || !g) return;
    const idx = Math.min(Math.round(beat * 4), g.beatXs.length - 1);
    const x = g.beatXs[idx];
    if (!hwPlaybackCursorEl) {
        hwPlaybackCursorEl = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        hwPlaybackCursorEl.setAttribute('stroke', '#1565c0');
        hwPlaybackCursorEl.setAttribute('stroke-width', '2');
        svg.appendChild(hwPlaybackCursorEl);
    }
    hwPlaybackCursorEl.setAttribute('x1', x); hwPlaybackCursorEl.setAttribute('x2', x);
    hwPlaybackCursorEl.setAttribute('y1', g.sysTop); hwPlaybackCursorEl.setAttribute('y2', g.sysBottom);
}
function hwClearPlaybackCursor() {
    if (hwPlaybackAnimId) { cancelAnimationFrame(hwPlaybackAnimId); hwPlaybackAnimId = null; }
    if (hwPlaybackCursorEl && hwPlaybackCursorEl.parentNode) hwPlaybackCursorEl.parentNode.removeChild(hwPlaybackCursorEl);
    hwPlaybackCursorEl = null;
}
// canvas 文本自动折行（按像素宽度），返回绘制后的下一行 y
function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = String(text).split('');
    let line = '', ly = y;
    for (let i = 0; i < chars.length; i++) {
        const test = line + chars[i];
        if (ctx.measureText(test).width > maxWidth && line !== '') {
            ctx.fillText(line, x, ly);
            line = chars[i];
            ly += lineHeight;
        } else {
            line = test;
        }
    }
    if (line) ctx.fillText(line, x, ly);
    return ly + lineHeight;
}
// 当前练习题型名称
function practiceTypeLabel() {
    const s = appState.triadSession || appState.fourPartSession;
    if (!s) return '练习';
    const map = { listen: '听辨三和弦', build: '构建三和弦', arrange: '判断排列法', upper: '构建上方三声部', fourpart: '四部和声排列' };
    return map[s.type] || '练习';
}
function hwFormatDateTime(d) {
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
// 文件名用时间戳（年月日_时分），不含冒号等非法字符，方便在电脑/手机上识别与排序
function hwFileTimestamp(d) {
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '_' + p(d.getHours()) + p(d.getMinutes());
}
// 当前章节标题（去空格），用于导出文件名，如「02四部和声」
function hwChapterShortTitle() {
    return (appState.currentChapter ? appState.currentChapter.title : '').replace(/\s+/g, '');
}
// 从习题文本提取类型前缀（如「书面习题」「键盘习题」「口答习题」）
function hwExerciseTypeLabel(questionText) {
    const m = /^([^：:]+)[：:]/.exec(questionText || '');
    return m ? m[1].trim() : '习题';
}
// 导出图片：表头（姓名/调性/拍号/时间）用 canvas 绘制，谱面 SVG 转图片，合成 PNG 下载
function hwExportImage() {
    const svg = hwState && hwState.ui.svg;
    if (!svg) { hwSetStatus('导出失败：未找到乐谱', true); return; }
    const svgW = svg.width.baseVal.value || hwState.ui.width || 800;
    const svgH = svg.height.baseVal.value || 300;
    const pad = 24, scale = 2;
    const key = HW_KEY_OPTIONS[hwState.keyIndex];
    const keyName = key.letter + key.acc + (key.major ? ' 大调' : ' 小调');
    const ui = appState.userInfo || {};
    const chTitle = appState.currentChapter ? appState.currentChapter.title : '和声作业';
    const maxTextW = svgW - pad * 2;
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif';
    const qText = hwCurrentQuestion ? hwCurrentQuestion.replace(/\s+/g, ' ').trim() : '';
    const qLines = qText ? Math.max(1, Math.ceil(probe.measureText('题目：' + qText).width / maxTextW)) : 0;

    // —— 计分信息（若已点击「检查」）：得分 + 逐拍评价 ——
    const rawCheckResults = (hwState.checkResults || []).filter(Boolean);
    const scoreLines = [];
    if (rawCheckResults.length) {
        const b = hwScoreBreakdown(rawCheckResults);
        scoreLines.push('得分：' + hwFmtScore(b.total) + ' / ' + hwFmtScore(b.full) + ' 分');
        if (b.mode === 'harmonize') {
            scoreLines.push('调式调性：' + hwFmtScore(b.keyGot) + ' / ' + hwFmtScore(b.keyPoints) + ' 分；共 ' + b.chordCount
                + ' 个和弦，每个和弦 ' + hwFmtScore(b.perChord) + ' 分（A/T/B 与标记各 1/4）');
        }
        b.chords.forEach(c => {
            const r = c.r;
            if (!r) return;
            const flags = hwPartsFlagText(r);
            const s = hwFmtScore(c.got);
            if (r.ok) scoreLines.push('✓ ' + c.loc + '：正确' + flags + '（' + s + '分）');
            else scoreLines.push('✗ ' + c.loc + '：' + (r.errors || []).join('；') + flags + '（' + s + '分）');
        });
        if (b.ignored > 0) scoreLines.push('⚠ 另有 ' + b.ignored + ' 个多余和弦标记不计分');
    }

    const headH = 90 + qLines * 20 + scoreLines.length * 18;
    const canvasW = svgW + pad * 2;
    const canvasH = headH + svgH + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = canvasW * scale;
    canvas.height = canvasH * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.fillStyle = '#6a1b9a';
    ctx.font = 'bold 20px -apple-system,PingFang SC,Microsoft YaHei,sans-serif';
    ctx.fillText(chTitle + ' · 习题作业', pad, pad + 24);
    ctx.fillStyle = '#555';
    ctx.font = '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif';
    let ly = pad + 54;
    ctx.fillText('姓名：' + (ui.name || '—') + '    指导教师：' + (ui.teacher || '—') + '    班级：' + (ui.majorClass || '—'), pad, ly); ly += 20;
    if (qText) ly = wrapCanvasText(ctx, '题目：' + qText, pad, ly, maxTextW, 20);
    ctx.fillText('调式调性：' + keyName + '    拍号：' + hwState.timeSig + '    导出时间：' + hwFormatDateTime(new Date()), pad, ly); ly += 14;
    // 计分信息（得分 + 逐拍评价）
    if (scoreLines.length) {
        ctx.fillStyle = '#7b1fa2';
        scoreLines.forEach(line => { ctx.fillText(line, pad, ly); ly += 18; });
        ctx.fillStyle = '#555';
    }
    ctx.strokeStyle = '#7b1fa2'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(pad, ly); ctx.lineTo(canvasW - pad, ly); ctx.stroke();
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
        ctx.drawImage(img, pad, headH + 10, svgW, svgH);
        URL.revokeObjectURL(url);
        downloadCanvasPng(canvas, (hwChapterShortTitle() || '习题') + '_' + hwExerciseTypeLabel(hwCurrentQuestion) + '_' + hwFileTimestamp(new Date()), () => hwSetStatus('✅ 已导出图片'));
    };
    img.onerror = () => { hwSetStatus('导出图片失败', true); };
    img.src = url;
}
// 练习导出：把当前练习的谱面（高音谱表/大谱表）合成图片下载，供上传学习通
function practiceExportImage() {
    let svg = null;
    const fourpart = document.getElementById('fourpart-staff');
    const build = document.getElementById('triad-build-staff');
    if (fourpart && fourpart.style.display !== 'none') svg = fourpart.querySelector('svg');
    if (!svg && build && build.style.display !== 'none') svg = build.querySelector('svg');
    if (!svg) {
        // 无谱面题型（听辨三和弦 / 判断排列法等）：收集文字信息并导出文字卡片
        const _ui = appState.userInfo || {};
        const _chTitle = appState.currentChapter ? appState.currentChapter.title : '随堂练习';
        const _qEl = document.getElementById('practice-question');
        const _qText = _qEl ? (_qEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
        const _scoreEl = document.getElementById('practice-score');
        const _correctEl = document.getElementById('practice-correct');
        const _wrongEl = document.getElementById('practice-wrong');
        const _progressEl = document.getElementById('practice-progress');
        const _statsLine = '得分：' + (_scoreEl ? _scoreEl.textContent : '0') + '    正确：' + (_correctEl ? _correctEl.textContent : '0') + '    错误：' + (_wrongEl ? _wrongEl.textContent : '0') + '    进度：' + (_progressEl ? _progressEl.textContent : '0');
        const _fbEl = document.getElementById('practice-feedback');
        const _fbText = _fbEl ? (_fbEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
        exportPracticeTextCard(_chTitle, _ui, _statsLine, _qText, _fbText);
        return;
    }
    const svgW = svg.width.baseVal.value || 400;
    const svgH = svg.height.baseVal.value || 200;
    const pad = 24, scale = 2;
    const ui = appState.userInfo || {};
    const chTitle = appState.currentChapter ? appState.currentChapter.title : '随堂练习';
    const maxTextW = svgW - pad * 2;
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif';
    const qEl = document.getElementById('practice-question');
    const qText = qEl ? (qEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
    const qLines = qText ? Math.max(1, Math.ceil(probe.measureText('最后一题：' + qText).width / maxTextW)) : 0;
    const headH = 130 + qLines * 20;
    const canvasW = svgW + pad * 2;
    const canvasH = headH + svgH + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = canvasW * scale;
    canvas.height = canvasH * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.fillStyle = '#6a1b9a';
    ctx.font = 'bold 20px -apple-system,PingFang SC,Microsoft YaHei,sans-serif';
    ctx.fillText(chTitle + ' · ' + practiceTypeLabel(), pad, pad + 24);
    ctx.fillStyle = '#555';
    ctx.font = '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif';
    let ly = pad + 54;
    ctx.fillText('姓名：' + (ui.name || '—') + '    指导教师：' + (ui.teacher || '—') + '    班级：' + (ui.majorClass || '—'), pad, ly); ly += 20;
    // 记分板信息（得分/正确/错误/进度）
    const scoreEl = document.getElementById('practice-score');
    const correctEl = document.getElementById('practice-correct');
    const wrongEl = document.getElementById('practice-wrong');
    const progressEl = document.getElementById('practice-progress');
    ctx.fillText('得分：' + (scoreEl ? scoreEl.textContent : '0') + '    正确：' + (correctEl ? correctEl.textContent : '0') + '    错误：' + (wrongEl ? wrongEl.textContent : '0') + '    进度：' + (progressEl ? progressEl.textContent : '0'), pad, ly); ly += 20;
    ctx.fillText('导出时间：' + hwFormatDateTime(new Date()), pad, ly); ly += 20;
    if (qText) ly = wrapCanvasText(ctx, '最后一题：' + qText, pad, ly, maxTextW, 20);
    ctx.strokeStyle = '#7b1fa2'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(pad, ly); ctx.lineTo(canvasW - pad, ly); ctx.stroke();
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
        ctx.drawImage(img, pad, headH + 10, svgW, svgH);
        URL.revokeObjectURL(url);
        downloadCanvasPng(canvas, (hwChapterShortTitle() || '章节练习') + '_' + practiceTypeLabel() + '_' + hwFileTimestamp(new Date()));
    };
    img.onerror = () => { alert('导出图片失败'); };
    img.src = url;
}
// canvas 文本按像素折行，返回每一行（仅测量，不绘制）
function wrapLines(ctx, text, maxWidth) {
    const chars = String(text).split('');
    const lines = [];
    let line = '';
    for (let i = 0; i < chars.length; i++) {
        const test = line + chars[i];
        if (ctx.measureText(test).width > maxWidth && line !== '') {
            lines.push(line);
            line = chars[i];
        } else {
            line = test;
        }
    }
    if (line) lines.push(line);
    return lines;
}
// 导出图片右下角加水印（作者 + 时间），保护产权
function addExportWatermark(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const timeText = hwFormatDateTime(new Date());
    // 铺满整张图的斜向水印：和声学 + 时间，低透明度，难以被 AI 局部修改抹掉
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const tileText = '和声学 · ' + timeText;
    const tileFontSize = Math.max(18, Math.round(h * 0.03));
    ctx.font = 'bold ' + tileFontSize + 'px -apple-system, PingFang SC, Microsoft YaHei, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(123, 31, 162, 0.12)';
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-Math.PI / 6);
    const textW = ctx.measureText(tileText).width;
    const stepX = Math.ceil(textW) + 70;
    const stepY = Math.ceil(tileFontSize * 2.6) + 24;
    const diag = Math.sqrt(w * w + h * h);
    for (let y = -diag; y <= diag; y += stepY) {
        for (let x = -diag; x <= diag; x += stepX) {
            ctx.fillText(tileText, x, y);
        }
    }
    ctx.restore();
    // 右下角作者信息（保留，作为更醒目的版权落款）
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const authorText = '王向辉 · 内蒙古民族大学音乐学院 · ' + timeText;
    const fontSize = Math.max(14, Math.round(h * 0.016));
    ctx.fillStyle = 'rgba(123, 31, 162, 0.5)';
    ctx.font = 'bold ' + fontSize + 'px -apple-system, PingFang SC, Microsoft YaHei, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(authorText, w - 20, h - 16);
    ctx.restore();
}
// 检测是否处于内嵌浏览器（学习通/微信等 WebView）环境：这类环境对 a.download 支持不完整
function isWebViewEnv() {
    const ua = navigator.userAgent || '';
    if (/MicroMessenger/i.test(ua)) return true;        // 微信
    if (/chaoxing|SuperStar/i.test(ua)) return true;    // 学习通（超星）
    if (/wxwork|DingTalk/i.test(ua)) return true;       // 企业微信 / 钉钉
    if (/; wv\)/i.test(ua)) return true;                // Android WebView 通用标识
    return false;
}
// 内嵌浏览器环境：弹出图片预览，提示长按保存（正常浏览器仍走下载）
function showImagePreview(url) {
    const modal = document.getElementById('export-preview-modal');
    const img = document.getElementById('export-preview-img');
    if (!modal || !img) return;
    img.src = url;
    modal.style.display = 'flex';
}
// ==================== 华为 / 鸿蒙导出图片 ====================
// blob: URL 在华为 / 鸿蒙浏览器里无法下载或长按保存；改为把 Blob 写入 Service Worker 的
// 截图缓存，生成一个同源 https 的 /__screenshot/ 虚拟地址，交给下载器或长按保存。
const SCREENSHOT_SW_CACHE = 'harmony-screenshot-v1';
function isScreenshotServiceWorkerControlled() {
    return typeof navigator !== 'undefined'
        && 'serviceWorker' in navigator
        && !!navigator.serviceWorker
        && !!navigator.serviceWorker.controller;
}
function buildScreenshotVirtualUrl(fileName) {
    try {
        const base = String(fileName || 'screenshot.png').replace(/[^\w.\-]+/g, '_').replace(/\.(png|jpe?g)$/i, '');
        const rand = Math.random().toString(36).slice(2, 8);
        return new URL('__screenshot/' + Date.now() + '-' + rand + '-' + base + '.png', location.href).href;
    } catch (e) { return ''; }
}
function createScreenshotVirtualUrl(blob, fileName) {
    if (!blob || typeof caches === 'undefined' || typeof Response === 'undefined') return Promise.resolve('');
    if (!isScreenshotServiceWorkerControlled()) return Promise.resolve('');
    const href = buildScreenshotVirtualUrl(fileName);
    if (!href) return Promise.resolve('');
    return caches.open(SCREENSHOT_SW_CACHE).then(cache => {
        const clearOld = (typeof cache.keys === 'function')
            ? cache.keys().then(keys => Promise.all(keys.map(k => cache.delete(k)))).catch(() => { })
            : Promise.resolve();
        return clearOld
            .then(() => cache.put(href, new Response(blob, { headers: { 'Content-Type': blob.type || 'image/png' } })))
            .then(() => fetch(href).then(resp => {
                if (!resp || !resp.ok) return '';
                const ct = resp.headers ? (resp.headers.get('Content-Type') || '') : '';
                return ct.indexOf('image/') === 0 ? href : '';
            }).catch(() => ''));
    }).catch(() => '');
}
// 把绘制好的 canvas 下载为 PNG（baseName 不含扩展名，如「习题_20261011_1530」）
function downloadCanvasPng(canvas, baseName, onDone) {
    addExportWatermark(canvas);
    canvas.toBlob(blob => {
        const fileName = baseName + '.png';
        const device = detectDeviceKind(navigator.userAgent || '');
        if (device === 'huawei') {
            // 华为 / 鸿蒙：优先用同源虚拟图片地址（普通 https 图片，可下载/长按保存）
            createScreenshotVirtualUrl(blob, fileName).then(virtualUrl => {
                if (virtualUrl) {
                    try {
                        const a = document.createElement('a');
                        a.href = virtualUrl;
                        a.download = fileName;
                        a.click();
                    } catch (e) { }
                    // 弹出预览，保证可长按图片保存到相册（华为最稳的方式）
                    showImagePreview(virtualUrl);
                    if (onDone) onDone();
                } else {
                    // SW 尚未接管（例如首次打开还没被控制）：退回原来的下载/预览逻辑
                    const url = URL.createObjectURL(blob);
                    if (isWebViewEnv()) showImagePreview(url);
                    else {
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = fileName;
                        a.click();
                        setTimeout(() => URL.revokeObjectURL(url), 3000);
                        if (onDone) onDone();
                    }
                }
            });
            return;
        }
        const url = URL.createObjectURL(blob);
        if (isWebViewEnv()) {
            // 内嵌浏览器：弹预览让用户长按保存，不弹下载框
            showImagePreview(url);
        } else {
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 3000);
            if (onDone) onDone();
        }
    }, 'image/png');
}
// 无谱面题型导出：仅用文字信息（题目/作答结果/记分板）生成一张 PNG 卡片
function exportPracticeTextCard(chTitle, ui, statsLine, qText, fbText) {
    const pad = 24, scale = 2, contentW = 720;
    const maxTextW = contentW - pad * 2;
    const probe = document.createElement('canvas').getContext('2d');

    const titleText = chTitle + ' · ' + practiceTypeLabel();
    const infoText = '姓名：' + (ui.name || '—') + '    指导教师：' + (ui.teacher || '—') + '    班级：' + (ui.majorClass || '—');
    const timeText = '导出时间：' + hwFormatDateTime(new Date());
    const noteText = '说明：本题型为听力 / 判断题，无五线谱谱面，故导出文字作答信息。';

    const blocks = [];
    blocks.push({ text: titleText, font: 'bold 20px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 30, color: '#6a1b9a' });
    blocks.push({ text: infoText, font: '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 20, color: '#555' });
    blocks.push({ text: statsLine, font: '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 20, color: '#555' });
    blocks.push({ text: timeText, font: '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 20, color: '#555' });
    if (qText) blocks.push({ text: '题目：' + qText, font: '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 20, color: '#333' });
    if (fbText) blocks.push({ text: '作答结果：' + fbText, font: '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 20, color: '#333' });
    blocks.push({ text: noteText, font: '13px -apple-system,PingFang SC,Microsoft YaHei,sans-serif', lineH: 20, color: '#999' });

    let totalH = pad;
    for (let i = 0; i < blocks.length; i++) {
        probe.font = blocks[i].font;
        blocks[i].lines = wrapLines(probe, blocks[i].text, maxTextW);
        totalH += blocks[i].lines.length * blocks[i].lineH;
        totalH += (i === 0 ? 18 : 6);
    }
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
    for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        ctx.fillStyle = b.color;
        ctx.font = b.font;
        for (let j = 0; j < b.lines.length; j++) {
            ctx.fillText(b.lines[j], pad, ly);
            ly += b.lineH;
        }
        ly += (i === 0 ? 18 : 6);
    }

    downloadCanvasPng(canvas, (hwChapterShortTitle() || '章节练习') + '_' + practiceTypeLabel() + '_' + hwFileTimestamp(new Date()));
}
function hwBuildKeySelect() {
    const sel = document.getElementById('hw-key-select');
    if (!sel) return;
    sel.innerHTML = '';
    // 题库答题：学生没主动选调之前显示占位项，避免"白给"调性分
    if (hwState.keySet === false) {
        const ph = document.createElement('option');
        ph.value = '';
        ph.textContent = '请选择调式调性';
        sel.appendChild(ph);
    }
    HW_KEY_OPTIONS.forEach((k, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = k.letter + k.acc + ' ' + (k.major ? '大调' : '小调');
        sel.appendChild(opt);
    });
    sel.value = (hwState.keySet === false) ? '' : hwState.keyIndex;
    sel.classList.toggle('needs-key', hwState.keySet === false);
    hwSyncKeyTip();
}
function hwBuildFuncButtons() {
    const wrap = document.getElementById('hw-func-btns');
    if (!wrap) return;
    const majorKey = HW_KEY_OPTIONS[hwState.keyIndex].major;
    const funcs = majorKey ? ['T', 'S', 'D', 'K'] : ['t', 's', 'D', 'K'];
    if (!funcs.includes(hwState.chordFunc)) hwState.chordFunc = funcs[0];
    wrap.innerHTML = '';
    funcs.forEach(f => {
        const btn = document.createElement('button');
        btn.className = 'func-btn' + (f === hwState.chordFunc ? ' active' : '');
        btn.textContent = f;
        btn.dataset.func = f;
        btn.addEventListener('click', () => {
            hwState.chordFunc = f;
            if (f === 'K') hwState.chordInv = '64';
            hwBuildFuncButtons(); hwBuildInvButtons();
        });
        wrap.appendChild(btn);
    });
}
function hwBuildInvButtons() {
    const wrap = document.getElementById('hw-inv-btns');
    if (!wrap) return;
    wrap.innerHTML = '';
    HW_INV_OPTIONS.forEach(o => {
        const btn = document.createElement('button');
        btn.className = 'inv-btn' + (o.id === hwState.chordInv ? ' active' : '');
        btn.textContent = o.label;
        btn.dataset.inv = o.id;
        btn.addEventListener('click', () => {
            if (hwState.chordFunc === 'K') { hwSetStatus('终止四六和弦（K）固定为 4/6', true); return; }
            hwState.chordInv = o.id;
            hwBuildInvButtons();
        });
        wrap.appendChild(btn);
    });
}
function hwSvgPoint(svg, clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const w = (svg.width && svg.width.baseVal) ? svg.width.baseVal.value : rect.width;
    const scale = w ? rect.width / w : 1;
    return { x: (clientX - rect.left) / scale, y: (clientY - rect.top) / scale };
}
let hwCurrentQuestion = '';
let hwCurrentExerciseIndex = -1;
function hwRenderQuestion() {
    const el = document.getElementById('hw-question');
    if (!el) return;
    if (hwCurrentQuestion) {
        el.style.display = 'block';
        el.innerHTML = '<strong>📝 题目：</strong>' + hwCurrentQuestion;
    } else {
        el.style.display = 'none';
        el.innerHTML = '';
    }
}
function hwOpenHomeworkEditor(questionText, exerciseIndex) {
    if (!appState.userInfo.saved) { alert('请先保存学生信息'); return; }
    hwCurrentQuestion = questionText || '';
    hwCurrentExerciseIndex = (typeof exerciseIndex === 'number') ? exerciseIndex : -1;
    const chId = appState.currentChapter ? appState.currentChapter.id : '';
    const draftId = 'hw_' + chId + '_' + hwCurrentExerciseIndex + '_' + hwSimpleHash(hwCurrentQuestion);
    hwSetDraftContext(draftId);
    hwResetState();
    hwBuildKeySelect();
    hwBuildFuncButtons();
    hwBuildInvButtons();
    document.getElementById('learn-content').style.display = 'none';
    document.getElementById('practice-content').style.display = 'none';
    document.getElementById('homework-content').style.display = 'block';
    appState.currentMode = 'homework';
    hwRenderQuestion();
    const snap = hwLoadDraftSnapshot(draftId);
    const restored = !!(snap && hwApplyDraftSnapshot(snap));
    hwRender();
    if (restored) {
        hwSetStatus('✅ 已恢复上次暂存内容，可继续作答（点「清空」可重新开始）');
        hwDraftDirty = true; // 草稿已存在，后续保持可由暂存覆盖
    }
}
// 配和声题：把 MusicXML 里给出的旋律声部填进编辑器并锁定（学生只写其余声部）
function hwApplyMelodyPrefill(parsed) {
    const src = (parsed && parsed.measures) || [];
    const hasS = src.some(m => (m.voices && m.voices.S || []).length);
    const hasB = src.some(m => (m.voices && m.voices.B || []).length);
    const lock = (!hasS && hasB) ? 'B' : 'S';   // 旋律在上谱表(常见)或下谱表(为低音配和声)
    const measures = src.map(m => {
        const mv = { S: [], A: [], T: [], B: [] };
        mv[lock] = ((m.voices && m.voices[lock]) || []).slice();
        return { voices: mv, chordLabels: [], texts: (m.texts || []).slice() };
    });
    hwState.measures = measures.length ? measures : [hwNewMeasure()];
    hwState.ties = hwTiesFromParsed(parsed);
    if (typeof parsed.keyIndex === 'number') hwState.keyIndex = parsed.keyIndex;
    if (parsed.timeSig) hwState.timeSig = parsed.timeSig;
    hwState.lockVoice = lock;
    hwState.currentVoice = lock === 'S' ? 'A' : 'S';
    const timeSel = document.getElementById('hw-time-select');
    if (timeSel) timeSel.value = hwState.timeSig;
}
// 打开和声分析答题界面：复用习题编辑器的谱例渲染 + 调标记/和弦标记 + 撤销/清空/导出/播放/检查
function hwOpenAnalysisEditor(chapter, item, parsed) {
    if (!appState.userInfo.saved) { alert('请先保存学生信息'); return; }
    hwCurrentQuestion = (chapter.title || '') + ' · ' + (item.title || '和声分析');
    hwCurrentExerciseIndex = -1;
    const draftId = 'analysis_' + (chapter && chapter.id != null ? chapter.id : '') + '_' + hwSimpleHash((chapter && chapter.title || '') + '|' + (item && item.title || ''));
    hwSetDraftContext(draftId);
    hwResetState();
    (parsed.measures || []).forEach(m => { if (!Array.isArray(m.texts)) m.texts = []; });
    hwState.measures = parsed.measures;
    hwState.ties = hwTiesFromParsed(parsed);
    hwState.keyIndex = parsed.keyIndex;
    hwState.timeSig = parsed.timeSig;
    hwBuildKeySelect();
    hwBuildFuncButtons();
    hwBuildInvButtons();
    document.getElementById('learn-content').style.display = 'none';
    document.getElementById('practice-content').style.display = 'none';
    document.getElementById('homework-content').style.display = 'block';
    appState.currentMode = 'homework';
    hwRenderQuestion();
    const snap = hwLoadDraftSnapshot(draftId);
    const restored = !!(snap && hwApplyDraftSnapshot(snap));
    try {
        hwRender();
        if (restored) {
            hwSetStatus('✅ 已恢复上次暂存内容，可继续作答（点「清空」可重新开始）');
            hwDraftDirty = true;
        }
    } catch (e) {
        alert('谱例渲染失败：' + (e && e.message ? e.message : e));
    }
}
function hwSetMode(mode) {
    if (!hwState) return;
    hwState.mode = mode;
    hwState.tieStart = null;
    hwSyncModeUI();
    hwUpdateStatus();
    hwMarkDraftDirty();
}
// 切换「课后习题编辑器」的标签页（答题页进入时要把「设置」调出来，保证调式调性可见）
function hwActivateTab(name) {
    let hit = false;
    document.querySelectorAll('#homework-content .tb-tab').forEach(t => {
        const on = t.dataset.tab === name;
        t.classList.toggle('active', on);
        if (on) hit = true;
    });
    document.querySelectorAll('#homework-content .tb-panel').forEach(p => {
        p.classList.toggle('active', p.dataset.panel === name);
    });
    if (name === 'chord') hwSetMode('label');
    else if (name === 'edit' || hwState.mode === 'label') hwSetMode('note');
    return hit;
}
// 答题页：学生还没选调时，提示本题含调性判断（练习模式不会出现）
function hwSyncKeyTip() {
    const tip = document.getElementById('hw-key-tip');
    if (!tip) return;
    const show = (hwState.keySet === false) && (hwState.keyScored === true);
    tip.style.display = show ? '' : 'none';
    if (show) tip.textContent = '⚠️ 本题含「调式调性」判断 2 分：请先在上方「调式调性」里选择，未选不得分。';
}
function hwSetupHomeworkEvents() {
    // 顶部标签切换
    document.querySelectorAll('#homework-content .tb-tab').forEach(tab => {
        tab.addEventListener('click', () => hwActivateTab(tab.dataset.tab));
    });
    // 声部（工具栏按钮 + 钢琴上方浮动按钮共用）
    document.querySelectorAll('.voice-btn').forEach(btn => btn.addEventListener('click', () => hwSetVoice(btn.dataset.voice)));
    document.querySelectorAll('#hw-voice-float .vf-btn[data-voice]').forEach(btn => btn.addEventListener('click', () => hwSetVoice(btn.dataset.voice)));
    // 时值（工具栏按钮 + 钢琴上方浮动快捷按钮共用）
    document.querySelectorAll('.dur-btn').forEach(btn => btn.addEventListener('click', () => hwSetDuration(btn.dataset.dur)));
    document.querySelectorAll('#hw-voice-float .vf-dur-btn').forEach(btn => btn.addEventListener('click', () => hwSetDuration(btn.dataset.dur)));
    // 「休」快捷按钮：在当前光标（虚线）位置插入休止符
    document.querySelectorAll('#hw-voice-float .vf-rest-btn').forEach(btn => btn.addEventListener('click', hwInsertRestAtCaret));
    // 「点」附点开关 / 「连」连线模式开关（与顶部工具栏连线模式同步）
    document.querySelectorAll('#hw-voice-float .vf-dot-btn').forEach(btn => btn.addEventListener('click', hwToggleDotPending));
    document.querySelectorAll('#hw-voice-float .vf-tie-btn').forEach(btn => btn.addEventListener('click', hwToggleTieFloatMode));
    // 模式（音符/休止/橡皮/连线）
    document.querySelectorAll('.mode-btn').forEach(btn => btn.addEventListener('click', () => hwSetMode(btn.dataset.mode)));
    // 调号
    document.getElementById('hw-key-select')?.addEventListener('change', e => {
        // 占位项（未选调）被选中：保持"未选"，不显示调性标记
        if (e.target.value === '') {
            hwState.keySet = false;
            hwState.checkResults = null;
            e.target.classList.add('needs-key');
            hwSyncKeyTip();
            hwMarkDraftDirty();
            hwRender();
            return;
        }
        hwState.keySet = true;
        e.target.classList.remove('needs-key');
        hwSyncKeyTip();
        hwState.keyIndex = parseInt(e.target.value, 10);
        hwState.checkResults = null;
        hwState.chordFunc = HW_KEY_OPTIONS[hwState.keyIndex].major ? 'T' : 't';
        hwState.chordInv = 'none';
        hwBuildFuncButtons(); hwBuildInvButtons();
        hwMarkDraftDirty();
        hwRender();
    });
    // 拍号
    document.getElementById('hw-time-select')?.addEventListener('change', e => {
        hwSnapshot();
        hwState.timeSig = e.target.value;
        hwState.caret = null;
        hwRender();
    });
    // 操作条与小节
    document.getElementById('hw-save-draft-btn')?.addEventListener('click', () => {
        if (!hwState) return;
        hwDraftDirty = true;
        const ok = hwSaveDraftNow(true);
        if (ok) {
            const d = new Date();
            const p = n => String(n).padStart(2, '0');
            hwSetStatus('✅ 已暂存当前作答（' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + '）');
        } else {
            hwSetStatus('暂存失败：浏览器存储不可用或空间不足', true);
        }
    });
    document.getElementById('hw-add-measure-btn')?.addEventListener('click', hwAddMeasure);
    document.getElementById('hw-del-measure-btn')?.addEventListener('click', hwDeleteMeasure);
    document.getElementById('hw-play-btn')?.addEventListener('click', hwPlayScore);
    document.getElementById('hw-check-btn')?.addEventListener('click', hwRunCheck);
    document.getElementById('hw-export-btn')?.addEventListener('click', hwExportImage);
    document.getElementById('hw-undo-btn')?.addEventListener('click', hwUndo);
    document.getElementById('hw-clear-btn')?.addEventListener('click', hwClearAll);
    document.getElementById('hw-back-btn')?.addEventListener('click', backToTeaching);

    const scoreEl = document.getElementById('hw-score');
    if (scoreEl) {
        scoreEl.addEventListener('click', e => {
            const svg = hwState.ui.svg;
            if (!svg) return;
            const pt = hwSvgPoint(svg, e.clientX, e.clientY);
            const loc = hwLocate(pt.x, pt.y);
            if (!loc) return;
            const m = loc.measure, beat = loc.beat;
            if (hwState.mode === 'label') { hwPlaceChordLabel(m, beat); return; }
            if (hwState.mode === 'tie') { hwHandleTieClick(m, beat); return; }
            if (hwState.mode === 'erase') {
                const g = hwState.ui.measureGeom[m];
                if (g && pt.y >= g.chordY - 16 && pt.y <= g.chordY + 26) hwDeleteLabelAt(m, beat);
                else hwDeleteNoteAt(m, beat);
                return;
            }
            if (hwState.mode === 'rest') { hwInsertRestAt(m, beat); return; }
            hwState.caret = { m: m, beat: beat };
            hwMarkDraftDirty();
            hwRender();
        });
    }
}

// ==================== 可视高度兜底（旧内核） ====================
// 手机浏览器顶部的地址栏、底部的工具栏会吃掉一块可视高度，而 vh 取的是
// "浏览器 UI 收起时"的最大高度。用 95vh 会让整个 app-wrapper 超出可视区，
// 固定在 app-wrapper 底边的「钢琴」按钮就被浏览器 UI 挡在屏幕外，且页面
// 无法再滚动（html 禁止滚动），学生怎么上滑都看不到。
// styles.css 已统一改用 dvh；这里给不支持 dvh 的旧内核（部分微信/旧版 Chrome）
// 用 visualViewport 的实际高度兜底，尺寸逻辑与 CSS 保持一致（95%）。
function syncAppViewportHeight() {
    const root = document.documentElement;
    const vv = window.visualViewport;
    const narrow = window.matchMedia('(max-width: 900px)').matches;
    if (!narrow || !vv) {
        // 宽屏交给 CSS 的媒体查询
        root.style.removeProperty('--app-height');
        if (typeof updatePianoReserve === 'function') updatePianoReserve();
        return;
    }
    const viewH = Math.round(vv.height);
    const appEl = document.querySelector('.app-wrapper');
    const appH = appEl ? Math.round(appEl.getBoundingClientRect().height) : 0;
    const dvhSupported = !!(window.CSS && CSS.supports && CSS.supports('height', '100dvh'));
    // 正常情况下 CSS 的 dvh 就等于可见高度，这里只处理两种异常：
    //  1) 内核不支持 dvh（旧版 Chrome / 部分微信、学习通 WebView）；
    //  2) dvh 虽然"支持"但算出的高度明显不对（塌陷或被撑破，个别 WebView 有此问题）。
    // 出现异常时用 visualViewport 的真实高度接管，避免整页高度错乱、按钮点不到。
    const abnormal = !dvhSupported || appH < 320 || appH > viewH + 2;
    if (abnormal && viewH > 320) {
        root.style.setProperty('--app-height', Math.round(viewH * 0.95) + 'px');
    } else {
        root.style.removeProperty('--app-height');
    }
    if (typeof updatePianoReserve === 'function') updatePianoReserve();
}

function bindAppViewportHeight() {
    syncAppViewportHeight();
    window.addEventListener('resize', syncAppViewportHeight);
    window.addEventListener('orientationchange', () => setTimeout(syncAppViewportHeight, 300));
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncAppViewportHeight);
    }
}

// 统一的设备类型识别（安装引导等处共用）
function detectDeviceKind(ua) {
    const s = String(ua || '');
    const maxTouch = (typeof navigator !== 'undefined' && navigator.maxTouchPoints) || 0;
    const iPad = /iPad/.test(s) || (/Macintosh/.test(s) && maxTouch > 1);
    if (/MicroMessenger|wxwork|WeCom|Lark|DingTalk|QQ\//i.test(s)) return 'wechat';
    if (/iPhone|iPad|iPod/i.test(s) || iPad) return 'ios';
    if (/HarmonyOS|OpenHarmony|ArkWeb|HuaweiBrowser|HMSCore|HUAWEI/i.test(s)) return 'huawei';
    if (/Android/i.test(s)) return 'android';
    return 'desktop';
}

// ==================== 添加到桌面 / 创建快捷方式引导 ====================
const installGuideManager = {
    KEY: 'harmony_installGuide_v1',
    state: { dismissed: false, installed: false, lastShownAt: 0 },
    deferredPrompt: null,
    _autoTimer: null,

    init() {
        this.state = this.readState();
        if (this.isStandalone()) {
            this.state.installed = true;
            this.saveState();
            this.hideEntry();
            return;
        }
        this.bind();
        if (this.hasSavedUser()) this.scheduleAutoShow();
    },
    readState() {
        try {
            const raw = localStorage.getItem(this.KEY);
            const data = raw ? JSON.parse(raw) : null;
            return Object.assign({ dismissed: false, installed: false, lastShownAt: 0 }, data || {});
        } catch (e) { return { dismissed: false, installed: false, lastShownAt: 0 }; }
    },
    saveState() { try { localStorage.setItem(this.KEY, JSON.stringify(this.state)); } catch (e) { } },
    isStandalone() {
        try {
            return window.matchMedia('(display-mode: standalone)').matches
                || window.matchMedia('(display-mode: fullscreen)').matches
                || navigator.standalone === true;
        } catch (e) { return false; }
    },
    hasSavedUser() {
        try {
            const ui = appState && appState.userInfo;
            return !!(ui && ui.name && ui.majorClass);
        } catch (e) { return false; }
    },
    bind() {
        const openBtn = document.getElementById('install-guide-open-btn');
        if (openBtn) openBtn.addEventListener('click', () => this.open(true));
        const closeBtn = document.getElementById('install-guide-close');
        if (closeBtn) closeBtn.addEventListener('click', () => this.close(true));
        const laterBtn = document.getElementById('install-guide-later');
        if (laterBtn) laterBtn.addEventListener('click', () => this.close(true));
        const primaryBtn = document.getElementById('install-guide-primary');
        if (primaryBtn) primaryBtn.addEventListener('click', () => this.primaryAction());

        window.addEventListener('beforeinstallprompt', event => {
            event.preventDefault();
            this.deferredPrompt = event;
            this.render();
        });
        window.addEventListener('appinstalled', () => {
            this.deferredPrompt = null;
            this.state.installed = true;
            this.state.dismissed = true;
            this.saveState();
            this.hideEntry();
            this.close(false);
        });
    },
    scheduleAutoShow() {
        clearTimeout(this._autoTimer);
        this._autoTimer = setTimeout(() => this.open(false), 700);
    },
    open(manual) {
        if (this.isStandalone()) return;
        if (!manual && (this.state.dismissed || this.state.installed)) return;
        if (!manual && !this.hasSavedUser()) return;
        if (!manual) {
            const home = document.getElementById('home-page');
            if (!home || !home.classList.contains('active')) return;
        }
        const modal = document.getElementById('install-guide-modal');
        if (!modal || modal.style.display === 'flex') return;
        this.render();
        const checkbox = document.getElementById('install-guide-dont-show');
        if (checkbox) checkbox.checked = false;
        modal.style.display = 'flex';
        this.state.lastShownAt = Date.now();
        this.saveState();
    },

    render() {
        const device = detectDeviceKind(navigator.userAgent || '');
        const label = document.getElementById('install-guide-device-label');
        const steps = document.getElementById('install-guide-steps');
        const primary = document.getElementById('install-guide-primary');
        if (!steps) return;
        const labels = {
            ios: 'iPhone / iPad · Safari',
            android: 'Android · Chrome',
            huawei: '华为 / 鸿蒙浏览器',
            wechat: '微信 / 学习通等内嵌浏览器',
            desktop: '电脑浏览器'
        };
        if (label) label.textContent = labels[device] || '当前设备';
        const step = (n, text) => `<div class="install-guide-step"><span class="install-guide-step-num">${n}</span><span>${text}</span></div>`;
        let html = '';
        if (device === 'ios') {
            html = step(1, '点击 Safari 底部（或顶部）的 <strong>分享</strong> 按钮')
                + step(2, '在菜单中向下找到 <strong>“添加到主屏幕”</strong>')
                + step(3, '点击右上角 <strong>“添加”</strong>，桌面就会出现“和声学”图标')
                + '<p class="install-guide-tip">Safari 不支持网页一键安装，请按上面步骤操作。</p>';
        } else if (device === 'huawei') {
            html = step(1, '打开华为 / 鸿蒙系统浏览器的菜单')
                + step(2, '选择 <strong>“添加到桌面”</strong> 或 <strong>“添加到主屏幕”</strong>')
                + step(3, '确认后从桌面打开“和声学”')
                + '<p class="install-guide-tip">不同鸿蒙版本的菜单名称可能不同；如果找不到，可改用 Edge 浏览器。</p>';
        } else if (device === 'android') {
            html = step(1, '点击浏览器右上角的 <strong>“⋮”</strong> 菜单')
                + step(2, '选择 <strong>“添加到主屏幕”</strong> 或 <strong>“安装应用”</strong>')
                + step(3, '点击“添加 / 安装”，以后从桌面直接打开')
                + '<p class="install-guide-tip">如果出现系统安装提示，也可以直接点击“安装”。</p>';
        } else if (device === 'wechat') {
            html = step(1, '点击右上角 <strong>“…”</strong>')
                + step(2, '选择 <strong>“在浏览器中打开”</strong>')
                + step(3, '在系统浏览器中再按对应设备的步骤添加到桌面')
                + '<p class="install-guide-tip">微信 / 学习通内嵌浏览器不能直接创建桌面图标。</p>';
        } else {
            html = step(1, '先看地址栏右侧有没有 <strong>安装</strong> 小图标；有的话直接点击它。')
                + step(2, '没有图标时，点击右上角 <strong>“⋮”</strong> → <strong>“保存并分享”</strong>（旧版 Chrome 是“更多工具”）→ <strong>“安装页面为应用”</strong> 或 <strong>“创建快捷方式”</strong>')
                + step(3, '如果只看到 <strong>“创建快捷方式”</strong>，选择它也可以；创建后从桌面、开始菜单或 <strong>chrome://apps</strong> 打开')
                + '<p class="install-guide-tip">Chrome 版本不同，菜单名称可能略有差异；没有地址栏安装图标不代表失败，请按菜单路径操作。</p>';
        }
        steps.innerHTML = html;
        if (primary) {
            primary.textContent = this.deferredPrompt ? '立即添加到桌面' : '知道了，去添加';
            primary.disabled = false;
        }
    },
    async primaryAction() {
        if (this.deferredPrompt) {
            const prompt = this.deferredPrompt;
            this.deferredPrompt = null;
            try {
                prompt.prompt();
                const choice = await prompt.userChoice;
                if (choice && choice.outcome === 'accepted') {
                    this.state.installed = true;
                    this.state.dismissed = true;
                    this.saveState();
                    this.hideEntry();
                    this.close(false);
                    return;
                }
            } catch (e) { /* 某些浏览器取消安装时抛错，继续展示步骤 */ }
            this.render();
            return;
        }
        this.close(true);
    },
    close(saveCheckbox) {
        const modal = document.getElementById('install-guide-modal');
        const checkbox = document.getElementById('install-guide-dont-show');
        if (saveCheckbox && checkbox && checkbox.checked) {
            this.state.dismissed = true;
            this.saveState();
        }
        if (modal) modal.style.display = 'none';
    },
    hideEntry() {
        const btn = document.getElementById('install-guide-open-btn');
        if (btn) btn.style.display = 'none';
    }
};

function registerAppServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js').catch(err => {
        console.warn('Service Worker 注册失败（不影响正常使用）', err);
    });
}

// 初始化
function bootApp() {
    initializeChapterProgress();
    restoreLastUserInfo();
    loadProgress();
    initChapterOverrides();
    activityStart();
    document.getElementById('school').value = appState.userInfo.school;
    document.getElementById('major-class').value = appState.userInfo.majorClass;
    document.getElementById('name').value = appState.userInfo.name;
    document.getElementById('teacher').value = appState.userInfo.teacher;
    syncRoleForm(appState.userInfo.role || (appState.userInfo.majorClass === '任课教师' ? 'teacher' : 'student'));
    refreshTeacherHomeEntry();
    document.getElementById('save-user').addEventListener('click', saveUserInfo);
    document.getElementById('switch-user')?.addEventListener('click', switchUser);
    document.getElementById('change-teacher-password')?.addEventListener('click', () => teacherAuthManager.openChangePassword());
    document.getElementById('user-role')?.addEventListener('change', () => syncRoleForm(currentRoleFromForm()));
    document.getElementById('teacher-home-entry')?.addEventListener('click', () => {
        window.open('https://williamwang1103.github.io/home.html', '_blank');
    });
    document.querySelectorAll('.practice-mode-btn').forEach(btn => btn.addEventListener('click', () => handleModeSelection(btn.dataset.mode)));
    document.getElementById('back-from-zheng-san')?.addEventListener('click', () => pageManager.switchToPage('home-page'));
    document.getElementById('back-home-learn')?.addEventListener('click', () => { if (appState.returnTargetPage) pageManager.switchToPage(appState.returnTargetPage); else pageManager.switchToPage('home-page'); });
    document.getElementById('back-to-chapter-list')?.addEventListener('click', () => { pageManager.switchToPage('learn-page'); });
    document.getElementById('back-to-teach-btn')?.addEventListener('click', () => {
        const mode = appState.currentMode;
        if (mode === 'triad-select' || mode === 'fourpart-select') backToTeaching();
        else backToPracticeTypeSelector();
    });
    document.getElementById('submit-practice-btn')?.addEventListener('click', () => {
        if (appState.fourPartSession) { submitFourPartAnswer(); return; }
        if (appState.triadSession) submitTriadAnswer();
        else submitPracticeAnswer();
    });
    document.getElementById('next-practice-btn')?.addEventListener('click', () => {
        const fp = appState.fourPartSession;
        if (fp) { fp.currentIndex++; loadFourPartQuestion(); return; }
        const ts = appState.triadSession;
        if (ts && ts.type === 'build') { ts.currentIndex++; loadTriadQuestion(); }
        else nextPracticeQuestion();
    });
    document.getElementById('reset-practice-btn')?.addEventListener('click', () => {
        if (appState.fourPartSession) { resetFourPartAnswer(); return; }
        if (appState.triadSession) resetTriadAnswer();
        else resetPractice();
    });
    document.getElementById('practice-export-btn')?.addEventListener('click', practiceExportImage);
    document.getElementById('export-preview-close')?.addEventListener('click', () => {
        const modal = document.getElementById('export-preview-modal');
        const img = document.getElementById('export-preview-img');
        if (modal) modal.style.display = 'none';
        if (img) { URL.revokeObjectURL(img.src); img.removeAttribute('src'); }
    });
    document.getElementById('analysis-close-btn')?.addEventListener('click', () => {
        const modal = document.getElementById('analysis-modal');
        if (modal) modal.style.display = 'none';
    });
    document.getElementById('play-question-btn')?.addEventListener('click', () => {
        const fp = appState.fourPartSession;
        if (fp && fp.currentQuestion) {
            const notes = fp.currentQuestion.upperNotes || fp.currentQuestion.answerNotes || [];
            if (notes.length) playChord(notes);
            return;
        }
        const ts = appState.triadSession;
        if (ts && ts.type === 'listen') { triadListenRepeatPlay(); return; }
        if (ts && ts.currentQuestion) playChord(ts.currentQuestion.notes);
        else if (appState.levelSession.currentQuestion) playChord(appState.levelSession.currentQuestion.chordNotes);
    });
    document.getElementById('triad-type-selector')?.addEventListener('click', e => {
        const btn = e.target.closest('.triad-type-btn');
        if (!btn) return;
        const type = btn.dataset.type;
        if (type === 'listen' || type === 'build') startTriadPractice(type);
        else startFourPartPractice(type);
    });
    document.getElementById('triad-options')?.addEventListener('click', e => {
        const btn = e.target.closest('.triad-option-btn');
        if (!btn) return;
        if (btn.dataset.arrange) selectArrangeOption(btn.dataset.arrange);
        else if (btn.dataset.quality) selectTriadOption(btn.dataset.quality);
    });
    document.getElementById('fourpart-voice')?.addEventListener('click', e => {
        const btn = e.target.closest('.voice-btn');
        if (btn) selectFourPartVoice(btn.dataset.voice);
    });
    document.getElementById('triad-random-btn')?.addEventListener('click', () => {
        const ts = appState.triadSession;
        if (ts && ts.type === 'listen') triadListenRandomPlay();
    });
    document.getElementById('triad-melodic-btn')?.addEventListener('click', triadListenMelodicPlay);
    document.getElementById('show-answer-btn')?.addEventListener('click', triadListenShowAnswer);
    document.getElementById('next-level-btn')?.addEventListener('click', nextLevel);
    document.getElementById('retry-level-btn')?.addEventListener('click', retryLevel);
    document.getElementById('back-to-course-btn')?.addEventListener('click', () => pageManager.switchToPage(appState.returnTargetPage || 'learn-page'));
    document.querySelectorAll('.range-level').forEach(btn => btn.addEventListener('click', () => { const lvl = parseInt(btn.dataset.level); if (keyRanges[lvl].unlocked) { appState.currentLevel = lvl; updateRangeLevelsUI(); } }));
    document.querySelectorAll('.zs-phase-tab').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('.zs-phase-tab').forEach(t => t.classList.remove('active')); tab.classList.add('active'); appState.currentPhase = tab.dataset.phase; renderZhengSanHub(); }));
    const addNoteBtn = document.getElementById('staff-add-note-btn');
    const clearBtn = document.getElementById('staff-clear-btn');
    const staffCanvas = document.getElementById('blank-staff-canvas');
    if (addNoteBtn) {
        addNoteBtn.addEventListener('click', () => {
            const noteLabels = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
            const x = 50 + (appState.staffNotes.length % 6) * 36 + (Math.random() * 8);
            const y = 34 + (Math.random() * 60);
            addStaffNote(Math.min(x, 250), Math.min(y, 120), noteLabels[Math.floor(Math.random() * noteLabels.length)]);
        });
    }
    if (clearBtn) clearBtn.addEventListener('click', clearStaffNotes);
    if (staffCanvas) {
        staffCanvas.addEventListener('click', (event) => {
            const rect = staffCanvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            addStaffNote(x, y, '♪');
        });
    }
    initVolumeControl();
    initAudio();
    updateStats();
    renderZhengSanHub();
    updateAllClocks();
    hwSetupHomeworkEvents();
    installGuideManager.init();
    registerAppServiceWorker();
    bindAppViewportHeight();
    setupChapterEditEvents();
    if (document.getElementById('pianoKeyboard')) buildNewPiano();
    window.refreshPianoLayout = () => { buildNewPiano(); initSlidePlay(); updatePianoReserve(); };

    // 钢琴显示/隐藏切换（底部滑出，展开时教学内容画布同步收缩）
    const pianoToggleBtn = document.getElementById('pianoToggleBtn');
    const pianoWrapper = document.getElementById('pianoScrollWrapper');
    const learnExercisePage = document.querySelector('#learn-page .exercise-page');
    if (pianoToggleBtn && pianoWrapper) {
        pianoToggleBtn.addEventListener('click', () => {
            const isHidden = pianoWrapper.classList.contains('piano-hidden');
            if (isHidden) {
                pianoWrapper.classList.remove('piano-hidden');
                pianoToggleBtn.textContent = '收起';
                if (learnExercisePage) learnExercisePage.classList.add('piano-open');
                updatePianoReserve();
                // 展开后把谱面滚到钢琴上方，避免五线谱被钢琴面板遮挡（宽屏/手机一致）
                setTimeout(() => { if (typeof hwScrollScoreIntoView === 'function') hwScrollScoreIntoView(); }, 320);
            } else {
                pianoWrapper.classList.add('piano-hidden');
                pianoToggleBtn.textContent = '钢琴';
                if (learnExercisePage) learnExercisePage.classList.remove('piano-open');
                updatePianoReserve();
            }
        });
    }
}

// 启动：app.js 在 </body> 之前引入，此刻页面 DOM 已解析完成，可以直接初始化。
// 后面还有 bank-data.js（题库，约 4.7MB）和 quiz.js，它们会把 DOMContentLoaded
// 拖后十几秒甚至几十秒。若一直等 DOMContentLoaded，学生打开首页后点「保存信息」
// 或练习模式按钮会"完全没反应"（监听器还没绑定）。
// 用页面末尾的 .app-footer 做哨兵：它存在说明 DOM 已解析到结尾，可立即启动；
// 否则（例如将来把 app.js 放进 <head>）退回 DOMContentLoaded，行为与原来一致。
if (document.querySelector('.app-footer')) {
    bootApp();
} else {
    document.addEventListener('DOMContentLoaded', bootApp);
}
