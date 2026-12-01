// Group 5 — Final presentation deck (12/2–3). 16:9, Calibri, Northwestern purple. Style after the course examples: short titles, one visual per slide, key phrases, section dividers.
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/6307a341-66a7-4080-859d-c202e9a11dd6_03facb7c-deb0-4209-b94d-9d8c6ed3f7ad/pptx/scripts/apply_theme.js");

const THEME = { name: "Group5 Purple", headFontFace: "Calibri", bodyFontFace: "Calibri",
  colors: { dk1: "1F1F1F", lt1: "FFFFFF", dk2: "4E2A84", lt2: "EFEBF5", accent1: "4E2A84", accent2: "ED7D31", accent3: "7A5AA6", accent4: "B6A6D1", accent5: "5B9BD5", accent6: "70AD47", hlink: "4E2A84", folHlink: "7A5AA6" } };
const PURPLE = "4E2A84", LILAC = "EFEBF5", ORANGE = "ED7D31", PEACH = "FDF1E8", INK = "1F1F1F", GREY = "595959", LIGHTGREY = "D9D9D9", PALE = "B6A6D1", TINT = "F5F2F9", DEEP = "3B1F66";

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.theme = { headFontFace: "Calibri", bodyFontFace: "Calibri" };
pres.author = "Group 5"; pres.title = "Predicting Bail and Remand Decisions at NYC Arraignments";
const C = pres.SchemeColor;

pres.defineSlideMaster({ title: "TITLE", background: { color: "FFFFFF" } });
pres.defineSlideMaster({ title: "CONTENT", background: { color: "FFFFFF" }, margin: [0.4, 0.4, 0.5, 0.4],
  objects: [
    { rect: { x: 0, y: 0, w: 10, h: 0.4, fill: { color: PURPLE } } },
    { rect: { x: 0, y: 0.4, w: 10, h: 0.035, fill: { color: ORANGE } } },
    { rect: { x: 0.4, y: 0.08, w: 0.06, h: 0.24, fill: { color: ORANGE } } },
    { placeholder: { options: { name: "title", type: "title", x: 0.4, y: 0.55, w: 9.2, h: 0.6, fontSize: 24, bold: true, color: C.text2, margin: 0, valign: "middle", align: "left" }, text: "" } },
    { text: { text: "SE_POL 408 · Group 5", options: { x: 0.4, y: 5.28, w: 5, h: 0.25, fontSize: 9, color: GREY, margin: 0 } } },
  ],
  slideNumber: { x: 9.2, y: 5.26, w: 0.5, h: 0.28, fontSize: 10, color: GREY } });
pres.defineSlideMaster({ title: "SECTION", background: { color: "FFFFFF" }, objects: [
  { rect: { x: 0, y: 0, w: 10, h: 1.0, fill: { color: PURPLE } } },
  { rect: { x: 0, y: 4.6, w: 10, h: 1.025, fill: { color: PURPLE } } },
  { rect: { x: 0, y: 1.0, w: 10, h: 0.04, fill: { color: ORANGE } } },
  { rect: { x: 0, y: 4.56, w: 10, h: 0.04, fill: { color: ORANGE } } },
] });

// ---------- helpers ----------
const SCRIPTS = require("./scripts.js");
function notesWith(keys, facts) { const ks = Array.isArray(keys) ? keys : [keys]; const sc = ks.map(k => SCRIPTS[k]).filter(Boolean).join("\n\n"); return (sc ? "SCRIPT:\n" + sc + "\n\n— facts and sources —\n" : "") + facts; }
let PART = "";
let SECTION = "";
function section(name) { pres.addSection({ title: name }); SECTION = name; }
function titled(label, title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: SECTION || label });
  s.addText(label, { x: 0.55, y: 0.06, w: 9, h: 0.28, fontSize: 10.5, color: "FFFFFF", charSpacing: 3, margin: 0, valign: "middle", isTextBox: true, objectName: "section strip" });
  s.addText(title, { placeholder: "title" });
  s.__title = title;
  return s;
}
function divider(n, name, sub) {
  pres.addSection({ title: name }); PART = name;
  const s = pres.addSlide({ masterName: "SECTION", sectionTitle: name });
  s.addText(String(n), { x: 1.2, y: 1.35, w: 2.2, h: 2.4, fontSize: 120, bold: true, italic: true, color: PURPLE, margin: 0, valign: "middle", align: "center", isTextBox: true, objectName: "part number" });
  s.addText("Part 0" + n + "  ▶▶▶", { x: 3.6, y: 1.75, w: 5, h: 0.4, fontSize: 16, color: ORANGE, bold: true, margin: 0, isTextBox: true, objectName: "part label" });
  s.addText(name, { x: 3.6, y: 2.15, w: 6, h: 0.8, fontSize: 36, bold: true, color: PURPLE, margin: 0, isTextBox: true, objectName: "part name" });
  if (sub) s.addText(sub, { x: 3.6, y: 2.95, w: 6, h: 0.8, fontSize: 15, color: GREY, margin: 0, isTextBox: true, objectName: "part sub" });
  return s;
}
// "**bold**" markup → runs
function runs(text, extra = {}) {
  const out = []; const parts = String(text).split("**");
  parts.forEach((p, i) => { if (p) out.push({ text: p, options: { bold: i % 2 === 1, ...extra } }); });
  return out;
}
function keys(s, items, x, y, w, h, size = 18) {
  const arr = [];
  items.forEach((t, i) => {
    const r = runs(t);
    r.forEach(q => { q.options.paraSpaceAfter = 10; });
    if (i < items.length - 1) r[r.length - 1].options.breakLine = true;
    arr.push(...r);
  });
  s.addText(arr, { x, y, w, h, fontSize: size, color: INK, valign: "top", margin: 0.02, isTextBox: true, objectName: "keys " + String(items[0]).slice(0, 20) });
}
function takeaway(s, text, y = 4.55, x = 0.4, w = 9.2, h = 0.6, size = 15) {
  s.addShape(pres.ShapeType.rect, { x, y, w: 0.08, h, fill: { color: ORANGE }, line: { color: ORANGE }, objectName: "takeaway bar" });
  s.addShape(pres.ShapeType.rect, { x: x + 0.08, y, w: w - 0.08, h, fill: { color: TINT }, line: { color: TINT }, objectName: "takeaway fill" });
  s.addText(runs(text, { color: PURPLE }), { x: x + 0.2, y, w: w - 0.3, h, fontSize: size, valign: "middle", margin: 0, isTextBox: true, objectName: "takeaway " + text.slice(0, 20) });
}
function bubble(s, who, text, y, col, fill, italic, x = 0.4, w = 9.2, fs = 13) {
  s.addShape(pres.ShapeType.ellipse, { x, y: y + 0.03, w: 0.4, h: 0.4, fill: { color: col }, line: { color: col }, objectName: "speaker " + who });
  s.addText(who[0], { x, y: y + 0.03, w: 0.4, h: 0.4, fontSize: 16, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "mark " + who });
  s.addShape(pres.ShapeType.roundRect, { x: x + 0.52, y, w: w - 0.52, h: 0.46, fill: { color: fill }, line: { color: col, width: 0.75 }, rectRadius: 0.08, objectName: "bubble " + who });
  s.addText([{ text: who + ": ", options: { bold: true, color: col } }, { text, options: { italic, color: INK } }],
    { x: x + 0.62, y, w: w - 0.72, h: 0.46, fontSize: fs, valign: "middle", margin: 0, isTextBox: true, objectName: "bubble text " + who });
}
function h3(s, text, x, y, w) { s.addText(text, { x, y, w, h: 0.32, fontSize: 15, bold: true, color: PURPLE, margin: 0, isTextBox: true, objectName: "h " + text.slice(0, 25) }); }
function bullets(s, items, x, y, w, h, size = 18) {
  s.addText(items.map((t, i) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: i < items.length - 1, paraSpaceAfter: 6 } })),
    { x, y, w, h, fontSize: size, color: INK, valign: "top", margin: 0.02, isTextBox: true, objectName: "bullets " + String(items[0]).slice(0, 20) });
}
function rich(s, r, x, y, w, h, size = 18) {
  s.addText(r, { x, y, w, h, fontSize: size, color: INK, valign: "top", margin: 0.02, isTextBox: true, paraSpaceAfter: 6, objectName: "rich " + String(r[0].text).slice(0, 20) });
}
function table(s, rows, x, y, w, colW, opts = {}) {
  const fs = opts.fs ?? 14;
  const head = rows[0].map(t => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: PURPLE }, fontSize: fs, align: "left", valign: "middle" } }));
  const body = rows.slice(1).map((r, i) => r.map((t, j) => {
    const o = { fontSize: fs, color: INK, fill: { color: i % 2 ? "FFFFFF" : TINT }, align: "left", valign: "middle" };
    if (opts.boldRows && opts.boldRows.includes(i)) o.bold = true;
    if (opts.rightCols && opts.rightCols.includes(j)) o.align = "right";
    return typeof t === "object" ? { text: t.text, options: { ...o, ...t.options } } : { text: String(t), options: o };
  }));
  s.addTable([head, ...body], { x, y, w, colW, border: { type: "solid", pt: 0.5, color: LIGHTGREY }, rowH: opts.rowH ?? 0.3, margin: 0.04, autoPage: false, objectName: opts.name ?? "table" });
}
function note(s, text, x, y, w, h = 0.4, size = 11) {
  s.addText(text, { x, y, w, h, fontSize: size, color: GREY, margin: 0, isTextBox: true, objectName: "note " + text.slice(0, 20) });
}
const chartText = { dataLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", catAxisLabelFontFace: "+mn-lt", valAxisLabelColor: GREY, catAxisLabelColor: INK, valGridLine: { color: "E6E6E6", size: 0.5 }, catGridLine: { style: "none" } };

// =====================================================================
// 1  Title + team and collaboration
// =====================================================================
section("Introduction");
{
  const s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Introduction" });
  s.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 10, h: 1.3, fill: { color: PURPLE }, line: { color: PURPLE }, objectName: "band top" });
  s.addShape(pres.ShapeType.rect, { x: 0, y: 1.3, w: 10, h: 0.05, fill: { color: ORANGE }, line: { color: ORANGE }, objectName: "band line" });
  s.addText("Northwestern University · SE_POL 408 · Fall 2026 · Group 5", { x: 0.6, y: 0.45, w: 8.8, h: 0.4, fontSize: 13, color: "E6DDF2", charSpacing: 2, margin: 0, isTextBox: true, objectName: "course" });
  s.addText("Predicting Bail and Remand Decisions at NYC Arraignments", { x: 0.6, y: 1.45, w: 8.8, h: 0.8, fontSize: 26, bold: true, color: PURPLE, margin: 0, valign: "middle", isTextBox: true, objectName: "title" });
  table(s, [
    ["Member", "Role", "Presents"],
    ["Yiling Long", "Data pipeline, sample rules, final test, repository", "Slides 1–3"],
    ["Xinhui Zong", "Features, leakage rules, literature check", "Slides 4–6"],
    ["Shuyi Niu", "Baseline models, evaluation, model comparison", "Slides 7–9"],
    ["Yixuan Wen", "Court and judge analysis, fairness audit", "Slides 10–11"],
    ["Yanqi Wu", "Ensemble models, importance, deck", "Slides 12–13, Q&A"],
  ], 0.6, 2.4, 8.8, [1.7, 5.2, 1.9], { fs: 14, rowH: 0.34, name: "team" });
  takeaway(s, "One repo · one branch each · every PR reviewed · full re-run each milestone", 4.6, 0.6, 8.8, 0.5, 18);
  s.addText("Instructor: Dr. Ruhan Circi · December 2026 · github.com/POL408-Team5/ny-pretrial-detention", { x: 0.6, y: 5.2, w: 8.8, h: 0.3, fontSize: 10, color: GREY, margin: 0, isTextBox: true, objectName: "meta" });
  s.addNotes(notesWith(["__title__", "Five people, one repository"], `[Speaker A — ~1 min] Title, team, how we worked. AI tools for code and checking; every number from our own code.

AI Use Statement (Group 5)
Tools: Claude (Anthropic) — Yiling; Codex (OpenAI) — Shuyi, Yanqi, Yixuan, Xinhui.
Used for: writing and reviewing code (sample construction, feature pipeline, model training, evaluation, fairness functions, the locked final-test workflow), re-checking numbers against result files, drafting documentation and slides, and checking legal background and citations against primary sources. Every model was trained and every number here was produced by our own code in the repository; the per-task log is AI_Use_Statement.md.
Done ourselves: the question and target, sample rules, feature sets, metric and validation design, PR reviews, the model choice, and freezing the specification before the one-time 2024 test.
Example prompt (Yiling → Claude): "Refit the frozen XGBoost on 2021–2023 with judge_id_final, score 2024 once, and refuse to run unless the frozen spec is committed and no test has been run before."
Fixed or rejected: the AI cast the hexadecimal case ID to an integer (kept as text); it proposed using 2023 data for early stopping (rejected: that would leak the model-selection year).`));
}

// =====================================================================
// 2  Policy problem (1): one arrest, one decision
// =====================================================================
{
  const s = titled("Policy problem", "After an arrest, one judge decides within 24 hours");
  bubble(s, "Maya, public defender", "I represent Mr. Gru tomorrow. Will the judge set bail?", 1.3, ORANGE, PEACH, true, 0.4, 9.2, 16);
  s.addText(runs("**Mr. Gru** (a composite case): Queens · 30 · weapon possession, violent felony · no record"), { x: 0.4, y: 1.9, w: 9.2, h: 0.4, fontSize: 18, color: INK, margin: 0, valign: "middle", isTextBox: true, objectName: "gru line" });
  const steps = [
    ["1  Arrest", "In court within **24 hours**"],
    ["2  Arraignment", "One of four: **release, conditions, bail, remand**"],
    ["3  The rule", "Bail only for **“qualifying offenses”**"],
    ["4  The stakes", "Detention: **+13 pts** conviction"],
  ];
  const x0 = 0.4, gap = 0.14, w = (9.2 - 3 * gap) / 4, y0 = 2.45;
  steps.forEach(([t, body], i) => {
    const x = x0 + i * (w + gap), hot = i === 1;
    s.addShape(pres.ShapeType.roundRect, { x, y: y0, w, h: 1.75, fill: { color: hot ? LILAC : "FFFFFF" }, line: { color: hot ? PURPLE : LIGHTGREY, width: hot ? 1.5 : 0.75 }, rectRadius: 0.06, objectName: "step box " + (i + 1) });
    s.addText(t, { x: x + 0.12, y: y0 + 0.1, w: w - 0.24, h: 0.35, fontSize: 18, bold: true, color: PURPLE, margin: 0, isTextBox: true, objectName: "step title " + (i + 1) });
    s.addText(runs(body), { x: x + 0.12, y: y0 + 0.5, w: w - 0.24, h: 1.2, fontSize: 18, color: INK, valign: "top", margin: 0, isTextBox: true, objectName: "step body " + (i + 1) });
    if (i < 3) s.addShape(pres.ShapeType.rightArrow, { x: x + w - 0.02, y: y0 + 0.75, w: gap + 0.04, h: 0.28, fill: { color: PALE }, line: { color: PALE }, objectName: "arrow " + (i + 1) });
  });
  takeaway(s, "We predict **step 2**: bail or remand, yes or no.", 4.35, 0.4, 9.2, 0.5, 18);
  note(s, "CPL § 140.20(1); People ex rel. Maxian v. Brown, 77 N.Y.2d 422 (1991); CPL § 500.10(5); CPL § 510.10 (as amended 2020–23); Leslie & Pope (2017).", 0.4, 4.95, 9.2, 0.35, 9.5);
  s.addNotes(notesWith(["Meet Mr. Gru", "After an arrest: 24 hours, one judge, four options"], `[Speaker A — ~1.5 min] Composite profile built from common values in the data; we never show a single real docket. 1,745 matching 2024 cases, 49% bail or remand (reports/a108_case_scenario_variants.csv).
The 1,745 matching cases and their 49% were computed after the one-time 2024 test run, as a descriptive check only; nothing in 2024 was looked at before the test.
Steps: CPL 140.20(1) "without unnecessary delay"; Maxian (1991) > 24 h presumptively unnecessary; CPL 500.10(5) securing order = sheriff / bail / ROR / non-monetary conditions; CPL 510.10 qualifying offenses, standard = return to court; Leslie & Pope (2017) ~1 M NYC cases, +13 pts felony conviction, 40% of the Black–White prison gap. Checked against official text (docs/背景与文献核实.md, L17–L19, R5).`));
}

// =====================================================================
// 3  Policy problem (2): who is affected, what decision we inform
// =====================================================================
{
  const s = titled("Policy problem", "The users are outside the decision");
  s.addShape(pres.ShapeType.roundRect, { x: 0.4, y: 1.35, w: 4.45, h: 1.9, fill: { color: PEACH }, line: { color: ORANGE, width: 1 }, rectRadius: 0.08, objectName: "before box" });
  s.addText("Before: the defense", { x: 0.6, y: 1.45, w: 4.0, h: 0.4, fontSize: 18, bold: true, color: ORANGE, margin: 0, isTextBox: true, objectName: "before h" });
  keys(s, ["What does this court **usually do** with a case like this?", "What to **prepare tonight**"], 0.6, 1.9, 4.1, 1.3, 18);
  s.addShape(pres.ShapeType.roundRect, { x: 5.15, y: 1.35, w: 4.45, h: 1.9, fill: { color: LILAC }, line: { color: PURPLE, width: 1 }, rectRadius: 0.08, objectName: "after box" });
  s.addText("After: court oversight", { x: 5.35, y: 1.45, w: 4.0, h: 0.4, fontSize: 18, bold: true, color: PURPLE, margin: 0, isTextBox: true, objectName: "after h" });
  keys(s, ["Do **similar cases** get similar outcomes?", "Across **boroughs**, across **judges**"], 5.35, 1.9, 4.1, 1.3, 18);
  s.addText("The judge does not need a prediction of their own decision.", { x: 0.4, y: 3.4, w: 9.2, h: 0.4, fontSize: 18, italic: true, color: GREY, margin: 0, isTextBox: true, objectName: "judge line" });
  takeaway(s, "Question: **how predictable** is the decision from the case — and **how much do borough and judge add**?", 3.95, 0.4, 9.2, 0.9, 18);
  s.addNotes(notesWith(["Who would use a prediction, and our question"], `[Speaker A — ~45 s] Who is affected: the defendant (Leslie & Pope; Dobbie et al.). Two users outside the decision. Answers the instructor's feedback point 1: the target is the judge's decision; the users are not the judge.`));
}

// =====================================================================
// 4  Literature
// =====================================================================
{
  const s = titled("Literature", "Prior work: what detention does. Ours: how it is decided");
  table(s, [
    ["Source", "Finding", "Our use"],
    ["Leslie & Pope (2017)\nJ. Law & Econ. 60(3)", "NYC, ~1 million cases: detention raises felony conviction by 13 points", "Why the decision matters"],
    ["Kleinberg et al. (2018)\nQJE 133(1)", "NYC 2008–13: predicted failure to appear and judges’ release decisions", "Closest prior work, pre-reform"],
    ["Arnold, Dobbie & Yang (2018)\nQJE 133(4)", "Miami and Philadelphia, random judge assignment: bias against Black defendants", "Why we audit errors by race"],
  ], 0.4, 1.35, 9.2, [2.6, 4.2, 2.4], { fs: 14, rowH: 0.65, name: "lit" });
  takeaway(s, "Pre-2019 data, **what detention does** → post-reform data, **how the decision is made**", 4.1, 0.4, 9.2, 0.7, 18);
  note(s, "Also Dobbie, Goldin & Yang (2018), AER 108(2). All sources checked against the publisher’s page or the statute text (docs/背景与文献核实.md).", 0.4, 4.9, 9.2, 0.35, 9.5);
  s.addNotes(notesWith(["What is already known"], `[Speaker B — ~1 min] Kleinberg: they predict flight risk and note outcomes are only observed for released people — our reason for predicting the judge's decision rather than re-offending. Arnold: we audit, we don't identify causes. Dobbie, Goldin & Yang (AER 2018): conviction + lower employment — if asked.`));
}

// =====================================================================
// 5  Data
// =====================================================================
section("Data");
{
  const s = titled("Data", "449,474 arraignments, one row per person per hearing");
  keys(s, ["NY court system’s public **Pretrial Release Data**, NYC", "**2021–22** train · **2023** choose · **2024** test once", "Target: judge **set bail or remanded** (12.8%)"], 0.4, 1.35, 4.6, 2.2, 18);
  h3(s, "Inputs, three nested sets", 5.3, 1.35, 4.3);
  const boxes = [["CASE", "charge · record · pending cases · probation/parole status · arrest type · age", LILAC, 0.9], ["+ BOROUGH", "", "D9CDEB", 0.45], ["+ JUDGE", "anonymous code", PALE, 0.45]];
  let yy = 1.72;
  boxes.forEach(([t, b, c, hh], i) => {
    const y = yy; yy += hh + 0.08;
    s.addShape(pres.ShapeType.roundRect, { x: 5.3, y, w: 4.3, h: hh, fill: { color: c }, line: { color: c }, rectRadius: 0.06, objectName: "set " + t });
    s.addText([{ text: t + "  ", options: { bold: true, color: PURPLE } }, { text: b, options: { color: INK } }], { x: 5.45, y, w: 4.1, h: hh, fontSize: 18, valign: "middle", margin: 0, isTextBox: true, objectName: "set text " + t });
  });
  s.addShape(pres.ShapeType.roundRect, { x: 0.4, y: 3.8, w: 9.2, h: 0.75, fill: { color: "FFFFFF" }, line: { color: ORANGE, width: 1 }, rectRadius: 0.06, objectName: "never box" });
  s.addText([{ text: "Never an input: ", options: { bold: true, color: ORANGE } }, { text: "race, ethnicity, gender (audit only); anything decided at or after arraignment", options: { color: INK } }], { x: 0.55, y: 3.8, w: 8.9, h: 0.75, fontSize: 18, valign: "middle", margin: 0, isTextBox: true, objectName: "never text" });
  note(s, "Missing: 0.9% no criminal-history match (kept, flagged); 1.1% race unknown. Privacy: judges anonymised, judges < 100 cases grouped, no cell < 100 reported. Sample flow in A4.", 0.4, 4.7, 9.2, 0.5, 10);
  s.addNotes(notesWith(["Data: 449,474 arraignments, NYC, 2021–2024", "What the model sees — and what it never sees"], `[Speaker B — ~1.5 min] Rows: 89,189 / 104,007 / 120,457 / 135,821 by year (train 193,196). Dropped: disposed at arraignment, unknown decision, $1 nominal bail; one case per arrest cycle. 18 raw case fields → 52 encoded; + borough 57; + judge 242. Later judges "unseen". Leakage blocklist: pretrial supervision ordered at arraignment, contact with pretrial services, bail amount, conditions, outcomes. Data-use: public, de-identified; we add judge anonymisation and small-cell suppression.`));
}

// =====================================================================
// 6  EDA: one table, one figure
// =====================================================================
{
  const s = titled("Exploratory analysis", "The charge sets the level; judges still differ");
  table(s, [
    ["2021–22", "No prior VFO", "Prior VFO"],
    ["Felony", "33%", "51%"],
    ["Misdemeanor", "2%", "5%"],
  ], 0.4, 1.35, 4.2, [2.0, 1.1, 1.1], { fs: 16, rowH: 0.42, rightCols: [1, 2], name: "eda table" });
  keys(s, ["Charge and record: **2% → 51%**", "Same severity, judges **29% to 47%**"], 0.4, 2.9, 4.2, 1.3, 18);
  s.addImage({ path: __dirname + "/fig_judge_spread.png", x: 4.75, y: 1.3, w: 4.85, h: 3.5, objectName: "judge spread figure" });
  takeaway(s, "The cases, or **the judge**?", 4.3, 0.4, 4.2, 0.5, 18);
  note(s, "Training years; judges with ≥ 100 cases; 10th–90th percentile. VFO = violent felony offense. Source: reports/c01_judge_rates.csv.", 4.75, 4.85, 4.85, 0.4, 9.5);
  s.addNotes(notesWith(["First look: the charge sets the level", "First look: judges with the same cases still differ"], `[Speaker B — ~1.5 min] Table: 33.1% / 51.0% / 1.9% / 4.7%. Figure: 108 judges with ≥ 100 felony arraignments; 165 with ≥ 100 misdemeanor. Raw rates, not adjusted for case mix. Boroughs: Queens 10.6%, Manhattan 14.9%.`));
}

// =====================================================================
// 7  ML pipeline
// =====================================================================
section("Method");
{
  const s = titled("ML pipeline", "Tune on 2021–22, choose on 2023, test once on 2024");
  const steps = [
    ["Data", "449 k cases\nNYC 2021–24"],
    ["Features", "case ⊂ +borough\n⊂ +judge"],
    ["Tune", "2021–22\n5-fold CV"],
    ["Choose", "2023\n5 models + rule"],
    ["Test once", "2024\nfrozen spec"],
    ["Audit", "importance\nerrors by group"],
  ];
  const w = 1.42, gap = 0.136, x0 = 0.4, y0 = 1.35;
  steps.forEach((st, i) => {
    const x = x0 + i * (w + gap), dark = i === 4;
    s.addShape(pres.ShapeType.roundRect, { x, y: y0, w, h: 1.55, fill: { color: dark ? PURPLE : LILAC }, line: { color: dark ? PURPLE : PALE, width: 0.75 }, rectRadius: 0.08, objectName: "step " + i });
    s.addText([{ text: st[0], options: { bold: true, fontSize: 18, breakLine: true } }, { text: st[1], options: { fontSize: 14 } }],
      { x, y: y0, w, h: 1.55, color: dark ? "FFFFFF" : INK, align: "center", valign: "middle", margin: 0.05, isTextBox: true, objectName: "step text " + i });
    if (i < steps.length - 1) s.addShape(pres.ShapeType.rightArrow, { x: x + w - 0.02, y: y0 + 0.65, w: gap + 0.04, h: 0.25, fill: { color: ORANGE }, line: { color: ORANGE }, objectName: "arrow " + i });
  });
  keys(s, ["Metric **ROC-AUC**: 12.8% positives, so accuracy misleads", "Preprocessing refit **inside every fold**", "Judge codes from **fitting years only**", "2024 scored **once**, from a frozen spec"], 0.4, 3.1, 9.2, 2.0, 18);
  s.addNotes(notesWith(["Tune on 2021–22, choose on 2023, test once on 2024", "Three guards against leakage"], `[Speaker C — ~2 min] Models: rule baseline (charge class × violent flag), logistic (L2), LASSO, decision tree, random forest, XGBoost; grid search, 5-fold stratified CV; grids in A4. XGBoost tree count by early stopping on a 20% slice of the training fold. Frozen 11/16, refit 2021–23, 2024 scored once on 11/15; run log blocks a second run. 28% of 2024 cases have an unseen judge. Supervision = probation/parole status at arraignment (pre-arraignment fact); the leaky field (pretrial supervision ordered by the judge) was blocklisted; dropping supervision changes AUC by 0.001 (A3).`));
}

// =====================================================================
// 8  Models and results (1): comparison
// =====================================================================
section("Results");
{
  const s = titled("Models and results", "Every model beats the rule; XGBoost is best");
  table(s, [
    ["Model (full feature set)", "Training folds\n5-fold CV AUC", "2023 validation\nAUC", "2024 test\nAUC"],
    ["Rule: charge class × violent flag", "—", "0.846", "—"],
    ["Logistic regression", "0.940", "0.924", "0.925"],
    ["LASSO logistic", "0.940", "0.924", "—"],
    ["Decision tree", "0.936", "0.922", "—"],
    ["Random forest", "0.940", "0.924", "—"],
    ["XGBoost (chosen)", "0.949", "0.935", "0.937"],
  ], 0.4, 1.35, 5.7, [2.4, 1.1, 1.1, 1.1], { fs: 13, rowH: 0.34, boldRows: [5], rightCols: [1, 2, 3], name: "models" });
  s.addChart(pres.ChartType.bar, [{ name: "2024 test AUC", labels: ["Case", "+ borough", "+ judge"], values: [0.930, 0.934, 0.937] }], {
    x: 6.3, y: 1.3, w: 3.3, h: 2.6, barDir: "col", chartColors: [PALE, "9A86BF", PURPLE], invertedColors: [PURPLE], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 11, dataLabelColor: INK, dataLabelFormatCode: "0.000",
    showTitle: true, title: "AUC by feature set (2024 test)", titleFontSize: 11, titleColor: PURPLE, titleFontFace: "+mn-lt",
    showValAxisTitle: true, valAxisTitle: "ROC-AUC", valAxisTitleFontSize: 9, valAxisTitleColor: GREY, valAxisTitleFontFace: "+mn-lt", showCatAxisTitle: true, catAxisTitle: "Feature set", catAxisTitleFontSize: 9, catAxisTitleColor: GREY, catAxisTitleFontFace: "+mn-lt",
    valAxisMinVal: 0.90, valAxisMaxVal: 0.95, valAxisMajorUnit: 0.01, valAxisLabelFormatCode: "0.00", valAxisLabelFontSize: 9, catAxisLabelFontSize: 11, showLegend: false, barGapWidthPct: 50, ...chartText, objectName: "layers chart" });
  keys(s, ["Borough **+0.004**, judge **+0.003**"], 6.3, 3.95, 3.3, 0.5, 18);
  takeaway(s, "0.935 on 2023 → **0.937 on 2024**: no drop on an unseen year", 4.45, 0.4, 5.7, 0.7, 18);
  note(s, "CV ± 0.002; 2024 CI [0.935, 0.938]; +0.011 over logistic. Only the chosen model and logistic scored on 2024.", 6.3, 4.5, 3.3, 0.6, 9.5);
  s.addNotes(notesWith(["Model comparison", "What the borough and the judge add"], `[Speaker C — ~1.5 min] Baseline + five models from class; why AUC ("always release" = 87% accuracy). All models lose 0.013–0.016 from CV to 2023, XGBoost no more than the others; XGBoost vs logistic on 2023 +0.011 (CI 0.010–0.012). Layers: borough CI [0.004, 0.004], judge [0.003, 0.004]; within violent felonies case 0.808 → full 0.831 (+0.023).`));
}

// =====================================================================
// 9  Models and results (2): interpret the best model
// =====================================================================
{
  const s = titled("Models and results", "The model learned the law first, then the record");
  table(s, [
    ["2024 test", "Detained", "AUC, case", "AUC, full"],
    ["All cases", "12%", "0.930", "0.937"],
    ["Misdemeanors", "3%", "0.923", "0.932"],
    ["Felonies", "32%", "0.844", "0.861"],
    ["Violent felonies", "44%", "0.808", "0.831"],
  ], 0.4, 1.35, 4.6, [1.6, 0.9, 1.05, 1.05], { fs: 14, rowH: 0.38, rightCols: [1, 2, 3], name: "strata" });
  keys(s, ["**Felony or not** does most of the work", "Where the judge decides, case still ranks **0.81**"], 0.4, 3.35, 4.6, 1.2, 18);
  s.addChart(pres.ChartType.bar, [{ name: "AUC drop when shuffled", labels: ["Charge", "Record & pending", "Supervision, arrest type", "Judge code", "Borough", "Age"], values: [0.278, 0.091, 0.013, 0.008, 0.004, 0.003] }], {
    x: 5.2, y: 1.3, w: 4.4, h: 3.1, barDir: "bar", chartColors: [PURPLE], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 10, dataLabelColor: INK, dataLabelFormatCode: "0.000",
    showTitle: true, title: "Permutation importance (2024 test)", titleFontSize: 11, titleColor: PURPLE, titleFontFace: "+mn-lt",
    showValAxisTitle: true, valAxisTitle: "Drop in ROC-AUC when shuffled", valAxisTitleFontSize: 9, valAxisTitleColor: GREY, valAxisTitleFontFace: "+mn-lt", showCatAxisTitle: true, catAxisTitle: "Input group", catAxisTitleFontSize: 9, catAxisTitleColor: GREY, catAxisTitleFontFace: "+mn-lt",
    valAxisMinVal: 0, valAxisMaxVal: 0.32, valAxisLabelFontSize: 9, catAxisLabelFontSize: 10.5, catAxisOrientation: "maxMin", showLegend: false, barGapWidthPct: 40, ...chartText, objectName: "perm chart" });
  takeaway(s, "**Charge dominates.** What the model uses — not what causes the decision.", 4.55, 0.4, 9.2, 0.5, 18);
  s.addNotes(notesWith(["What has the model learned?", "What the model relies on"], `[Speaker C — ~1.5 min] Counts: all 135,821 (12.0%), misdemeanors 93,538 (3.2%), felonies 42,283 (31.6%), violent felonies 22,031 (43.5%). Permutation: grouped shuffles, 5 repeats, groups fixed before looking. Judge code ranks second in SHAP but low in permutation: 160+ categories each move individual predictions a little without changing ranking much. Answers the instructor's feedback point 1 (what has it learned).`));
}

// =====================================================================
// 10  Models and results (3): Mr. Gru
// =====================================================================
{
  const s = titled("Models and results", "Mr. Gru: the case says 58%; the judge can add 50");
  s.addChart(pres.ChartType.bar, [{ name: "P(bail or remand)", labels: ["Mr. Gru as filed", "+ one prior misdemeanor", "+ one pending case", "+ both", "Appearance ticket instead", "Age 45 instead of 30"], values: [0.585, 0.709, 0.783, 0.841, 0.116, 0.528] }], {
    x: 0.4, y: 1.3, w: 5.0, h: 3.2, barDir: "bar", chartColors: [ORANGE, PALE, PALE, PALE, PALE, PALE], invertedColors: [ORANGE], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 10, dataLabelColor: INK, dataLabelFormatCode: "0%",
    showTitle: true, title: "Change the file (case-only model)", titleFontSize: 11, titleColor: PURPLE, titleFontFace: "+mn-lt",
    showValAxisTitle: true, valAxisTitle: "Predicted P(bail or remand)", valAxisTitleFontSize: 9, valAxisTitleColor: GREY, valAxisTitleFontFace: "+mn-lt", showCatAxisTitle: true, catAxisTitle: "Scenario", catAxisTitleFontSize: 9, catAxisTitleColor: GREY, catAxisTitleFontFace: "+mn-lt",
    valAxisMinVal: 0, valAxisMaxVal: 1, valAxisLabelFontSize: 9, valAxisLabelFormatCode: "0%", catAxisLabelFontSize: 10.5, catAxisOrientation: "maxMin", showLegend: false, barGapWidthPct: 35, ...chartText, objectName: "case chart" });
  s.addText("Change the courtroom (full model)", { x: 5.7, y: 1.3, w: 3.9, h: 0.32, fontSize: 18, bold: true, color: PURPLE, margin: 0, isTextBox: true, objectName: "h courtroom" });
  table(s, [
    ["Borough", "Typical judge", "Judge range"],
    ["Queens (Mr. Gru)", "63%", "35% – 90%"],
    ["Manhattan", "62%", "17% – 85%"],
    ["Brooklyn", "57%", "21% – 75%"],
    ["Bronx", "60%", "23% – 77%"],
    ["Staten Island", "78%", "78% – 85%"],
  ], 5.7, 1.65, 3.9, [1.6, 1.0, 1.3], { fs: 12.5, rowH: 0.32, rightCols: [1, 2], name: "case county" });
  keys(s, ["Maya: **prepare for bail**", "Oversight: **review this spread**"], 5.7, 3.7, 3.9, 0.8, 18);
  takeaway(s, "Judge effect: **small on average** (misdemeanors, judges agree), **large in felony cases** like this.", 4.5, 0.4, 9.2, 0.6, 18);
  note(s, "Composite case scored by the frozen models (2024 settings). Judge range = min–max over judges with ≥ 100 cases in that borough.", 0.4, 5.1, 9.2, 0.25, 9.5);
  s.addNotes(notesWith(["Back to Mr. Gru: change the file", "Back to Mr. Gru: change the courtroom"], `[Speaker D — ~1.5 min] reports/a108_*. Staten Island: only 5 judges — say so or skip the row. Case-only: as filed 58.5%; +1 prior misdemeanor 70.9%; +1 pending 78.3%; both 84.1%; appearance-ticket arrest 11.6%; age 45 52.8%. Real 2024 cases like Mr. Gru (n = 1,745): 49% bail or remand. Full model: "typical judge" = unseen-judge code; range over judges with ≥ 100 cases (Queens 27, Manhattan 28, Brooklyn 34, Bronx 25, Staten Island 5). Predictions of the historical pattern, not advice.`));
}

// =====================================================================
// 11  Responsible AI (1): disparity
// =====================================================================
section("Responsible AI");
{
  const s = titled("Responsible AI", "Same threshold, different errors by race");
  s.addChart(pres.ChartType.bar, [
    { name: "Black (n = 76,927)", labels: ["Flag rate", "TPR (recall)", "FPR", "Precision"], values: [0.141, 0.671, 0.060, 0.629] },
    { name: "White (n = 49,318)", labels: ["Flag rate", "TPR (recall)", "FPR", "Precision"], values: [0.098, 0.568, 0.042, 0.620] },
  ], { x: 0.4, y: 1.3, w: 5.2, h: 3.5, barDir: "col", chartColors: [PURPLE, ORANGE], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 10, dataLabelColor: INK, dataLabelFormatCode: "0.00",
    showTitle: true, title: "Error rates by race (XGBoost, 2024 test, threshold 0.351)", titleFontSize: 11, titleColor: PURPLE, titleFontFace: "+mn-lt",
    showValAxisTitle: true, valAxisTitle: "Rate (share of cases)", valAxisTitleFontSize: 9, valAxisTitleColor: GREY, valAxisTitleFontFace: "+mn-lt", showCatAxisTitle: true, catAxisTitle: "Metric", catAxisTitleFontSize: 9, catAxisTitleColor: GREY, catAxisTitleFontFace: "+mn-lt",
    valAxisMinVal: 0, valAxisMaxVal: 0.8, valAxisLabelFontSize: 9, catAxisLabelFontSize: 11, showLegend: true, legendPos: "t", legendFontSize: 10, legendFontFace: "+mn-lt", barGapWidthPct: 60, ...chartText, objectName: "disparity chart" });
  keys(s, ["Model flags Black defendants **1.44×** as often", "Judges’ own rates, recovered: **13.2% vs 10.7%** (1.24×)"], 5.85, 1.4, 3.8, 2.6, 18);
  takeaway(s, "It **widens the gap it learned from**", 4.1, 5.85, 3.8, 0.6, 18);
  note(s, "Race is not a model input. Threshold fixed on 2023. Rate = (flag − FPR)/(TPR − FPR).", 5.85, 4.8, 3.8, 0.4, 9.5);
  s.addNotes(notesWith(["Same model, same threshold, different errors by race", "Where does the gap come from?"], `[Speaker D — ~2 min] Week 8 five steps. FNR: White 43% vs Black 33%; precision 0.63 vs 0.62. Detention rate per group = (flag − FPR)/(TPR − FPR): Black (0.141 − 0.060)/(0.671 − 0.060) = 0.132; White (0.098 − 0.042)/(0.568 − 0.042) = 0.107; ratio 1.24; flag ratio 1.44, FPR ratio 1.45. Same pattern on 2023; not driven by borough/judge (case-only FPR 0.065 vs 0.042); concentrated in felonies. Answers the instructor's feedback point 3.`));
}

// =====================================================================
// 12  Responsible AI (2): adjustment
// =====================================================================
{
  const s = titled("Responsible AI", "A group threshold equalises errors — at a cost");
  table(s, [
    ["2024 test", "Black, threshold 0.351", "Black, threshold 0.488", "White, threshold 0.351"],
    ["Flag rate", "14.1%", "10.7%", "9.8%"],
    ["TPR (recall)", "0.67", "0.56", "0.57"],
    ["FPR", "0.060", "0.038", "0.042"],
    ["Precision", "0.63", "0.69", "0.62"],
  ], 0.4, 1.35, 9.2, [2.0, 2.4, 2.4, 2.4], { fs: 15, rowH: 0.4, rightCols: [1, 2, 3], name: "adjust" });
  keys(s, ["Higher threshold for Black defendants (set on 2023): **FPR and TPR equalise**", "Price: **11 points of recall**; group thresholds by race are **legally contested**"], 0.4, 3.5, 9.2, 1.2, 18);
  takeaway(s, "We show what is possible and what it costs. **The choice is not ours.**", 4.7, 0.4, 9.2, 0.5, 18);
  s.addNotes(notesWith(["A group threshold can equalise the errors — at a cost"], `[Speaker E — ~1.5 min] Three layers from Week 8: before (race not an input; borough/judge not the source), in the model (reweighting — next step), after (this threshold). Threshold found on 2023 (0.488), applied to 2024 without re-search. After adjustment equalised odds approximately holds and precision diverges. RAI checklist and model card in the appendix.`));
}

// =====================================================================
// 13  Conclusion
// =====================================================================
section("Conclusion");
{
  const s = titled("Conclusion", "Bail follows the case; the rest is where to look");
  bubble(s, "Maya, public defender", "Bail is likely (~60%). I line up the bail fund tonight.", 1.3, ORANGE, PEACH, true, 0.4, 9.2, 18);
  bubble(s, "Court research office", "Queens +4, Bronx −2; half of judges differ. Our review list.", 1.85, PURPLE, TINT, true, 0.4, 9.2, 18);
  keys(s, ["Case alone: **AUC 0.93**, unseen year", "Borough and judge: **small**, larger with discretion", "**One in three** not in the file → **not a decision tool**", "Errors **unequal by race**, as the decisions were"], 0.4, 2.5, 5.5, 2.7, 18);
  s.addText("Limitations · next steps", { x: 6.2, y: 2.5, w: 3.4, h: 0.35, fontSize: 18, bold: true, color: PURPLE, margin: 0, isTextBox: true, objectName: "h limits" });
  keys(s, ["Historical decision, **not causal**", "Law changed in the window", "Next: in-model fairness, bail amount, failure to appear"], 6.2, 2.9, 3.4, 2.3, 18);
  s.addNotes(notesWith(["What we found", "Limitations and next steps", "__qa__"], `[Speaker E — ~2.5 min, then Q&A] County residuals Queens +4.4, Manhattan +2.8, Bronx −2.0, Brooklyn −1.7 (A6); 32% of coded judges significantly above the model, 19% below. FNR 37%. Six record counts with undocumented timing: without them AUC 0.935 → 0.900, rankings unchanged; $1 nominal bail excluded (20% of bail-set cases), including it lowers AUC by 0.04, no conclusion changes; 28% of 2024 cases have an unseen judge. Appendix: A1 RAI checklist, A2 model card, A3 supervision leakage check, A4 sample flow and grids, A5 calibration + confusion matrix, A6 residuals.`));
}

// =====================================================================
// Appendix
// =====================================================================
section("Appendix");
{
  const s = pres.addSlide({ masterName: "SECTION", sectionTitle: "Appendix" });
  s.addText("Appendix", { x: 0, y: 1.9, w: 10, h: 1.0, fontSize: 40, bold: true, color: PURPLE, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "appendix title" });
  s.addText("A1 Responsible AI checklist · A2 Model card · A3 “Supervision” leakage check\nA4 Sample flow and tuning grids · A5 Calibration and confusion matrix · A6 Borough and judge residuals", { x: 0.7, y: 2.95, w: 8.6, h: 0.9, fontSize: 14, color: GREY, align: "center", margin: 0, isTextBox: true, objectName: "appendix list" });
}
{
  const s = titled("Appendix", "A1 · Responsible AI checklist");
  table(s, [
    ["Step", "Question", "This project"],
    ["1 Question", "Who uses the result? Who could be harmed?", "Defense (before) and court oversight (after). Harm if misused as an individual risk score: false alarms fall on defendants"],
    ["2 Data", "Who is missing or small? Any proxies?", "Race unknown 1.1%; American Indian/Alaskan Native n = 445 (rates not reported); borough checked as a race proxy — not the source of the gap"],
    ["3 Explore", "Do missing values differ by group?", "Criminal-history match missing 0.9–1.3% in every race group (flat)"],
    ["4 Model", "Seed, pipeline, validation folds", "random_state 408; preprocessing inside the pipeline; 5-fold CV on 2021–22; 2023 selection; 2024 test once"],
    ["5 Evaluate", "Rates by group with sample sizes", "Flag rate, TPR, FPR, precision by race, ethnicity, gender, age; cells < 100 suppressed"],
    ["6 Deploy", "Model card, limits, AI statement, privacy", "Model card (A2); limitations (slide 13); AI Use Statement (slide 1 notes); judges anonymised, no single case shown"],
  ], 0.4, 1.3, 9.2, [1.2, 3.0, 5.0], { fs: 11.5, rowH: 0.5, name: "checklist" });
}
{
  const s = titled("Appendix", "A2 · Model card");
  table(s, [
    ["Field", "Content"],
    ["Intended use", "Describe how predictable NYC arraignment bail/remand decisions are and what borough and judge add; a course project. Not for individual risk scores, not a flight-risk or recidivism model, not a decision tool."],
    ["Data", "NY UCS Pretrial Release Data, NYC, arraignment years 2021–24, main sample 449,474 cases; decisions disposed at arraignment, unknown decisions and $1 bail excluded."],
    ["Metrics", "2024 test: AUC 0.937 [0.935, 0.938], AP 0.689, Brier 0.061. By race: Black TPR 0.67 / FPR 0.060, White 0.57 / 0.042; precision 0.63 / 0.62; AUC ≈ 0.935 in both groups."],
    ["Limits", "Label = historical decision; unequal FPR by race at a common threshold (1.4×), from different base rates; record fields with undocumented timing; non-random judge assignment; law changed inside the window."],
    ["Reproducibility", "random_state 408; split and rules in src/config.py; data download dates and hashes in data/README.md; scripts/run_all.sh rebuilds everything; frozen spec and test run log in reports/."],
  ], 0.4, 1.3, 9.2, [1.6, 7.6], { fs: 12, rowH: 0.6, name: "model card" });
}
{
  const s = titled("Appendix", "A3 · The “supervision” field is not leakage");
  table(s, [
    ["Field in the UCS data", "Dictionary definition", "In our model?"],
    ["supervision (DCJS)", "“Indicator of being under probation or parole supervision at the time of arraignment”", "Yes — a pre-arraignment status; a felony while on probation/parole is itself a qualifying offense (CPL § 510.10(4)(r))"],
    ["Pretrial Supervision at Arraign", "Pretrial supervision ordered by the judge (used interchangeably with “contact with pretrial service agency”)", "No — it is part of the decision (99.9% of Y cases are non-monetary release); on the leakage blocklist from the start"],
  ], 0.4, 1.3, 9.2, [2.3, 3.5, 3.4], { fs: 12, rowH: 0.6, name: "supervision" });
  bullets(s, [
    "Bail/remand rate: 29% when on probation/parole vs. 12% otherwise — informative, not deterministic.",
    "Sensitivity (2023 validation, full feature set): dropping the field lowers AUC by 0.001 for both models (logistic 0.924 → 0.923; XGBoost 0.935 → 0.934) — a real but tiny signal, nothing like a leaked outcome.",
    "Rename in the write-up to “probation/parole status” to avoid the confusion with the ordered condition.",
  ], 0.4, 3.3, 9.2, 1.6, 13.5);
}
{
  const s = titled("Appendix", "A4 · Sample flow and tuning grids");
  table(s, [
    ["Step", "2021", "2022", "2023", "2024"],
    ["Raw rows (NY State)", "246,202", "286,588", "324,619", "350,051"],
    ["NYC five boroughs", "124,264", "150,585", "175,658", "197,057"],
    ["Release decision made and known", "99,620", "117,294", "135,082", "150,993"],
    ["Docket or felony youth complaint", "93,006", "107,876", "124,892", "141,002"],
    ["No $1 nominal bail", "89,213", "104,019", "120,481", "135,842"],
    ["One case per arrest cycle (main sample)", "89,189", "104,007", "120,457", "135,821"],
  ], 0.4, 1.3, 4.7, [2.3, 0.6, 0.6, 0.6, 0.6], { fs: 10.5, rowH: 0.3, rightCols: [1, 2, 3, 4], name: "flow" });
  table(s, [
    ["Model", "Grid (5-fold CV, 2021–22)", "Best"],
    ["Logistic (L2)", "C: 0.01, 0.1, 1, 10", "1"],
    ["LASSO (L1)", "C: 0.001, 0.01, 0.1, 1", "1"],
    ["Decision tree", "depth 3, 5, 8, 12 × leaf 50, 200", "12 / 200"],
    ["Random forest (300)", "depth 8, 16, None × leaf 20, 100", "None / 20"],
    ["XGBoost", "depth 3, 5, 7 × η 0.05, 0.1; subsample 0.8; trees by early stopping (≤ 2,000)", "7 / 0.05"],
  ], 5.3, 1.3, 4.3, [1.2, 2.4, 0.7], { fs: 10.5, rowH: 0.36, name: "grids" });
  note(s, "Best values for the smaller sets differ only for logistic on CASE_COURT (C = 10) and XGBoost depth (5). Tree, forest and XGBoost depth sit at the grid edge; grids were kept because the specification was frozen before the test.", 5.3, 3.7, 4.3, 0.8, 10.5);
}
{
  const s = titled("Appendix", "A5 · Calibration and the confusion matrix on the 2024 test");
  s.addChart(pres.ChartType.line, [
    { name: "Observed rate", labels: ["0.000", "0.001", "0.002", "0.003", "0.006", "0.018", "0.049", "0.106", "0.268", "0.690"], values: [0.000, 0.000, 0.000, 0.001, 0.004, 0.020, 0.061, 0.132, 0.314, 0.670] },
    { name: "Perfect calibration", labels: ["0.000", "0.001", "0.002", "0.003", "0.006", "0.018", "0.049", "0.106", "0.268", "0.690"], values: [0.000, 0.001, 0.002, 0.003, 0.006, 0.018, 0.049, 0.106, 0.268, 0.690] },
  ], { x: 0.4, y: 1.3, w: 4.6, h: 3.2, chartColors: [PURPLE, ORANGE], lineSize: 2, lineDataSymbol: "circle", lineDataSymbolSize: 6, showLegend: true, legendPos: "t", legendFontSize: 10, legendFontFace: "+mn-lt",
    valAxisMinVal: 0, valAxisMaxVal: 0.8, valAxisLabelFontSize: 9, catAxisLabelFontSize: 9, catAxisTitle: "Mean predicted probability (decile)", showCatAxisTitle: true, catAxisTitleFontSize: 10, valAxisTitle: "Observed bail/remand rate", showValAxisTitle: true, valAxisTitleFontSize: 10, ...chartText, objectName: "calibration chart" });
  note(s, "XGBoost full set, 2024 test, ten equal-size bins (13,582 cases each). Mean predicted 11.4% vs. observed 12.0%: slight under-prediction in the upper-middle deciles.", 0.4, 4.55, 4.6, 0.6, 10.5);
  h3(s, "Confusion matrix at the frozen threshold 0.351", 5.2, 1.3, 4.4);
  table(s, [
    ["2024 test", "Predicted release", "Predicted bail / remand"],
    ["Released (119,477)", "113,371", "6,106  (FPR 5.1%)"],
    ["Bail / remand (16,344)", "6,047  (FNR 37.0%)", "10,297"],
  ], 5.2, 1.62, 4.4, [1.6, 1.3, 1.5], { fs: 12, rowH: 0.42, rightCols: [1, 2], name: "confusion" });
  bullets(s, [
    "Precision 62.8%; predicted positive share 12.1% vs. actual 12.0%, so the 2023 threshold carried over unchanged.",
    "AP 0.689 against a 0.120 base rate; Brier 0.061.",
  ], 5.2, 3.0, 4.4, 1.2, 12.5);
}
{
  const s = titled("Appendix", "A6 · Borough and judge residuals (2024 test)");
  table(s, [
    ["Borough", "n", "Observed", "Model (case only)", "Residual [95% CI]"],
    ["Queens", "31,815", "15.1%", "10.7%", "+4.4  [+4.1, +4.7]"],
    ["Manhattan", "28,506", "14.5%", "11.7%", "+2.8  [+2.4, +3.1]"],
    ["Staten Island", "6,916", "10.7%", "9.9%", "+0.8  [+0.2, +1.3]"],
    ["Brooklyn", "44,888", "9.4%", "11.2%", "−1.7  [−2.0, −1.5]"],
    ["Bronx", "23,696", "10.3%", "12.3%", "−2.0  [−2.3, −1.7]"],
  ], 0.4, 1.3, 5.4, [1.15, 0.75, 0.85, 1.05, 1.6], { fs: 11.5, rowH: 0.32, rightCols: [1, 2, 3, 4], name: "county residuals" });
  note(s, "Residual = observed rate − mean predicted probability, in percentage points; XGBoost case-only model; docket-level bootstrap intervals.", 0.4, 3.55, 5.4, 0.5, 10.5);
  h3(s, "Judges (anonymous codes, ≥ 100 cases, n = 119)", 5.95, 1.3, 3.8);
  bullets(s, [
    "32% of judges sit significantly above the case-only model, 19% significantly below.",
    "Middle 80% of judges: −3.8 to +8.0 percentage points.",
    "A descriptive review list, not a ranking of judges and not a causal effect.",
  ], 5.95, 1.95, 3.8, 2.4, 13);
}

(async () => {
  const OUT = __dirname + "/Group5_Final_Presentation.pptx";
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  // unify every font slot of the theme (latin, east-asian, complex-script) on Calibri
  const { execSync } = require("child_process");
  execSync(`python3 - <<'PY'
import zipfile, shutil, re, os
p = "${OUT}"; tmp = p + ".tmp"
zin = zipfile.ZipFile(p); zout = zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED)
for item in zin.infolist():
    data = zin.read(item.filename)
    if item.filename.startswith("ppt/theme/") and item.filename.endswith(".xml"):
        x = data.decode("utf-8")
        x = re.sub(r'<a:ea typeface="[^"]*"/>', '<a:ea typeface="Calibri"/>', x)
        x = re.sub(r'<a:cs typeface="[^"]*"/>', '<a:cs typeface="Calibri"/>', x)
        x = re.sub(r'<a:font script="[^"]*" typeface="[^"]*"/>', '', x)
        data = x.encode("utf-8")
    zout.writestr(item, data)
zin.close(); zout.close(); shutil.move(tmp, p)
PY`);
  console.log("written");
})();
