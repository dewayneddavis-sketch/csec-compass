#!/usr/bin/env node
// tools/check-english-a-exam-claims.mjs — English A must not state exam structure we cannot source.
//
// THE DEFECT CLASS THIS GUARDS (brief: english-a-honesty-brief.md, 2026-12-11)
//   A sentence that states something about the exam AS FACT when no file in this tree can back it.
//   Four such sentences shipped: "Paper 01 Section 2 includes a visual text", "These errors commonly
//   appear in the multiple-choice editing section", "CSEC Paper 01 tests this directly", and the oral
//   lesson's "it carries 20 marks, and the paper it belongs to, 031 or 032, is 25 per cent of the
//   examination". The teaching in those sentences is real; the exam claim around it was invented.
//
// WHAT IT ASSERTS
//   Every exam-structure claim in the English A copy is SOURCED by the two files in this tree that
//   record exam structure: content/english-a/paper2.json (each item's paper, section and marks, plus
//   the "N marks" figures in its mark scheme) and content/english-a/sba.json (each SBA task and its
//   marks, plus the percentage in its introduction). Nothing is hard-coded: the allowed papers,
//   sections, marks figures and percentages are DERIVED from those two files on every run, so a figure
//   changed in the data changes what the copy is allowed to say — that is red control 3, and it is the
//   control that proves this harness reads the data rather than a list of strings.
//
//   The claim families, one per line of the brief:
//     1. a numbered paper — `Paper 01`, `Paper 02`, `Paper 1`, `Paper 2`. Sourced only if paper2.json
//        holds a record for that paper number.
//     2. a lettered section — `Section A`..`Section D`. Sourced only if paper2.json holds that section,
//        and if the same unit also names a paper, that paper/section PAIR must exist.
//     3. a marks figure — every number in a unit that talks about marks. Sourced only if the number
//        appears in the mark data of a section named in that same unit; a unit naming no section must
//        match the union of all recorded mark figures.
//     4. a percentage near the exam — sourced only if sba.json records that percentage.
//   A unit is a lesson objective, a lesson concept, or one sentence of a lesson body paragraph. The
//   scan covers the whole of what a student reads in a lesson, not just the body.
//
// WHAT IT CANNOT SEE (stated, not hidden)
//   A claim that names no paper, no section, no marks figure and no percentage — "These errors commonly
//   appear in the multiple-choice editing section" — carries no token from the four families, so the
//   family set cannot flag it. That sentence was fixed by hand in this pass; the families are the four
//   the brief names, and widening them to every lowercase use of "section" would flag ordinary teaching
//   prose ("the comprehension and summary sections") that no data file could ever source.
//
// Usage
//   node tools/check-english-a-exam-claims.mjs                       # the real check AND every red control
//   node tools/check-english-a-exam-claims.mjs --red-control <name>  # one red control, on its own
//   node tools/check-english-a-exam-claims.mjs --no-red-control      # the real check only (the one opt-out)
//
// A red control mutates the loaded state in memory and MUST make the check fail, caught BY the
// assertion it is aimed at — RED_EXPECT pins the message, because a control that is caught by some
// other assertion proves nothing about the one it exists for.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MODULES = path.join(ROOT, "content/english-a/modules.json");
const PAPER2 = path.join(ROOT, "content/english-a/paper2.json");
const SBA = path.join(ROOT, "content/english-a/sba.json");

// ---------------------------------------------------------------------------------------------
function loadState() {
  const modules = JSON.parse(fs.readFileSync(MODULES, "utf8"));
  const paper2 = JSON.parse(fs.readFileSync(PAPER2, "utf8"));
  const sba = JSON.parse(fs.readFileSync(SBA, "utf8"));
  return { modules, paper2, sba };
}

const EXAM_WORDS = /(\bexamination\b|\bexam\b|\bpaper\b|\bgrade\b|\bSBA\b|\bportfolio\b|\bCSEC\b)/i;

/** The mark figures recorded for one paper2 item: its `marks` plus every "N marks" / "N-mark" figure in its mark scheme. */
function itemMarkFigures(item) {
  const out = new Set();
  if (typeof item.marks === "number") out.add(String(item.marks));
  const prose = [].concat(item.markScheme || [], item.examinerTips || []).join(" ");
  for (const m of prose.matchAll(/(\d{1,3})\s*-?\s*marks?\b/g)) out.add(m[1]);
  return out;
}

/** The source index, derived from the two data files on every run. */
function buildSources(paper2, sba) {
  const papers = new Set();          // paper numbers that exist in the tree
  const sections = new Map();        // "Section A" -> Set(mark figures)
  const pairs = new Set();           // "2|Section A"
  for (const item of paper2) {
    if (typeof item.paper === "number") papers.add(String(item.paper));
    const label = String(item.section || "").trim();
    if (!label) continue;
    if (!sections.has(label)) sections.set(label, new Set());
    for (const n of itemMarkFigures(item)) sections.get(label).add(n);
    if (typeof item.paper === "number") pairs.add(`${item.paper}|${label}`);
  }
  const sbaTasks = new Map();        // "Oral Presentation" -> Set(mark figures)
  for (const task of sba.tasks || []) {
    const label = String(task.section || task.title || "").trim();
    if (!label) continue;
    if (!sbaTasks.has(label)) sbaTasks.set(label, new Set());
    for (const m of String(task.marks || "").matchAll(/\d{1,3}/g)) sbaTasks.get(label).add(m[0]);
  }
  const percents = new Set();        // percentages the SBA data records
  for (const m of String(sba.introduction || "").matchAll(/(\d{1,3}(?:\.\d+)?)\s*%/g)) percents.add(m[1]);

  const allMarkFigures = new Set();
  for (const set of sections.values()) for (const n of set) allMarkFigures.add(n);
  for (const set of sbaTasks.values()) for (const n of set) allMarkFigures.add(n);

  return { papers, sections, pairs, sbaTasks, percents, allMarkFigures };
}

/** Every claim unit the copy contains: lesson objectives, lesson concepts, and lesson-body sentences. */
function claimUnits(modules) {
  const units = [];
  for (const mod of modules) {
    for (const lesson of mod.lessons || []) {
      (lesson.objectives || []).forEach((text, i) =>
        units.push({ lesson: lesson.id, where: `objective ${i + 1}`, text }));
      (lesson.concepts || []).forEach((text, i) =>
        units.push({ lesson: lesson.id, where: `concept ${i + 1}`, text }));
      const paras = String(lesson.content || "").split("\n\n");
      paras.forEach((para, pi) => {
        for (const sentence of para.split(/(?<=[.!?])\s+/)) {
          if (sentence.trim()) units.push({ lesson: lesson.id, where: `P${pi + 1}`, text: sentence.trim() });
        }
      });
    }
  }
  return units;
}

// ---------------------------------------------------------------------------------------------
function runChecks(st) {
  const failures = [];
  const sources = buildSources(st.paper2, st.sba);
  let pass = 0;
  let claims = 0;

  // The guard must be able to source something, or every claim would pass for the wrong reason.
  if (!sources.papers.size || !sources.sections.size || !sources.allMarkFigures.size) {
    failures.push("the exam-structure data (paper2.json / sba.json) yielded no papers, sections or mark figures"
      + " — the harness cannot source anything, so it cannot pass");
    return { pass, failures, claims, sources };
  }

  for (const unit of claimUnits(st.modules)) {
    const text = unit.text;
    const here = `${unit.lesson} ${unit.where}`;
    const quoted = `"${text.length > 180 ? text.slice(0, 177) + "..." : text}"`;
    const unitFailures = [];

    // 1. a numbered paper
    const namedPapers = [];
    for (const m of text.matchAll(/\bPaper\s*0?(\d)\b/g)) {
      namedPapers.push(m[1]);
      claims++;
      if (!sources.papers.has(m[1]))
        unitFailures.push(`unsourced paper reference: Paper ${m[1]} — paper2.json holds no record for paper ${m[1]}`);
    }

    // 2. a lettered section
    const namedSections = [];
    for (const m of text.matchAll(/\bSection\s*([A-D])\b/g)) {
      namedSections.push(`Section ${m[1]}`);
      claims++;
      if (!sources.sections.has(`Section ${m[1]}`))
        unitFailures.push(`unsourced section reference: Section ${m[1]} — paper2.json holds no such section`);
      else if (namedPapers.length && !sources.pairs.has(`${namedPapers[0]}|Section ${m[1]}`))
        unitFailures.push(`unsourced paper/section pairing: Paper ${namedPapers[0]} Section ${m[1]}`
          + ` — paper2.json records no such pair`);
    }

    // 3. a marks figure — every number in a unit that talks about marks. Paper and section references
    //    are not figures (they belong to families 1 and 2), and a number that carries its own unit
    //    ("120 words", "45 minutes") is that unit, not a mark.
    if (/\bmarks?\b/i.test(text)) {
      const forFigures = text.replace(/\bPaper\s*0?\d\b/g, " ").replace(/\bSection\s*[A-D]\b/g, " ");
      for (const m of forFigures.matchAll(/(\d{1,3})(?![-\d])/g)) {
        const n = m[1];
        const after = forFigures.slice(m.index + m[0].length, m.index + m[0].length + 14);
        if (/^\s*-?\s*(words?|minutes?|seconds?|pages?|hours?|days?|weeks?|years?|%|per\s*cent)\b/i.test(after)) continue;
        claims++;
        if (namedSections.length) {
          const backed = namedSections.some((s) => (sources.sections.get(s) || new Set()).has(n)
            || (sources.sbaTasks.get(s) || new Set()).has(n));
          if (!backed)
            unitFailures.push(`unsourced marks figure: ${n} — the mark data for ${namedSections.join(", ")}`
              + ` records no ${n}`);
        } else if (!sources.allMarkFigures.has(n)) {
          unitFailures.push(`unsourced marks figure: ${n} — no recorded mark data holds ${n}`
            + ` and this unit names no section to scope it to`);
        }
      }
    }

    // 4. a percentage near the exam
    for (const m of text.matchAll(/(\d{1,3}(?:\.\d+)?)\s*(?:%|per\s*cent)/gi)) {
      const window = text.slice(Math.max(0, m.index - 80), m.index + m[0].length + 80);
      if (!EXAM_WORDS.test(window)) continue;
      claims++;
      if (!sources.percents.has(m[1]))
        unitFailures.push(`unsourced percentage: ${m[1]} per cent — sba.json records no ${m[1]}%`
          + ` and paper2.json records no percentage`);
    }

    if (unitFailures.length) for (const f of unitFailures) failures.push(`${f} — ${here}: ${quoted}`);
    else pass++;
  }

  return { pass, failures, claims, sources };
}

// ---------------------------------------------------------------------------------------------
// RED CONTROLS. Each mutates the loaded state and must be caught by the assertion it names.
const INJECT_PAPER_CLAIM = "Paper 01 Section 2 includes a visual text: a bar or line graph, a pie chart,"
  + " an advertisement or an infographic.";
const INJECT_MARKS_CLAIM = " Section D carries 40 marks in total.";
const RED_CONTROLS = {
  // 1. The exact sentence the brief names, put back into the lesson it came from.
  "inject-paper-claim": (st) => {
    const lesson = st.modules.flatMap((m) => m.lessons || []).find((l) => l.id === "visual-text-literacy");
    if (!lesson) throw new Error("visual-text-literacy not found — the control cannot apply");
    lesson.content = INJECT_PAPER_CLAIM + " " + lesson.content;
  },
  // 2. A marks figure that LOOKS sourced (a real section, a plausible number) but is in no file.
  "inject-unsourced-marks": (st) => {
    const lesson = st.modules.flatMap((m) => m.lessons || []).find((l) => l.id === "descriptive-writing");
    if (!lesson) throw new Error("descriptive-writing not found — the control cannot apply");
    if (lesson.content.includes(INJECT_MARKS_CLAIM.trim()))
      throw new Error("the control sentence is already in the copy — the mutation did not apply");
    lesson.content = lesson.content + INJECT_MARKS_CLAIM;
  },
  // 3. THE CONTROL THAT PROVES THE GUARD READS THE DATA: change the figure in paper2.json (in memory)
  //    and the copy sentence it backed must go red. No string in the copy is touched.
  "paper2-figure-changed": (st) => {
    let changed = 0;
    for (const item of st.paper2) {
      if (item.section === "Section B" && item.marks === 30) { item.marks = 35; changed++; }
    }
    if (!changed) throw new Error("no Section B item with marks 30 in paper2.json — the control cannot apply");
  },
};

const RED_EXPECT = {
  "inject-paper-claim": ["unsourced paper reference: Paper 1 — paper2.json holds no record for paper 1"],
  "inject-unsourced-marks": ["unsourced marks figure: 40"],
  "paper2-figure-changed": ["unsourced marks figure: 30"],
};

function runControl(name) {
  const st = loadState();
  RED_CONTROLS[name](st);
  const { failures } = runChecks(st);
  if (!failures.length) return { ok: false, real: failures, why: "WAS NOT CAUGHT — the check is blind to it" };
  const expect = RED_EXPECT[name] || [];
  if (!expect.length) return { ok: false, real: failures, why: "NO PINNED EXPECTATION — this control is not aimed at any assertion" };
  const missing = expect.filter((e) => !failures.some((f) => f.includes(e)));
  if (missing.length)
    return { ok: false, real: failures, why: `CAUGHT BY THE WRONG ASSERTION — no failure containing "${missing[0]}"` };
  return { ok: true, real: failures.filter((f) => expect.some((e) => f.includes(e))) };
}

// ---------------------------------------------------------------------------------------------
const argv = process.argv.slice(2);
const only = argv.includes("--red-control") ? argv[argv.indexOf("--red-control") + 1] : null;

if (only) {
  if (!RED_CONTROLS[only]) { console.log(`unknown red control: ${only}`); process.exit(2); }
  let r;
  try { r = runControl(only); } catch (e) { console.log(`RED CONTROL "${only}" BROKE — ${e.message}`); process.exit(1); }
  if (!r.ok) { console.log(`RED CONTROL "${only}" ${r.why}`); r.real.slice(0, 3).forEach((f) => console.log("   " + f)); process.exit(1); }
  console.log(`red control "${only}": caught — as expected`);
  r.real.slice(0, 3).forEach((f) => console.log("   " + f));
  process.exit(0);
}

const st = loadState();
const { pass, failures, claims, sources } = runChecks(st);
for (const f of failures) console.log("FAIL: " + f);
const sourced = claims - failures.length;
console.log(`\ncheck-english-a-exam-claims: ${pass} claim-free units, ${failures.length} failed`
  + ` · ${claims} exam-structure claims found, ${sourced} sourced by the data`
  + ` · sourced from ${sources.papers.size} paper(s), ${sources.sections.size} section(s),`
  + ` ${sources.allMarkFigures.size} mark figures, ${sources.percents.size} percentage(s)`);

if (argv.includes("--no-red-control")) process.exit(failures.length ? 1 : 0);

// Red controls run by DEFAULT — the suite passes no arguments, so this is the path it takes.
let bad = 0;
for (const name of Object.keys(RED_CONTROLS)) {
  let r;
  try { r = runControl(name); } catch (e) { bad++; console.log(`BROKEN: ${name} — ${e.message}`); continue; }
  if (!r.ok) { bad++; console.log(`${r.real.length ? "WRONG ASSERTION" : "NOT CAUGHT"}: ${name} — ${r.why}`); }
  else console.log(`caught (${r.real.length}): ${name} — ${r.real[0]}`);
}
console.log(`${Object.keys(RED_CONTROLS).length} red controls, ${bad} not caught`);
// ONE exit code for both halves: a failing real check and an uncaught control are both red.
process.exit(failures.length || bad ? 1 : 0);
