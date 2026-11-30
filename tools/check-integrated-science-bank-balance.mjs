// check-integrated-science-bank-balance — the Integrated Science practice bank and
// knowledge check must tell the truth about the 96 lessons that actually ship.
//
// The section build (PRs #276-#281) took the subject from 18 lessons to 96 in 24 modules and
// froze the two banks while it ran, so the bank that shipped was the one written against the
// OLD shape: 100 questions on 18 topics, 78 lessons with nothing to practise, and a knowledge
// check whose 25 questions sat on 18 lessons in 13 of the 24 modules. Nothing failed, because
// no harness looked at the banks at all.
//
// This harness is that look. It asserts, for content/integrated-science and its
// byte-identical public/content mirror:
//   1. practice holds exactly the bank size the site PROMISES — practiceBankSize() from
//      src/data/bankSizes.js, never a number retyped here — and that promise is the owner's
//      200 (ruling 2026-11-28, the second exception after Mathematics's 150). The per-paper
//      size is DERIVED from it through questionsPerPaper(), never hardcoded, and the five
//      papers must between them hold every question exactly once.
//   2. EVERY lesson id in modules.json appears as the topic of at least one practice question.
//      A lesson with no question is a defect, and the run prints the list either way.
//   3. the knowledge check holds exactly knowledgeCheckSize() questions, on that many DISTINCT
//      lessons, covering all 24 modules — and it prints the per-module table.
//   4. no two questions in a bank carry the same prompt text (case- and space-folded), no
//      prompt is shared between the two banks, ids are unique, and every item is a well-formed
//      MCQ: four distinct options, the answer among them, a real explanation, a real lesson tag.
//   5. content/ and public/content/ are byte-identical for both files.
//   6. the ledger docs/integrated-science-bank-rebalance.md closes: its accounting line must
//      add up (kept + re-tagged + retired = the old bank; kept + re-tagged + authored = this
//      one), its retirement tables must hold exactly the rows its machine-readable counts claim,
//      every retirement must carry a written reason, and no retired id may still be in the bank.
//
// What it cannot prove: that the science is true, or that a re-tagged question is really taught
// by the lesson it now carries. Only a reader can do that.
//
// Red controls run on a bare invocation (the suite passes no arguments); --no-red-control is the
// only opt-out, and ONE exit code covers both halves. Every control is pinned in RED_EXPECT to
// the assertion it exists for, and a mutation whose target text is missing throws — reported as
// BROKEN, never as caught.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { practiceBankSize, knowledgeCheckSize, questionsPerPaper } from "../src/data/bankSizes.js";
import { PRACTICE_PAPER_COUNT, splitPracticePapers } from "../src/data/practicePapers.js";

const SUBJECT = "integrated-science";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEDGER = `docs/${SUBJECT}-bank-rebalance.md`;
const OWNER_BANK_SIZE = 200; // the owner's ruling, not the site default
const OWNER_KC_SIZE = 25;
const SHAPE = ["id", "question", "options", "answer", "explanation", "topic"];

const readText = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const readBytes = (p) => fs.readFileSync(path.join(ROOT, p));
const fold = (s) => String(s).replace(/\s+/g, " ").trim().toLowerCase();

function loadState() {
  const modules = JSON.parse(readText(`content/${SUBJECT}/modules.json`));
  return {
    modules,
    practice: JSON.parse(readText(`content/${SUBJECT}/practice.json`)),
    kc: JSON.parse(readText(`content/${SUBJECT}/knowledge-check.json`)),
    ledger: readText(LEDGER),
    mirror: {
      "practice.json": [
        readBytes(`content/${SUBJECT}/practice.json`),
        readBytes(`public/content/${SUBJECT}/practice.json`),
      ],
      "knowledge-check.json": [
        readBytes(`content/${SUBJECT}/knowledge-check.json`),
        readBytes(`public/content/${SUBJECT}/knowledge-check.json`),
      ],
    },
  };
}

// ---------------------------------------------------------------------------------------------
// The ledger. Parsed INSIDE its own "## " heading: a whole-doc regex counts a retirement row
// and a re-tag row as the same thing, because they differ only in whether the third cell is
// prose.
// ---------------------------------------------------------------------------------------------
function docSection(doc, heading) {
  const start = doc.indexOf(heading);
  if (start < 0) return null;
  const rest = doc.slice(start + heading.length);
  const next = rest.search(/^## /m);
  return next < 0 ? rest : rest.slice(0, next);
}

function tableRows(section) {
  if (section == null) return null;
  const rows = [];
  for (const line of section.split("\n")) {
    const m = line.match(/^\|\s*`([A-Za-z]+\d+)`\s*\|(.*)\|\s*$/);
    if (!m) continue;
    const cells = m[2].split("|").map((c) => c.trim());
    rows.push({ id: m[1], cells });
  }
  return rows;
}

function ledgerFacts(doc) {
  const read = (re) => {
    const m = doc.match(re);
    return m ? Number(m[1]) : null;
  };
  const accounting = doc.match(/\*\s*kept in place\s+(\d+)\s*\|\s*re-tagged\s+(\d+)\s*\|\s*retired\s+(\d+)\s*\|\s*newly authored\s+(\d+)/);
  const practiceSection = docSection(doc, "## Practice retirements");
  const kcSection = docSection(doc, "## Knowledge-check retirements");
  return {
    accounting: accounting
      ? { kept: Number(accounting[1]), retagged: Number(accounting[2]), retired: Number(accounting[3]), authored: Number(accounting[4]) }
      : null,
    practiceRetirements: read(/\*\s*practice retirements:\s*(\d+)/),
    kcRetirements: read(/\*\s*knowledge-check retirements:\s*(\d+)/),
    practiceRows: practiceSection == null ? null : practiceSection.trim().startsWith("None") ? [] : tableRows(practiceSection),
    kcRows: tableRows(kcSection),
  };
}

// ---------------------------------------------------------------------------------------------
// The checks, as pure functions over a state object so the controls can feed doctored copies.
// ---------------------------------------------------------------------------------------------
function runChecks(st) {
  const failures = [];
  let pass = 0;
  const check = (ok, msg) => {
    if (ok) pass += 1;
    else failures.push(msg);
  };
  const note = (msg) => failures.push("\u0000" + msg); // printed, never counted as a failure

  const lessonIds = [];
  const lessonModule = new Map();
  const moduleIds = [];
  for (const m of st.modules) {
    moduleIds.push(m.id);
    for (const l of m.lessons) {
      lessonIds.push(l.id);
      lessonModule.set(l.id, m.id);
    }
  }

  // 1. the promised size and the derived paper split
  const wantPractice = practiceBankSize(SUBJECT);
  const wantKc = knowledgeCheckSize();
  check(
    wantPractice === OWNER_BANK_SIZE,
    `src/data/bankSizes.js promises Integrated Science ${OWNER_BANK_SIZE} practice questions (found ${wantPractice})`,
  );
  check(
    st.practice.length === wantPractice,
    `practice holds exactly the promised ${wantPractice} questions (found ${st.practice.length})`,
  );
  check(wantKc === OWNER_KC_SIZE, `the knowledge check size is ${OWNER_KC_SIZE} (found ${wantKc})`);
  check(st.kc.length === wantKc, `the knowledge check holds exactly ${wantKc} questions (found ${st.kc.length})`);

  const perPaper = questionsPerPaper(wantPractice);
  check(
    perPaper * PRACTICE_PAPER_COUNT === wantPractice,
    `the bank size divides into ${PRACTICE_PAPER_COUNT} whole papers (${wantPractice} / ${PRACTICE_PAPER_COUNT} = ${perPaper})`,
  );
  const papers = splitPracticePapers(st.practice, perPaper);
  check(papers.length === PRACTICE_PAPER_COUNT, `the split produces ${PRACTICE_PAPER_COUNT} papers (found ${papers.length})`);
  for (const p of papers) {
    check(
      p.questions.length === perPaper,
      `practice paper ${p.paper} holds ${perPaper} questions (found ${p.questions.length})`,
    );
  }
  const seen = new Map();
  for (const p of papers) for (const q of p.questions) seen.set(q.id, (seen.get(q.id) || 0) + 1);
  check(seen.size === st.practice.length, `every practice question is reached by a paper (${seen.size} of ${st.practice.length})`);
  check(
    [...seen.values()].every((n) => n === 1),
    `no practice question sits in two papers (${[...seen.entries()].filter(([, n]) => n !== 1).map(([id]) => id).join(", ") || "none"})`,
  );

  // 2. every lesson drilled
  const perLesson = new Map();
  for (const q of st.practice) perLesson.set(q.topic, (perLesson.get(q.topic) || 0) + 1);
  const undrilled = lessonIds.filter((id) => !perLesson.has(id));
  check(
    undrilled.length === 0,
    `every lesson in the subject is drilled by at least one practice question (undrilled: ${undrilled.join(", ") || "none"})`,
  );
  const orphan = [...perLesson.keys()].filter((t) => !lessonModule.has(t));
  check(
    orphan.length === 0,
    `every practice question is tagged to a real lesson (orphans: ${orphan.join(", ") || "none"})`,
  );
  note(`practice per lesson: ${lessonIds.map((id) => `${id}=${perLesson.get(id) || 0}`).join(" ")}`);

  // 3. the knowledge check
  const kcTopics = st.kc.map((q) => q.topic);
  const kcDistinct = [...new Set(kcTopics)];
  check(
    kcDistinct.length === wantKc,
    `the knowledge check sits on ${wantKc} distinct lessons (found ${kcDistinct.length})`,
  );
  const kcModules = new Set(kcDistinct.map((t) => lessonModule.get(t)));
  const missingModules = moduleIds.filter((id) => !kcModules.has(id));
  check(
    missingModules.length === 0,
    `every module carries a knowledge-check question (missing: ${missingModules.join(", ") || "none"})`,
  );
  const kcOrphan = kcTopics.filter((t) => !lessonModule.has(t));
  check(kcOrphan.length === 0, `every knowledge-check question is tagged to a real lesson (orphans: ${kcOrphan.join(", ") || "none"})`);
  const perModule = moduleIds.map((id) => `${id}=${kcDistinct.filter((t) => lessonModule.get(t) === id).length}`).join(" ");
  note(`knowledge check per module: ${perModule}`);

  // 4. shape and text
  const checkBank = (bank, name, otherPrompts) => {
    const ids = bank.map((q) => q.id);
    check(new Set(ids).size === ids.length, `${name} question ids are unique (${ids.length - new Set(ids).size} duplicate)`);
    const counts = new Map();
    for (const q of bank) counts.set(fold(q.question), (counts.get(fold(q.question)) || 0) + 1);
    const dupes = [...counts.entries()].filter(([, n]) => n > 1).map(([t]) => t);
    check(dupes.length === 0, `no two ${name} questions carry the same prompt (duplicates: ${dupes.length})`);
    const shared = bank.filter((q) => otherPrompts.has(fold(q.question))).map((q) => q.id);
    check(shared.length === 0, `no ${name} prompt is also a question in the other bank (shared: ${shared.join(", ") || "none"})`);
    for (const q of bank) {
      check(
        Array.isArray(q.options) && q.options.length === 4 && new Set(q.options).size === 4,
        `${name} ${q.id} offers four distinct options`,
      );
      check(q.options.includes(q.answer), `${name} ${q.id} has its answer among its own options`);
      check(typeof q.explanation === "string" && q.explanation.trim().length > 0, `${name} ${q.id} carries a real explanation`);
      check(lessonModule.has(q.topic), `${name} ${q.id} is tagged to a lesson of this subject`);
      check(
        JSON.stringify(Object.keys(q)) === JSON.stringify(SHAPE),
        `${name} ${q.id} carries exactly the six fields every question carries`,
      );
    }
  };
  const practicePrompts = new Set(st.practice.map((q) => fold(q.question)));
  const kcPrompts = new Set(st.kc.map((q) => fold(q.question)));
  checkBank(st.practice, "practice", kcPrompts);
  checkBank(st.kc, "knowledge-check", practicePrompts);

  // 5. the mirrors
  for (const [name, [a, b]] of Object.entries(st.mirror)) {
    check(Buffer.compare(a, b) === 0, `public/content/${SUBJECT}/${name} is byte-identical to content/${SUBJECT}/${name}`);
  }

  // 6. the ledger closes
  const facts = ledgerFacts(st.ledger);
  check(facts.accounting != null, `the ledger carries the accounting line "kept in place A | re-tagged B | retired C | newly authored D"`);
  check(facts.practiceRetirements != null, "the ledger states its practice retirement count");
  check(facts.kcRetirements != null, "the ledger states its knowledge-check retirement count");
  if (facts.accounting) {
    const { kept, retagged, retired, authored } = facts.accounting;
    const oldBank = kept + retagged + retired;
    check(oldBank === 100, `the ledger's accounting closes on the old bank of 100 (${kept} + ${retagged} + ${retired} = ${oldBank})`);
    check(
      kept + retagged + authored === st.practice.length,
      `the ledger's accounting closes on the shipped bank (${kept} + ${retagged} + ${authored} = ${kept + retagged + authored}, shipped ${st.practice.length})`,
    );
    check(
      retired === facts.practiceRetirements,
      `the ledger's practice retirement count matches its accounting line (${facts.practiceRetirements} vs ${retired})`,
    );
  }
  check(facts.practiceRows != null, "the ledger carries a Practice retirements section");
  check(facts.kcRows != null, "the ledger carries a Knowledge-check retirements section");
  if (facts.practiceRows) {
    check(
      facts.practiceRows.length === facts.practiceRetirements,
      `the Practice retirements table holds ${facts.practiceRetirements} row(s) (found ${facts.practiceRows.length})`,
    );
  }
  if (facts.kcRows) {
    check(
      facts.kcRows.length === facts.kcRetirements,
      `the Knowledge-check retirements table holds ${facts.kcRetirements} row(s) (found ${facts.kcRows.length})`,
    );
    const bare = facts.kcRows.filter((r) => !(r.cells[r.cells.length - 1] || "").trim());
    check(bare.length === 0, `every knowledge-check retirement carries a written reason (bare: ${bare.map((r) => r.id).join(", ") || "none"})`);
    const stillShipped = facts.kcRows.map((r) => r.id).filter((id) => st.kc.some((q) => q.id === id));
    check(
      stillShipped.length === 0,
      `a retired knowledge-check question is not still in the bank (still shipped: ${stillShipped.join(", ") || "none"})`,
    );
  }

  return { pass, failures, lessonIds, moduleIds };
}

// ---------------------------------------------------------------------------------------------
// Red controls: each one doctors a COPY of the shipped state and must be caught by the exact
// assertion it exists for. A control whose target text is missing throws -> BROKEN.
// ---------------------------------------------------------------------------------------------
const mustFind = (cond, what) => {
  if (!cond) throw new Error(`mutation target not found: ${what}`);
};

export const RED_CONTROLS = {
  // drop the only question of a lesson -> the drill assertion must bite
  "lesson-undrilled": (st) => {
    const counts = new Map();
    for (const q of st.practice) counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
    const victim = [...counts.entries()].find(([, n]) => n === 1);
    mustFind(victim, "a lesson with exactly one practice question");
    st.practice = st.practice.filter((q) => q.topic !== victim[0]);
  },
  // copy one prompt onto another question -> the duplicate-prompt assertion must bite
  "duplicate-prompt": (st) => {
    mustFind(st.practice.length > 1, "two practice questions");
    st.practice[1] = { ...st.practice[1], question: st.practice[0].question };
  },
  // break the answer/option pairing -> the MCQ assertion must bite
  "answer-not-an-option": (st) => {
    mustFind(st.practice.length > 0, "a practice question");
    st.practice[0] = { ...st.practice[0], answer: "None of these is offered" };
  },
  // move a module's only KC question into another module -> the module-coverage assertion
  "kc-module-uncovered": (st) => {
    const lessonModule = new Map();
    for (const m of st.modules) for (const l of m.lessons) lessonModule.set(l.id, m.id);
    const byModule = new Map();
    for (const q of st.kc) {
      const m = lessonModule.get(q.topic);
      if (!byModule.has(m)) byModule.set(m, []);
      byModule.get(m).push(q);
    }
    const victim = [...byModule.entries()].find(([, qs]) => qs.length === 1);
    mustFind(victim, "a module with exactly one KC question");
    const home = st.kc.find((q) => q.topic === victim[1][0].topic);
    const donor = st.kc.find((q) => q !== home);
    st.kc = st.kc.map((q) => (q === home ? { ...q, topic: donor.topic } : q));
  },
  // put two KC questions on one lesson -> the distinct-lesson assertion must bite
  "kc-lesson-repeated": (st) => {
    mustFind(st.kc.length > 1, "two KC questions");
    st.kc = st.kc.map((q, i) => (i === 0 ? { ...q, topic: st.kc[1].topic } : q));
  },
  // drift one mirror -> the byte-identity assertion must bite
  "mirror-drifted": (st) => {
    const [a] = st.mirror["practice.json"];
    st.mirror["practice.json"] = [a, Buffer.concat([a, Buffer.from("\n")])];
  },
  // break the ledger's arithmetic -> the accounting assertion must bite
  "ledger-accounting-broken": (st) => {
    const before = st.ledger;
    st.ledger = st.ledger.replace(/\*\s*kept in place\s+(\d+)/, (m, n) => m.replace(n, String(Number(n) + 1)));
    mustFind(st.ledger !== before, "the ledger's accounting line");
  },
  // blank one retirement reason -> the written-reason assertion must bite
  "retirement-reason-blanked": (st) => {
    const section = docSection(st.ledger, "## Knowledge-check retirements");
    mustFind(section, "the Knowledge-check retirements section");
    const row = section.split("\n").find((l) => /^\|\s*`[A-Za-z]+\d+`\s*\|/.test(l));
    mustFind(row, "a knowledge-check retirement row");
    const cells = row.split("|");
    const blanked = [cells[0], cells[1], cells[2], " ", cells[cells.length - 1]].join("|");
    const before = st.ledger;
    st.ledger = st.ledger.replace(row, blanked);
    mustFind(st.ledger !== before, "the retirement row replacement");
  },
  // put a retired question back in the bank -> the retired-but-shipped assertion must bite
  "retired-still-shipped": (st) => {
    const facts = ledgerFacts(st.ledger);
    mustFind(facts.kcRows && facts.kcRows.length > 0, "a knowledge-check retirement row");
    const gone = facts.kcRows[0].id;
    st.kc = [...st.kc, { ...st.kc[0], id: gone }];
  },
  // promise a different bank size than the bank holds -> the size assertion must bite
  "bank-size-drifted": (st) => {
    mustFind(st.practice.length > 0, "a practice question");
    st.practice = st.practice.slice(1);
  },
};

// What each control must be caught BY.
export const RED_EXPECT = {
  "lesson-undrilled": ["every lesson in the subject is drilled by at least one practice question"],
  "duplicate-prompt": ["no two practice questions carry the same prompt"],
  "answer-not-an-option": ["has its answer among its own options"],
  "kc-module-uncovered": ["every module carries a knowledge-check question"],
  "kc-lesson-repeated": ["the knowledge check sits on 25 distinct lessons"],
  "mirror-drifted": ["is byte-identical to content/integrated-science/practice.json"],
  "ledger-accounting-broken": ["the ledger's accounting closes on the old bank of 100"],
  "retirement-reason-blanked": ["every knowledge-check retirement carries a written reason"],
  "retired-still-shipped": ["a retired knowledge-check question is not still in the bank"],
  "bank-size-drifted": ["practice holds exactly the promised"],
};

function runControl(name) {
  const st = loadState();
  RED_CONTROLS[name](st);
  const { failures } = runChecks(st);
  const real = failures.filter((f) => !f.startsWith("\u0000"));
  if (!real.length) return { ok: false, real, why: "WAS NOT CAUGHT — the check is blind to it" };
  const expect = RED_EXPECT[name] || [];
  const missing = expect.filter((e) => !real.some((f) => f.includes(e)));
  if (missing.length) return { ok: false, real, why: `CAUGHT BY THE WRONG ASSERTION — no failure containing "${missing[0]}"` };
  return { ok: true, real: real.filter((f) => expect.some((e) => f.includes(e))) };
}

// ---------------------------------------------------------------------------------------------
const argv = process.argv.slice(2);
const only = argv.includes("--red-control") ? argv[argv.indexOf("--red-control") + 1] : null;

if (only) {
  if (!RED_CONTROLS[only]) {
    console.log(`unknown red control: ${only}`);
    process.exit(2);
  }
  let r;
  try {
    r = runControl(only);
  } catch (e) {
    console.log(`RED CONTROL "${only}" BROKEN — ${e.message}`);
    process.exit(1);
  }
  if (!r.ok) {
    console.log(`RED CONTROL "${only}" ${r.why}`);
    r.real.slice(0, 3).forEach((f) => console.log("   " + f));
    process.exit(1);
  }
  console.log(`red control "${only}": caught — as expected`);
  r.real.slice(0, 3).forEach((f) => console.log("   " + f));
  process.exit(0);
}

const st = loadState();
const { pass, failures, lessonIds } = runChecks(st);
for (const f of failures) console.log(f.startsWith("\u0000") ? `\n${f.slice(1)}` : "FAIL: " + f);
const realFailures = failures.filter((f) => !f.startsWith("\u0000")).length;
console.log(
  `\ncheck-integrated-science-bank-balance: ${pass} checks passed, ${realFailures} failed · ` +
    `practice ${st.practice.length} (${questionsPerPaper(practiceBankSize(SUBJECT))} per paper) · ` +
    `knowledge check ${st.kc.length} on ${new Set(st.kc.map((q) => q.topic)).size} lessons · ` +
    `${lessonIds.length} lessons drilled`,
);

if (argv.includes("--no-red-control")) process.exit(realFailures ? 1 : 0);

let bad = 0;
for (const name of Object.keys(RED_CONTROLS)) {
  let r;
  try {
    r = runControl(name);
  } catch (e) {
    bad += 1;
    console.log(`BROKEN: ${name} — ${e.message}`);
    continue;
  }
  if (!r.ok) {
    bad += 1;
    console.log(`${r.real.length ? "WRONG ASSERTION" : "NOT CAUGHT"}: ${name} — ${r.why}`);
  } else console.log(`caught (${r.real.length}): ${name} — ${r.real[0]}`);
}
console.log(`${Object.keys(RED_CONTROLS).length} red controls, ${bad} not caught`);
process.exit(realFailures || bad ? 1 : 0);
