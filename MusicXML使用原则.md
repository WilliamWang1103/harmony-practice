# MusicXML 使用原则（听辨作业通用规范 v1.0）

> 适用范围：本项目（和声训练）与兄弟项目「听音训练 App」共用。
> 配套参考实现：`lib/musicxml-core.js`（解析 / 渲染 / 播放 / 判分）、`lib/vexflow-min.js`（五线谱，可选）。
> 回归测试：`tests/musicxml-core-test.html`（26 条断言，改完模块请跑一遍）。

---

## 一、总原则（先看这 5 条）

1. **一份谱例 = 一道题**。MusicXML 文件就是这道题的「唯一事实来源」：既用来播放（听），也当标准答案（判分），也用来回看（渲染）。
2. **不另存答案文本**。答案就是谱面本身，避免"谱例改了答案没改"。
3. **判分只依赖三个量**：`midi`（音高）、`beat`（起点，拍）、`durBeats`（时值，拍）。指法、力度、连音线等不参与评分。
4. **做题时不显示标准谱面**，只显示空白五线谱（可给调号/拍号）；交卷后才显示对照。
5. **所有听辨题统一走同一套解析/判分函数**，不要各题型各写一套。

---

## 二、MusicXML 能不能出声？

- MusicXML 是**乐谱交换格式**，本身**不含音频**。
- 出声需要三步：**解析**（拿到音高/起点/时值/速度）→ **调度**（按拍换算成秒）→ **合成**（Web Audio 振荡器）。
- 参考实现 `MusicXmlCore.play(parsed, opts)`：
  - 三角波 + 正弦泛音 + ADSR 包络，接近钢琴音色；
  - 同拍的音**同时发声**（和弦），不同拍按顺序（旋律/音程）；
  - `timbre:'click'` 可切换成"嗒"声（节奏题更清楚）；
  - `withTonic:true` 先给调主音（听写常用）。
- 想换更好的音色：只替换 `play()` 内部的合成器即可，**入参和返回保持不变**，上层代码不用改。

---

## 三、制谱原则（老师用 Sibelius / MuseScore 导出）

### 3.1 通用要求
- 必须是 **`score-partwise`**（两个软件默认导出即是）；单声部（一个 `part`）即可。
- 每个文件第一小节必须带完整的 `<attributes>`：
  `divisions`、`key/fifths`、`key/mode`、`time/beats`、`time/beat-type`、`clef`。
- 建议写 `<sound tempo="72"/>`；不写则默认 80。
- **每小节时值必须填满**（不够用休止符补齐），否则后续音符会错位。
- 不用装饰音（grace）、反复记号、谱号变换；多声部只允许 `backup/forward` 这种标准写法。
- 连音线：`<tie type="stop">` 的延续音会被自动忽略（不会重复计入答案）。
- 文件名：`作业号-题号_题型.musicxml`，例如 `A1-03_chord.musicxml`；不要含空格和斜杠。

### 3.2 五种题型怎么写

| 题型 | `type` | 谱面写法 | 判分依据 |
|---|---|---|---|
| 单音听辨 | `single` | 1 小节、1 个音（时值随意，建议全音符） | 音高（默认含八度） |
| 音程音准听辨 | `interval` | 和声音程：两个音**同拍**，第二个加 `<chord/>`；旋律音程：先后写 | 两个音高（不比较先后） |
| 和弦音准听辨 | `chord` | 3–4 个音**同拍**（每个都加 `<chord/>`） | 音级集合（不含八度、顺序） |
| 节奏听辨 | `rhythm` | 音高随意（如全部 C5），重点写时值与休止 | `beat` + `durBeats`，不看音高 |
| 旋律听辨 | `melody` | 单声部，1–8 小节 | 音高 + 时值 |

补充：
- **和弦题**建议用原位三和弦/七和弦，全部写在一个拍点上，不要跨拍。
- **节奏题**若想更好听，可以用固定音高（如 C5）或打击乐音色；判分不受音高影响。
- **旋律题**跨小节连音支持，但会合并成一个音，若想考"长音"请在同小节内写长时值。

---

## 四、解析后的数据模型（各题型共用）

```js
const parsed = MusicXmlCore.parse(xmlText);
```

| 字段 | 说明 |
|---|---|
| `title` | 作品标题（`work-title`） |
| `divisions` | 每拍的分割数（每份文件可能不同） |
| `tempo` | 速度（`sound@tempo` 或 `metronome`，默认 80） |
| `key` | `{ fifths, major, spec, tonic, keyName }` |
| `keySpec` | VexFlow 用：`'C'` / `'Bb'` / `'Am'` … |
| `keyName` | 显示用：`'C大调'` / `'A小调'` |
| `timeSig` | `'4/4'`、`'3/4'` … |
| `beatsPerMeasure` | 每小节拍数（首段拍号） |
| `measures[]` | `{ index, startBeat, beats, notes[] }` |
| `notes[]` | **扁平音符表**，见下 |
| `groups[]` | 同拍聚合（单音/音程/和弦题直接用） |

**音符对象**：
```js
{ index, measure, beat, durBeats, dur, midi, pitch, vex, rest, staff }
// beat     全局拍位（第 2 小节在 4/4 下从 4 开始）
// durBeats 精确拍数（1 = 四分音符）
// dur      符号（'w','hd','h','qd','q','8d','8','16'）
// midi     中央 C = 60；pitch 形如 'C4'；vex 形如 'c/4'（给 VexFlow）
```

---

## 五、播放原则

```js
MusicXmlCore.unlockAudio();                      // 移动端：必须在用户点击里先调一次
const handle = MusicXmlCore.play(parsed, {
    tempo: 72,          // 不传就用文件里的速度
    withTonic: true,    // 先给调主音
    timbre: 'piano',    // 'piano' | 'click'
    gain: 0.5
});
handle.stop();          // 中途停止
handle.finished.then(() => { /* 播完 */ });
```

- 每个音的出声时刻 = `start + beat × (60 / tempo)`，时值 = `durBeats × (60 / tempo)`。
- 同拍的音同时响（和弦），不同拍依次响（旋律、旋律音程）。
- 建议每题限制播放次数（如 3 次），并把次数记进作答数据（体现"听几遍"）。
- iOS / 微信内置浏览器：必须用户点按钮后才能出声；页面加载时的自动播放会被拦截。

---

## 六、判分原则

### 6.1 单题

```js
const r = MusicXmlCore.compare(type, 标准答案音符, 学生答案音符, {
    full: 10,             // 本题分值
    octaveSensitive: true,// 是否比较八度（默认 true）；和弦/音程可设 false
    tolerance: 0.26       // 拍位容差（约一个十六分音符）
});
// r = { got, full, ratio, correct, detail }
```

| 题型 | 规则 | 示例 |
|---|---|---|
| `single` | 1 个音，音高一致得满分 | 4 分题：对 → 4，错 → 0 |
| `interval` | 两音排序后逐音比对，按命中比例给分 | 2 个对 → 满分；对 1 个 → 50% |
| `chord` | 音级集合交集 ÷ max(标准数, 学生数) | 三音和弦对 2 个 → 2/3 |
| `rhythm` | 按位置比 `beat + durBeats`，不看音高 | 3 个位置对 2 个 → 2/3 |
| `melody` | 逐音比音高+时值：全对 1 分，只对一半 0.5 分 | 6 音对 3 音 → 50% |

- **容差**：`tolerance` 默认 0.26 拍，比较时用「差值 ≤ 容差」而不是 `===`。
- **八度**：单音题一般要听音区 → 保持 `octaveSensitive: true`；和弦/节奏题建议 `false`。

### 6.2 整份作业

```js
const result = MusicXmlCore.scoreAssignment(assignment, answers);
// result = {
//   total: 78.5, full: 100,
//   byType: {
//     single:   { label:'单音听辨',   got: …, full: …, correct: …, count: … },
//     interval: { … }, chord: { … }, rhythm: { … }, melody: { … }
//   },
//   details: [ { id, type, got, full, ratio, detail }, … ]
// }
```

- `answers` 形如 `{ 'A1-01': [ {beat,durBeats,midi}, … ], … }`；
  也兼容本项目的 `{ measures:[{voices:{S:[…]}}] }` 结构（`toNotes` 会自动转换）。
- 建议分值：单音 5、音程 10、和弦 10、节奏 10、旋律 20（可按作业调整，总分自定）。
- 结果页展示：总分 + 分题型得分 + 逐题 `detail`（如"应为 C4，你写的是 D4""和弦音命中 2/3"）。

---

## 七、渲染原则

```js
MusicXmlCore.renderStaff(el, parsed, {
    showNotes: false,   // 做题时：只画空白五线谱
    clef: 'treble',     // 'treble' | 'bass'
    maxWidth: 900,
    keySpec: true,      // 是否画调号
    timeSig: true       // 是否画拍号
});
```

- **做题时 `showNotes:false`**（否则不用听）；交卷后传 `true` 显示标准答案。
- 没有 VexFlow 时模块自动降级为文字提示，不影响解析和判分。
- 单行小节数按宽度自动计算；旋律题跨行显示。

---

## 八、作业数据结构（建议）

`homework-data.js`：
```js
window.__HOMEWORK_DATA__ = [
  {
    id: 'A1',
    title: '作业一 · 单音与音程',
    due: '2026-12-20',
    questions: [
      { id: 'A1-01', type: 'single',   score: 5,  file: 'homework/A1/01_single.musicxml',   clef: 'treble' },
      { id: 'A1-02', type: 'interval', score: 10, file: 'homework/A1/02_interval.musicxml' },
      { id: 'A1-03', type: 'chord',    score: 10, file: 'homework/A1/03_chord.musicxml' },
      { id: 'A1-04', type: 'rhythm',   score: 10, file: 'homework/A1/04_rhythm.musicxml', timbre: 'click' },
      { id: 'A1-05', type: 'melody',   score: 20, file: 'homework/A1/05_melody.musicxml' }
    ]
  },
  { id: 'A2', title: '作业二 · …', questions: [ … ] },
  { id: 'A3', … }, { id: 'A4', … }
];
```

- 每个作业固定 5 道题（五种题型各一）或按需增减；**题目固定、不随机**。
- 页面启动时读取 XML → `parse` → 缓存 `parsed`（`q.parsed = parsed`），判分时直接复用。
- 目录建议：`homework/A1/01_single.musicxml`（作业号/题号_题型）。

---

## 九、听音 App 接入步骤（从零到能判分）

### 第 1 步：复制文件
把本仓库的这两个文件复制到听音 app（保持目录）：
```
lib/musicxml-core.js     ← 必需
lib/vexflow-min.js       ← 需要画五线谱时才要（约 1MB）
tests/musicxml-core-test.html  ← 可选，回归用
```

### 第 2 步：页面引入
```html
<script src="lib/vexflow-min.js"></script>
<script src="lib/musicxml-core.js"></script>
<script src="homework-data.js"></script>
```

### 第 3 步：准备题目
`homework/A1/01_single.musicxml` … 每个文件一道题（见第三节写法）。
`homework-data.js` 写 4 个作业（见第八节结构）。

### 第 4 步：加载并解析（进入作业时一次）
```js
async function loadAssignment(a) {
    for (const q of a.questions) {
        const xml = await fetch(q.file).then(r => r.text());   // 或 MusicXmlCore.readFile(文件对象)
        q.parsed = MusicXmlCore.parse(xml);
    }
    return a;
}
```

### 第 5 步：渲染空白五线谱
```js
MusicXmlCore.renderStaff(el, q.parsed, { showNotes: false, clef: q.clef || 'treble' });
```

### 第 6 步：播放
```js
btnPlay.addEventListener('click', () => {
    MusicXmlCore.unlockAudio();                 // 关键：用户手势里解锁
    const h = MusicXmlCore.play(q.parsed, { withTonic: true, timbre: q.timbre || 'piano' });
    playCount[q.id] = (playCount[q.id] || 0) + 1;
});
```

### 第 7 步：学生作答
复用你现有的「点五线谱写音符」组件，最终产出：
```js
answers[q.id] = [ { beat: 0, durBeats: 1, midi: 72 }, … ];   // 推荐格式
```
（如果组件保存的是 `{measures:[{voices:{S:[…]}}]}`，直接传也行，`toNotes` 会自动转。）

### 第 8 步：判分
```js
const result = MusicXmlCore.scoreAssignment(assignment, answers);
// result.total / result.full / result.byType / result.details
```

### 第 9 步：结果页
- 顶部：总分（`result.total / result.full`）
- 分题型：遍历 `MusicXmlCore.TYPE_ORDER`，取 `result.byType[t]`（没有就跳过）
- 逐题对照：标准答案 `renderStaff(el, q.parsed, {showNotes:true})` + 学生答案 `renderStaff(el, {measures:…}, {showNotes:true})`

### 第 10 步：保存与回归
- 作答/成绩存 `localStorage`：`listening_hw_<学校|班级|姓名>`（按用户隔离）。
- 改完模块后打开 `tests/musicxml-core-test.html`，必须 **26/26 通过**。

---

## 十、常见坑（务必看）

1. **`divisions` 每份文件不同**：必须用文件里的值折算拍数（模块已处理，自己写代码时别硬编码）。
2. **小节时值不满** → 后面所有音符错位；导出前在 Sibelius 里检查小节是否"满"。
3. **缺 `<mode>` 会被当成大调**：小调题必须显式写 `minor`。
4. **和弦必须用 `<chord/>`**，否则会被当作先后排列的音（判分直接错）。
5. **跨小节连音**：`tie stop` 会被忽略（视为同一个音的延续）；想考长音请写长时值。
6. **拍位是全局的**：第 2 小节在 4/4 下从 4.0 开始；比较学生答案时不要按小节重新从 0 开始（除非你也把标准答案按小节切了）。
7. **浮点误差**：比较用容差（0.26 拍），不要用 `===`。
8. **移动端音频**：iOS/微信必须用户点击后才能出声；记得 `unlockAudio()`。
9. **一个文件一道题**：不要把整份作业放一个文件，题号会乱。
10. **文件名**：不要空格/斜杠/中文标点，建议 `01_single.musicxml`。

---

## 十一、API 速查

| API | 作用 |
|---|---|
| `MusicXmlCore.parse(xmlText)` | 解析 MusicXML → 结构化数据（见第四节） |
| `MusicXmlCore.readFile(file)` | 读文件（支持 `.mxl`，需 JSZip） |
| `MusicXmlCore.renderStaff(el, parsed, opts)` | 画五线谱（`showNotes` 控制是否显示音符） |
| `MusicXmlCore.play(parsed, opts)` | 播放（返回 `{stop, duration, finished}`） |
| `MusicXmlCore.playTonic(parsed, opts)` | 只播调主音 |
| `MusicXmlCore.unlockAudio()` | 移动端解锁音频（用户手势里调用） |
| `MusicXmlCore.compare(type, exp, ans, opts)` | 单题判分 |
| `MusicXmlCore.scoreAssignment(assignment, answers)` | 整份作业判分（总分 + 分题型） |
| `MusicXmlCore.toNotes(input, opts)` | 统一学生答案格式 |
| `MusicXmlCore.pitchToMidi('C4')` / `midiName(60)` | 音名 ⇄ MIDI |
| `MusicXmlCore.keyInfo(fifths, mode)` | 调号信息 |
| `MusicXmlCore.TYPE_LABEL` / `TYPE_ORDER` | 题型中文名 / 顺序 |

---

## 十二、如何"调用本文件夹里的原则文件"

两种方式，任选：

**方式 A：直接引用（推荐，改一处两边同步）**
在听音 app 的 HTML 里用相对路径指向本仓库：
```html
<script src="../APP_HarmonyPractice_SiBoSuoBin/lib/vexflow-min.js"></script>
<script src="../APP_HarmonyPractice_SiBoSuoBin/lib/musicxml-core.js"></script>
```
⚠️ 前提是两个项目在同一父目录下，且用本地服务器打开（`file://` 跨目录可能被浏览器限制）。
发布到线上时，把两个 js 复制进听音 app 更稳妥。

**方式 B：复制一份（推荐上线前）**
把 `lib/musicxml-core.js`（+ 可选 `lib/vexflow-min.js`）复制到听音 app 的 `lib/` 下，
以后本仓库升级模块时，按本文档「十一、API 速查」对比一次即可（接口保持一致，只有 bug 修复和新增）。

> 本文件（`MusicXML使用原则.md`）是**规范**，不是可执行代码；真正"调用"的是 `lib/musicxml-core.js`。
> 需要示范可运行页面，直接打开 `tests/musicxml-core-test.html` 看 26 条断言即可。


