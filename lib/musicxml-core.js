/* ============================================================
 * musicxml-core.js —— MusicXML 听辨作业核心（解析 / 渲染 / 播放 / 判分）
 * ------------------------------------------------------------
 * 依赖：浏览器原生（DOMParser + Web Audio）。
 *      可选：VexFlow（有则能画五线谱；没有也能解析和播放）。
 * 用法：
 *   const parsed = MusicXmlCore.parse(xmlText);
 *   MusicXmlCore.renderStaff(el, parsed, { notes: false });
 *   MusicXmlCore.play(parsed, { tempo: 72 });
 *   const r = MusicXmlCore.compare('melody', parsed.notes, studentNotes, { full: 10 });
 * 详细规范见《MusicXML使用原则.md》。
 * ============================================================ */
(function (global) {
    'use strict';

    var MC = {};
    MC.VERSION = '1.0.0';
    MC.SUPPORTED_TYPES = ['single', 'interval', 'chord', 'rhythm', 'melody'];
    MC.TYPE_LABEL = {
        single: '单音听辨',
        interval: '音程音准听辨',
        chord: '和弦音准听辨',
        rhythm: '节奏听辨',
        melody: '旋律听辨'
    };

    /* ---------------- 常量映射 ---------------- */
    var STEP_SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    var DUR_BEATS = { w: 4, hd: 3, h: 2, qd: 1.5, q: 1, '8d': 0.75, '8': 0.5, '16': 0.25 };
    var MAJOR_SPEC = { '-7': 'Cb', '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', '0': 'C', '1': 'G', '2': 'D', '3': 'A', '4': 'E', '5': 'B', '6': 'F#', '7': 'C#' };
    var MINOR_SPEC = { '-7': 'Abm', '-6': 'Ebm', '-5': 'Bbm', '-4': 'Fm', '-3': 'Cm', '-2': 'Gm', '-1': 'Dm', '0': 'Am', '1': 'Em', '2': 'Bm', '3': 'F#m', '4': 'C#m', '5': 'G#m', '6': 'D#m', '7': 'A#m' };
    var MAJOR_TONIC = { '-7': 'Cb', '-6': 'Gb', '-5': 'Db', '-4': 'Ab', '-3': 'Eb', '-2': 'Bb', '-1': 'F', '0': 'C', '1': 'G', '2': 'D', '3': 'A', '4': 'E', '5': 'B', '6': 'F#', '7': 'C#' };
    var MINOR_TONIC = { '-7': 'Ab', '-6': 'Eb', '-5': 'Bb', '-4': 'F', '-3': 'C', '-2': 'G', '-1': 'D', '0': 'A', '1': 'E', '2': 'B', '3': 'F#', '4': 'C#', '5': 'G#', '6': 'D#', '7': 'A#' };

    function num(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }
    function round4(x) { return Math.round(x * 4) / 4; }
    function durFromBeats(b) {
        if (b >= 3.75) return 'w';
        if (b >= 2.75) return 'hd';
        if (b >= 1.75) return 'h';
        if (b >= 1.25) return 'qd';
        if (b >= 0.9) return 'q';
        if (b >= 0.65) return '8d';
        if (b >= 0.4) return '8';
        return '16';
    }
    function pad(beats) {
        if (beats >= 4) return 'w';
        if (beats >= 3) return 'hd';
        if (beats >= 2) return 'h';
        if (beats >= 1.5) return 'qd';
        if (beats >= 1) return 'q';
        if (beats >= 0.75) return '8d';
        if (beats >= 0.5) return '8';
        return '16';
    }

    /* ---------------- 调号 ---------------- */
    MC.keyInfo = function (fifths, mode) {
        var f = num(fifths, 0);
        f = Math.max(-7, Math.min(7, Math.round(f)));
        var minor = String(mode || 'major').toLowerCase() === 'minor';
        var tonic = minor ? (MINOR_TONIC[f] || 'A') : (MAJOR_TONIC[f] || 'C');
        return {
            fifths: f,
            major: !minor,
            spec: minor ? (MINOR_SPEC[f] || 'Am') : (MAJOR_SPEC[f] || 'C'),   // VexFlow 用
            tonic: tonic,
            keyName: tonic + (minor ? '小调' : '大调')
        };
    };

    /* ---------------- 解析 ---------------- */
    MC.parse = function (xmlText, opts) {
        if (typeof DOMParser === 'undefined') throw new Error('需要浏览器环境（DOMParser）');
        var doc = new DOMParser().parseFromString(String(xmlText || ''), 'application/xml');
        var err = doc.querySelector('parsererror');
        if (err) throw new Error('MusicXML 解析失败：' + String(err.textContent || '').slice(0, 80));
        var root = doc.documentElement;
        if (!root || root.nodeName !== 'score-partwise') {
            throw new Error('只支持 score-partwise（Sibelius / MuseScore 导出默认即是）');
        }
        var titleEl = doc.querySelector('work work-title') || doc.querySelector('movement-title');
        var title = titleEl ? String(titleEl.textContent || '').trim() : '';

        var attrs = doc.querySelector('attributes');
        var divisions = num(attrs && attrs.querySelector('divisions') && attrs.querySelector('divisions').textContent, 1) || 1;
        var fifths = num((attrs && attrs.querySelector('key fifths') || {}).textContent, 0);
        var mode = (attrs && attrs.querySelector('key mode') || {}).textContent || 'major';
        var beats = num((attrs && attrs.querySelector('time beats') || {}).textContent, 4) || 4;
        var beatType = num((attrs && attrs.querySelector('time beat-type') || {}).textContent, 4) || 4;
        var key = MC.keyInfo(fifths, mode);

        var tempo = 0;
        var snd = doc.querySelector('sound[tempo]');
        if (snd) tempo = num(snd.getAttribute('tempo'), 0);
        if (!tempo) {
            var perMin = doc.querySelector('metronome per-minute');
            if (perMin) tempo = num(perMin.textContent, 0);
        }
        if (!tempo) tempo = 80;

        var measures = [];
        var flat = [];
        var globalIndex = 0;
        var curBeats = beats;        // 当前拍号拍数（支持中途变拍）
        var measureStartBeat = 0;    // 当前小节的全局起点（拍）
        var partEls = doc.querySelectorAll('part');
        var measureEls = partEls.length ? partEls[0].querySelectorAll('measure') : doc.querySelectorAll('measure');

        function pushNote(mi, beat, durUnits, fields) {
            var durBeats = durUnits / divisions;
            var n = {
                index: globalIndex++,
                measure: mi,
                beat: round4(beat),
                durUnits: durUnits,
                durBeats: Math.round(durBeats * 100) / 100,
                dur: durFromBeats(durBeats),
                rest: !!fields.rest,
                midi: fields.midi,
                pitch: fields.pitch || '',
                vex: fields.vex || '',
                staff: fields.staff || 1
            };
            flat.push(n);
            return n;
        }

        Array.prototype.forEach.call(measureEls, function (mEl, mi) {
            var pos = 0;        // 小节内位置（divisions 单位）
            var lastStart = 0;  // 上一个音符起点（供 <chord/> 使用）
            var notes = [];
            // 支持中途变拍号：本小节若带 <time> 就更新
            var tBeats = mEl.querySelector('time beats');
            if (tBeats) curBeats = num(tBeats.textContent, curBeats) || curBeats;
            var measureStart = measureStartBeat;
            Array.prototype.forEach.call(mEl.children, function (el) {
                var tag = el.nodeName;
                if (tag === 'backup') {
                    var bd = el.querySelector('duration');
                    pos -= num(bd && bd.textContent, 0);
                    return;
                }
                if (tag === 'forward') {
                    var fd = el.querySelector('duration');
                    pos += num(fd && fd.textContent, 0);
                    return;
                }
                if (tag !== 'note') return;

                var isChord = !!el.querySelector('chord');
                var durEl = el.querySelector('duration');
                var durUnits = num(durEl && durEl.textContent, 0);
                var start = isChord ? lastStart : pos;
                var isRest = !!el.querySelector('rest');
                var staffEl = el.querySelector('staff');
                var staff = staffEl ? num(staffEl.textContent, 1) : 1;

                var midi = null, pitchLabel = '', vexKey = '';
                var pEl = el.querySelector('pitch');
                if (pEl) {
                    var step = String((pEl.querySelector('step') && pEl.querySelector('step').textContent) || 'C').toUpperCase();
                    var octave = num(pEl.querySelector('octave') && pEl.querySelector('octave').textContent, 4);
                    var alter = num(pEl.querySelector('alter') && pEl.querySelector('alter').textContent, 0);
                    var accStr = alter === 1 ? '#' : alter === -1 ? 'b' : alter === 2 ? '##' : alter === -2 ? 'bb' : '';
                    pitchLabel = step + accStr + octave;
                    vexKey = step.toLowerCase() + accStr + '/' + octave;
                    midi = (octave + 1) * 12 + (STEP_SEMIS[step] || 0) + alter;
                }
                // 连音线延续音（tie stop）不计入听辨序列
                var isTieStop = false;
                Array.prototype.forEach.call(el.querySelectorAll('tie'), function (t) {
                    if (t.getAttribute('type') === 'stop') isTieStop = true;
                });
                if (!isRest && isTieStop) { if (!isChord) pos += durUnits; return; }

                notes.push(pushNote(mi, measureStart + start / divisions, durUnits, { rest: isRest, midi: midi, pitch: pitchLabel, vex: vexKey, staff: staff }));
                if (!isChord) { lastStart = pos; pos += durUnits; }
            });
            measures.push({ index: mi, startBeat: measureStart, beats: curBeats, notes: notes });
            measureStartBeat += curBeats;
        });

        var groups = [];
        flat.forEach(function (n) {
            var g = groups[groups.length - 1];
            if (g && g.measure === n.measure && Math.abs(g.beat - n.beat) < 0.001) g.notes.push(n);
            else groups.push({ measure: n.measure, beat: n.beat, notes: [n] });
        });

        return {
            version: MC.VERSION,
            title: title,
            divisions: divisions,
            key: key,
            keySpec: key.spec,
            keyName: key.keyName,
            timeSig: beats + '/' + beatType,
            beatsPerMeasure: beats,
            beatType: beatType,
            tempo: tempo,
            measures: measures,
            notes: flat,
            groups: groups
        };
    };

    /* ---------------- 读取文件（.xml / .musicxml / .mxl） ---------------- */
    MC.readFile = function (file) {
        var name = String(file && file.name || '').toLowerCase();
        if (/\.mxl$/.test(name)) {
            if (!global.JSZip) return Promise.reject(new Error('读取 .mxl 需要先加载 JSZip'));
            return global.JSZip.loadAsync(file).then(function (zip) {
                var cf = zip.file('META-INF/container.xml');
                if (!cf) throw new Error('压缩包里缺少 META-INF/container.xml');
                return cf.async('string').then(function (xml) {
                    var d = new DOMParser().parseFromString(xml, 'application/xml');
                    var rf = d.querySelector('rootfile');
                    var p = rf && rf.getAttribute('full-path');
                    var f = p && zip.file(p);
                    if (!f) throw new Error('压缩包里找不到谱例文件');
                    return f.async('string');
                });
            });
        }
        return new Promise(function (resolve, reject) {
            var r = new FileReader();
            r.onload = function () { resolve(String(r.result || '')); };
            r.onerror = function () { reject(new Error('文件读取失败')); };
            r.readAsText(file, 'utf-8');
        });
    };

    /* ---------------- 渲染五线谱（需 VexFlow，可选） ---------------- */
    // opts: { showNotes:false, clef:'treble', maxWidth:900, systemH:150, keySpec:true, timeSig:true }
    MC.renderStaff = function (el, parsed, opts) {
        var o = opts || {};
        if (!el) return null;
        var VF = global.Vex && global.Vex.Flow;
        if (!VF) { el.innerHTML = '<div style="padding:8px;color:#888;font-size:12px;">未加载 VexFlow，无法绘制五线谱</div>'; return null; }
        var clef = o.clef || 'treble';
        var width = Math.max(Math.min((el.clientWidth || 0) - 8, o.maxWidth || 900), 260);
        var staveX = 16, clefW = 62;
        var usable = width - staveX - 26;
        var measures = parsed.measures && parsed.measures.length ? parsed.measures : [{ index: 0, notes: [] }];
        var per = Math.max(1, Math.min(measures.length, o.perSystem || Math.round(usable / 170)));
        var systems = [];
        for (var i = 0; i < measures.length; i += per) {
            systems.push({ start: i, end: Math.min(i + per, measures.length) - 1 });
        }
        var sysH = o.systemH || 150;
        el.innerHTML = '';
        var renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
        renderer.resize(width, systems.length * sysH + 16);
        var ctx = renderer.getContext();

        systems.forEach(function (sys, si) {
            var top = si * sysH + 16;
            var noteArea = usable - clefW;
            var mw = noteArea / (sys.end - sys.start + 1);
            var x = staveX;
            var staves = [];
            for (var mi = sys.start; mi <= sys.end; mi++) {
                var w = mw + (mi === sys.start ? clefW : 0);
                var stave = new VF.Stave(x, top, w);
                if (mi === sys.start) {
                    stave.addClef(clef);
                    if (o.keySpec !== false) stave.addKeySignature(parsed.keySpec);
                    if (o.timeSig !== false) stave.addTimeSignature(parsed.timeSig);
                }
                stave.setBegBarType(VF.Barline.type.NONE);
                stave.setEndBarType(mi === measures.length - 1 ? VF.Barline.type.END : VF.Barline.type.SINGLE_RIGHT);
                staves.push({ mi: mi, stave: stave });
                x += w;
            }
            staves.forEach(function (s) { s.stave.setContext(ctx).draw(); });

            if (o.showNotes === false) return;
            staves.forEach(function (s) {
                var m = measures[s.mi];
                if (!m || !m.notes || !m.notes.length) return;
                var byBeat = {};
                var mStart = (typeof m.startBeat === 'number') ? m.startBeat : 0;
                m.notes.forEach(function (n) {
                    if (n.rest) return;
                    var k = round4(n.beat - mStart).toFixed(2);
                    (byBeat[k] = byBeat[k] || []).push(n);
                });
                var beats = Object.keys(byBeat).map(Number).sort(function (a, b) { return a - b; });
                var tickables = [];
                var cursor = 0;
                beats.forEach(function (beat) {
                    var group = byBeat[beat.toFixed(2)];
                    var gap = beat - cursor;
                    if (gap > 0.01) tickables.push(new VF.GhostNote(pad(gap)));
                    var dur = group[0].dur;
                    var keys = group.map(function (n) { return n.vex || 'c/4'; });
                    var sn = new VF.StaveNote({ keys: keys, duration: dur, clef: clef });
                    keys.forEach(function (k, i2) {
                        var mAcc = /(##|bb|#|b)/.exec(k);
                        if (mAcc) sn.addAccidental(i2, new VF.Accidental(mAcc[1]));
                    });
                    tickables.push(sn);
                    cursor = beat + (DUR_BEATS[dur] || 1);
                });
                if (!tickables.length) return;
                var v = new VF.Voice({ num_beats: parsed.beatsPerMeasure, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
                v.addTickables(tickables);
                try {
                    new VF.Formatter().joinVoices([v]).format([v], s.stave.getNoteEndX() - s.stave.getNoteStartX() - 8);
                    v.draw(ctx, s.stave);
                } catch (e) { /* 渲染失败不影响判分 */ }
            });
        });
        return el.querySelector('svg');
    };

    /* ---------------- 音频（Web Audio 合成） ---------------- */
    var AC = null;
    function audioCtx() {
        if (!AC) {
            var Ctor = global.AudioContext || global.webkitAudioContext;
            if (!Ctor) throw new Error('当前环境不支持 Web Audio');
            AC = new Ctor();
        }
        if (AC.state === 'suspended') AC.resume();
        return AC;
    }
    // 移动端：必须在用户点击里调用一次，之后才能出声
    MC.unlockAudio = function () {
        try { audioCtx(); return true; } catch (e) { return false; }
    };
    function tonicMidi(key) {
        var t = String(key && key.tonic || 'C');
        var letter = t.charAt(0).toUpperCase();
        var acc = t.slice(1);
        var alter = acc === '#' ? 1 : acc === 'b' ? -1 : 0;
        return 60 + (STEP_SEMIS[letter] || 0) + alter;   // 中央 C 为 60（C4）
    }
    function noteAt(ac, t, dur, midi, gain) {
        var f = 440 * Math.pow(2, ((midi == null ? 60 : midi) - 69) / 12);
        var g = ac.createGain();
        g.connect(ac.destination);
        var peak = Math.max(0.02, Math.min(0.9, gain));
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
        g.gain.exponentialRampToValueAtTime(peak * 0.55, t + 0.18);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.18);
        var o1 = ac.createOscillator(); o1.type = 'triangle'; o1.frequency.value = f;
        var o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
        var g2 = ac.createGain(); g2.gain.value = 0.22;
        o1.connect(g); o2.connect(g2); g2.connect(g);
        o1.start(t); o2.start(t);
        o1.stop(t + dur + 0.22); o2.stop(t + dur + 0.22);
        return {
            stop: function () { try { o1.stop(); o2.stop(); } catch (e) { } }
        };
    }
    function clickAt(ac, t, gain) {
        var g = ac.createGain();
        g.connect(ac.destination);
        g.gain.setValueAtTime(Math.max(0.02, Math.min(0.9, gain)), t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        var o = ac.createOscillator(); o.type = 'square'; o.frequency.value = 1500;
        o.connect(g); o.start(t); o.stop(t + 0.09);
        return { stop: function () { try { o.stop(); } catch (e) { } } };
    }
    /**
     * 播放谱例（或一组音符）
     * opts: { tempo, beatSeconds, gain, timbre:'piano'|'click', withTonic:false, notes:[], delay }
     * 返回 { stop(), duration, finished:Promise }
     */
    MC.play = function (parsed, opts) {
        var o = opts || {};
        var src = Array.isArray(parsed) ? { notes: parsed, tempo: o.tempo || 80 } : (parsed || {});
        var ac = audioCtx();
        var beatSec = o.beatSeconds || (60 / (o.tempo || src.tempo || 80));
        var startAt = ac.currentTime + (typeof o.delay === 'number' ? o.delay : 0.15);
        var gain = typeof o.gain === 'number' ? o.gain : 0.5;
        var timbre = o.timbre || 'piano';
        var notes = o.notes || src.notes || [];
        var stops = [];
        var endAt = startAt;
        var offsetBeat = 0;

        if (o.withTonic) {
            var tm = tonicMidi(src.key);
            stops.push(timbre === 'click' ? clickAt(ac, startAt, gain) : noteAt(ac, startAt, beatSec * 0.9, tm, gain));
            offsetBeat = 1.5;
        }
        notes.forEach(function (n) {
            if (!n || n.rest) return;
            var t = startAt + (offsetBeat + n.beat) * beatSec;
            var d = Math.max(0.08, (n.durBeats || 1) * beatSec * 0.92);
            stops.push(timbre === 'click' ? clickAt(ac, t, gain) : noteAt(ac, t, d, n.midi, gain));
            endAt = Math.max(endAt, t + d + 0.18);
        });
        var finished = new Promise(function (resolve) {
            setTimeout(resolve, Math.max(0, (endAt - ac.currentTime + 0.1) * 1000));
        });
        return {
            stop: function () { stops.forEach(function (s) { try { s.stop(); } catch (e) { } }); },
            duration: Math.max(0, endAt - startAt),
            finished: finished
        };
    };
    // 只播标准音（A 或调主音）
    MC.playTonic = function (parsed, opts) {
        var o = opts || {};
        var notes = [{ beat: 0, durBeats: 1, midi: tonicMidi(parsed && parsed.key) }];
        return MC.play({ notes: notes, tempo: (parsed && parsed.tempo) || 80 }, Object.assign({}, o, { withTonic: false }));
    };

    /* ---------------- 答案格式统一 ---------------- */
    // 支持三种输入：
    //  1) [{ beat, durBeats, midi, rest }]      —— 推荐
    //  2) [{ beat, dur:'q', pitch:'C4' }]       —— 音符名字符串
    //  3) { measures:[{ voices:{S:[…]} }] }      —— 本 app 的 hwState 结构
    MC.toNotes = function (input, opts) {
        var o = opts || {};
        var out = [];
        if (!input) return out;
        if (Array.isArray(input)) {
            input.forEach(function (n) {
                if (!n) return;
                var midi = (typeof n.midi === 'number') ? n.midi : (n.pitch ? pitchToMidi(n.pitch) : null);
                out.push({
                    beat: num(n.beat, 0),
                    durBeats: typeof n.durBeats === 'number' ? n.durBeats : (DUR_BEATS[n.dur] || 1),
                    midi: midi,
                    rest: !!n.rest
                });
            });
            return out.sort(byBeat);
        }
        if (input.measures && Array.isArray(input.measures)) {
            var bpm = num(o.beatsPerMeasure, 4) || 4;
            input.measures.forEach(function (m, mi) {
                var voices = (m && m.voices) || {};
                Object.keys(voices).forEach(function (v) {
                    (voices[v] || []).forEach(function (n) {
                        out.push({
                            beat: mi * bpm + num(n.beat, 0),
                            durBeats: (typeof n.durBeats === 'number') ? n.durBeats : (DUR_BEATS[n.dur] || 1),
                            midi: n.pitch ? pitchToMidi(n.pitch) : null,
                            rest: !!n.rest
                        });
                    });
                });
            });
            return out.sort(byBeat);
        }
        return out;
    };

    var STEP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    function byBeat(a, b) { return a.beat - b.beat; }
    function byMidi(a, b) { return (a.midi || 0) - (b.midi || 0); }
    function uniqPcs(list) {
        var s = [];
        list.forEach(function (n) {
            var pc = ((n.midi % 12) + 12) % 12;
            if (s.indexOf(pc) < 0) s.push(pc);
        });
        return s;
    }
    function midiName(midi) {
        if (typeof midi !== 'number') return '—';
        return STEP_NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);
    }
    function pitchToMidi(pitch) {
        var m = /^([A-Ga-g])([#b]*)(-?\d+)$/.exec(String(pitch || ''));
        if (!m) return null;
        var alter = 0;
        (m[2] || '').split('').forEach(function (c) { alter += (c === '#' ? 1 : -1); });
        return (parseInt(m[3], 10) + 1) * 12 + (STEP_SEMIS[m[1].toUpperCase()] || 0) + alter;
    }

    /**
     * 单题比对
     * type: 'single' | 'interval' | 'chord' | 'rhythm' | 'melody'
     * opts: { full, octaveSensitive(默认 true), tolerance(拍, 默认 0.26) }
     * 返回 { got, full, ratio, correct, detail }
     */
    MC.compare = function (type, expected, answer, opts) {
        var o = opts || {};
        var full = typeof o.full === 'number' ? o.full : 10;
        var tol = typeof o.tolerance === 'number' ? o.tolerance : 0.26;
        var octaveSensitive = o.octaveSensitive !== false;
        var exp = MC.toNotes(expected, o).filter(function (n) { return !n.rest && n.midi != null; });
        var ans = MC.toNotes(answer, o).filter(function (n) { return !n.rest && n.midi != null; });
        var ratio = 0, detail = '', hit = 0, denom = 0;

        function samePitch(a, b) {
            if (!a || !b || a.midi == null || b.midi == null) return false;
            if (octaveSensitive) return a.midi === b.midi;
            return (((a.midi % 12) + 12) % 12) === (((b.midi % 12) + 12) % 12);
        }

        if (type === 'single') {
            denom = 1;
            if (exp.length && ans.length && samePitch(exp[0], ans[0])) { hit = 1; detail = '音高正确'; }
            else detail = '应为 ' + midiName(exp[0] && exp[0].midi) + '，你写的是 ' + midiName(ans[0] && ans[0].midi);
        } else if (type === 'rhythm') {
            var eR = exp.map(function (n) { return { beat: round4(n.beat), dur: round4(n.durBeats) }; });
            var aR = ans.map(function (n) { return { beat: round4(n.beat), dur: round4(n.durBeats) }; });
            denom = Math.max(eR.length, aR.length) || 1;
            for (var i = 0; i < eR.length; i++) {
                if (aR[i] && Math.abs(eR[i].beat - aR[i].beat) <= tol && Math.abs(eR[i].dur - aR[i].dur) <= tol) hit++;
            }
            detail = '节奏命中 ' + hit + '/' + eR.length;
        } else if (type === 'chord') {
            var ep = uniqPcs(exp), ap = uniqPcs(ans);
            denom = Math.max(ep.length, ap.length) || 1;
            hit = ep.filter(function (pc) { return ap.indexOf(pc) >= 0; }).length;
            detail = '和弦音命中 ' + hit + '/' + ep.length;
        } else if (type === 'interval') {
            var e2 = exp.slice().sort(byMidi), a2 = ans.slice().sort(byMidi);
            denom = Math.max(e2.length, a2.length) || 1;
            for (var j = 0; j < e2.length; j++) if (a2[j] && samePitch(e2[j], a2[j])) hit++;
            detail = '音数命中 ' + hit + '/' + e2.length;
        } else {
            var eM = exp.slice().sort(byBeat), aM = ans.slice().sort(byBeat);
            denom = Math.max(eM.length, aM.length) || 1;
            for (var k = 0; k < eM.length; k++) {
                var b = aM[k];
                if (!b) continue;
                var pOk = samePitch(eM[k], b);
                var dOk = Math.abs(eM[k].durBeats - b.durBeats) <= tol;
                if (pOk && dOk) hit += 1;
                else if (pOk || dOk) hit += 0.5;
            }
            detail = '音符命中 ' + (Math.round(hit * 10) / 10) + '/' + eM.length;
        }
        ratio = denom ? Math.min(1, hit / denom) : 0;
        return {
            type: type,
            full: full,
            got: Math.round(full * ratio * 10) / 10,
            ratio: Math.round(ratio * 1000) / 1000,
            correct: ratio >= 0.999,
            detail: detail,
            expectedCount: exp.length,
            answerCount: ans.length
        };
    };

    /**
     * 整份作业评分
     * assignment = { id, title, questions:[{ id, type, score, xml|parsed, octaveSensitive? }] }
     * answers    = { [questionId]: notes }（notes 支持 MC.toNotes 的三种格式）
     * 返回 { total, full, byType:{ [type]:{label,got,full,correct,count} }, details:[…] }
     */
    MC.scoreAssignment = function (assignment, answers, opts) {
        var byType = {}, details = [], total = 0, fullTotal = 0;
        var qs = (assignment && assignment.questions) || [];
        qs.forEach(function (q) {
            var parsed = q.parsed || (q.xml ? MC.parse(q.xml) : null);
            var expected = q.expected || (parsed ? parsed.notes : []);
            var ans = (answers && answers[q.id]) || [];
            var r = MC.compare(q.type, expected, ans, {
                full: typeof q.score === 'number' ? q.score : 10,
                octaveSensitive: q.octaveSensitive,
                tolerance: q.tolerance,
                beatsPerMeasure: parsed ? parsed.beatsPerMeasure : undefined
            });
            total += r.got;
            fullTotal += r.full;
            if (!byType[q.type]) byType[q.type] = { label: MC.TYPE_LABEL[q.type] || q.type, got: 0, full: 0, correct: 0, count: 0 };
            var bt = byType[q.type];
            bt.got += r.got;
            bt.full += r.full;
            bt.count++;
            if (r.correct) bt.correct++;
            details.push({ id: q.id, type: q.type, got: r.got, full: r.full, ratio: r.ratio, detail: r.detail });
        });
        return {
            total: Math.round(total * 10) / 10,
            full: Math.round(fullTotal * 10) / 10,
            byType: byType,
            details: details
        };
    };

    MC.pitchToMidi = pitchToMidi;
    MC.midiName = midiName;
    MC.TYPE_ORDER = ['single', 'interval', 'chord', 'rhythm', 'melody'];

    global.MusicXmlCore = MC;
})(typeof window !== 'undefined' ? window : this);

