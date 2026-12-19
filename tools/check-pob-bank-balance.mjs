// check-pob-bank-balance — the Principles of Business practice bank and knowledge check must
// tell the truth about the 85 lessons that actually ship.
//
// The coverage build took PoB to 85 lessons across the owner's ten sections and FROZE both banks
// while it ran. PR 1 brought the practice bank to 100 on the standard floor (every lesson
// practised). PR 2 finishes the job: the owner's 2026-12-19 call took the bank to 150 (30 a
// paper) because 85 lessons at the standard 100 is under 1.6 practice questions a lesson, the
// knowledge check was put on 25 distinct lessons - one item each, all ten sections represented -
// and the bank's answer positions were re-balanced (they had sat 63/36/1/0 before PR 1's
// rotation, and the knowledge check 20 of 25 on position B).
//
// Nothing failed before this harness existed, because no harness had ever looked at PoB's banks.
// This harness is that look, for content/principles-of-business and its byte-identical
// public/content mirror:
//   1. the practice bank holds exactly the size the site PROMISES - practiceBankSize(SUBJECT)
//      from src/data/bankSizes.js, never a number retyped here - and the knowledge check holds
//      knowledgeCheckSize(). The per-paper size is DERIVED through questionsPerPaper(). The
//      promised bank must also clear the rule that put PoB on 150: no fewer than 1.6 practice
//      questions a lesson (Physics at 61 lessons / 100 = 1.64 is the shipped floor).
//   2. every practice topic is a real lesson id and EVERY one of the 85 lessons is drilled by at
//      least one practice question; the knowledge check sits on exactly knowledgeCheckSize()
//      distinct real lessons, every section carries at least one, and its per-section spread is
//      the one DECLARED below - which must itself be the largest-remainder allocation of the 25
//      places by section lesson count, so the declared spread cannot drift from the data.
//   3. item shape: exactly the six fields in order, the answer among four distinct non-empty
//      options, an explanation that is a real sentence, unique ids.
//   4. answer positions: all four positions used, none holding more than 40% of the items, in
//      the practice bank AND in the knowledge check.
//   5. the bank order splits into PRACTICE_PAPER_COUNT papers of questionsPerPaper(), between
//      them every question exactly once, and EACH paper spans all ten sections. The bank's ORDER
//      *is* the split (src/data/practicePapers.js slices consecutive runs), so a spread that
//      looks right in the bank can still be missing a section in the last paper.
//   6. content/ and public/content/ are byte-identical for both files.
//   7. no prompt repeats inside a bank, none is shared between the two banks.
//   8. no question, option or explanation carries a digit (so no year, rate, threshold, fee,
//      amount or percentage), a percentage in words, or a currency symbol. The shipped bank
//      already uses "dollar" as a currency NAME with no amount ("a dollar circulating at home",
//      "the Eastern Caribbean dollar"), so the assertion bites on digits, per-cent wording and
//      currency symbols rather than on the word.
//   9. the ledger closes. KC_RETIREMENTS and KC_AUTHORED are the pass's written record, kept
//      here so they cannot drift from the bank: every retirement carries a written reason, no
//      retired id is still shipped, every authored id is shipped on its declared lesson, and
//      kept + retired = the promised count = kept + authored (both banks are exactly the
//      promised size, so retired must equal authored). Practice: the pass started from the
//      highest id PREVIOUS_PRACTICE_MAX and ids are never renumbered, so every id above it is
//      authored and every id at or below it sits in the first (size - authored) places.
//
// What it cannot prove: that an authored question's answer is the right one, or that it is
// taught by the lesson it is tagged to. Only a reader can do that.
//
// Red controls run on a bare invocation (the suite passes no arguments); --no-red-control is the
// only opt-out, and ONE exit code covers both halves. Every control is pinned in RED_EXPECT to the
// assertion it exists for, and every mutation is derived from the data it doctors, so no control
// expires when the bank changes. A mutation whose target is missing throws - reported as BROKEN,
// never as caught.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { practiceBankSize, knowledgeCheckSize, questionsPerPaper } from "../src/data/bankSizes.js";
import { PRACTICE_PAPER_COUNT, splitPracticePapers } from "../src/data/practicePapers.js";

const SUBJECT = "principles-of-business";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHAPE = ["id", "question", "options", "answer", "explanation", "topic"];
const POS = ["A", "B", "C", "D"];

// The rule the owner's 2026-12-19 call applied, and the ceiling on any one answer position.
const RULE_FLOOR_PER_LESSON = 1.6;
const MAX_POSITION_SHARE = 0.4;

// The highest practice id on main when this pass branched (PR 1 shipped p166 last). Ids are
// never renumbered or reused, so every id above it is newly authored by PR 2.
const PREVIOUS_PRACTICE_MAX = 166;
const AUTHORED_PRACTICE_COUNT = 50;

// The knowledge check's spread across the ten sections, one item per lesson: 25 places over 85
// lessons by largest remainder (sec-5 and sec-7 take the first extras, sec-9 the smallest
// section still gets a place, and the declared spread must equal the derived one).
const KC_SECTION_SPREAD = {
  "pob-sec-1": 3,
  "pob-sec-2": 3,
  "pob-sec-3": 2,
  "pob-sec-4": 2,
  "pob-sec-5": 3,
  "pob-sec-6": 2,
  "pob-sec-7": 3,
  "pob-sec-8": 2,
  "pob-sec-9": 1,
  "pob-sec-10": 4,
};

// THIS pass's written record: the nine knowledge-check items retired (each was a second item on
// a lesson another item already carried), and the nine authored in their place. No retired item
// could be re-tagged honestly: every one of the nine is taught only by the legacy lesson it was
// tagged to, so each was retired and its place went to a section that had no knowledge check.
const KC_RETIREMENTS = {
  kc6: "A second item on pob-l2-3 (insurable interest); the section's two places are kept by kc4 (sources of finance) and kc5 (the statement of financial position), and the principle is drilled in practice by p34 and p35 on pob-s4-7 (indemnity, utmost good faith).",
  kc9: "A second item on the promotion mix; pob-l3-3 keeps p50 (advertising is paid, non-personal) and p192 (after-sale service), and the section's two knowledge-check places are kept by kc7 (market research) and kc8 (the marketing mix).",
  kc16: "An item asking for an example of an indirect tax; its ground is now drilled in practice by p195 ('Why does an indirect tax such as general consumption tax raise the price a customer pays?'), and the section's single place is kept by kc25, which covers the government's provision of infrastructure.",
  kc19: "A second item on pob-l1-1 (goods and services); pob-l1-1 keeps kc1 (scarcity) and p1 (a want differs from a need), and the section's three places are kept by kc1, kc2 and kc3.",
  kc20: "A second item on pob-l2-1 (microfinance); kc4 keeps the sources-of-finance place with hire purchase, and microfinance is taught in pob-l2-1 and in the banking lesson pob-l2-3.",
  kc21: "A second item on pob-l2-2 (debtors records); kc5 keeps the financial-records place with the statement of financial position, and the lesson's own items p26 (budget) and p174 (cash-flow forecast) drill its records ground.",
  kc22: "A second item on pob-l3-2 (product development); kc8 keeps the marketing-mix place, and the product and pricing ground is drilled by p45 (maturity) and p47 (price skimming).",
  kc23: "A second item on pob-l4-2 (stock valuation); kc11 keeps the place with layout, and pob-l4-2's stock ground is drilled by p64 (lead time) and p67 (just-in-time).",
  kc24: "A second item on pob-l5-2 (communication); kc14 keeps the place with Herzberg's motivators, and pob-l5-2 is drilled by p80 (hygiene factors) and p84 (democratic leadership).",
};

const KC_AUTHORED = {
  kc26: { lesson: "pob-s4-1", what: "a contract is an agreement the law will enforce" },
  kc27: { lesson: "pob-s4-3", what: "a deed is used for the promises that must be certain, such as the transfer of land" },
  kc28: { lesson: "pob-s5-1", what: "tourism is resource-based because it is built on the sun, sea and sand" },
  kc29: { lesson: "pob-s5-6", what: "an advantage a small business offers its customers" },
  kc30: { lesson: "pob-s7-1", what: "stock accuracy compares the records with the shelf" },
  kc31: { lesson: "pob-s7-2", what: "an agent earns a commission without taking title" },
  kc32: { lesson: "pob-s7-4", what: "a bill of lading is dirty or claused when it notes damage" },
  kc33: { lesson: "pob-s10-3", what: "business-to-business e-commerce" },
  kc34: { lesson: "pob-s10-5", what: "respect for intellectual property" },
};

const readText = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const readBytes = (p) => fs.readFileSync(path.join(ROOT, p));
const fold = (s) => String(s).replace(/\s+/g, " ").trim().toLowerCase();
const idNumber = (id) => Number(String(id).replace(/^[A-Za-z]+/, ""));
const mustFind = (cond, what) => {
  if (!cond) throw new Error(`cannot find ${what} to doctor`);
};

function loadState() {
  const modules = JSON.parse(readText(`content/${SUBJECT}/modules.json`));
  return {
    modules,
    sections: modules.map((m) => m.id),
    practice: JSON.parse(readText(`content/${SUBJECT}/practice.json`)),
    kc: JSON.parse(readText(`content/${SUBJECT}/knowledge-check.json`)),
    retirements: { kc: { ...KC_RETIREMENTS } },
    authored: { kc: { ...KC_AUTHORED } },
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

// Largest-remainder allocation of `total` places over sections by lesson count: every section
// gets its floor, the leftovers go to the largest remainders, ties to the earlier section.
function largestRemainder(weights, total) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w, i) => ({ i, exact: (total * w) / sum }));
  const out = raw.map((r) => Math.floor(r.exact));
  let left = total - out.reduce((a, b) => a + b, 0);
  const order = raw
    .map((r) => ({ i: r.i, rem: r.exact - Math.floor(r.exact) }))
    .sort((a, b) => (b.rem - a.rem) || (a.i - b.i));
  for (let k = 0; k < order.length && left > 0; k += 1) {
    out[order[k].i] += 1;
    left -= 1;
  }
  return out;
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

  const modules = st.modules;
  const sections = st.sections;
  const lessonIds = modules.flatMap((m) => m.lessons.map((l) => l.id));
  const lessonSection = new Map();
  const lessonsBySection = new Map(sections.map((s) => [s, 0]));
  for (const m of modules) {
    for (const l of m.lessons) {
      lessonSection.set(l.id, m.id);
      lessonsBySection.set(m.id, lessonsBySection.get(m.id) + 1);
    }
  }
  const P = st.practice;
  const K = st.kc;
  const PRACTICE_SIZE = practiceBankSize(SUBJECT);
  const PER_PAPER = questionsPerPaper(PRACTICE_SIZE);
  const KC_SIZE = knowledgeCheckSize();
  const posOf = (q) => POS[q.options.indexOf(q.answer)];
  const countPositions = (items) => {
    const c = { A: 0, B: 0, C: 0, D: 0 };
    for (const q of items) if (posOf(q)) c[posOf(q)] += 1;
    return c;
  };
  const posLine = (c) => POS.map((p) => `${p} ${c[p]}`).join(" / ");

  // 1. the promised sizes --------------------------------------------------------------------
  check(P.length === PRACTICE_SIZE, `practice holds exactly the promised ${PRACTICE_SIZE} questions (found ${P.length})`);
  check(K.length === KC_SIZE, `the knowledge check holds exactly ${KC_SIZE} questions (found ${K.length})`);
  check(
    PRACTICE_SIZE / lessonIds.length >= RULE_FLOOR_PER_LESSON,
    `the promised bank size gives at least ${RULE_FLOOR_PER_LESSON} practice questions per lesson (${PRACTICE_SIZE} over ${lessonIds.length})`,
  );

  // 2. coverage ----------------------------------------------------------------------------
  const strayPractice = P.filter((q) => !lessonSection.has(q.topic)).map((q) => q.id);
  check(strayPractice.length === 0, `every practice question is tagged to a real lesson id (stray: ${strayPractice.join(", ")})`);
  const drilled = new Set(P.map((q) => q.topic));
  const unpractised = lessonIds.filter((l) => !drilled.has(l));
  check(
    unpractised.length === 0,
    `every lesson in the subject is drilled by at least one practice question (unpractised: ${unpractised.join(", ") || "none"})`,
  );

  const strayKc = K.filter((q) => !lessonSection.has(q.topic)).map((q) => q.id);
  check(strayKc.length === 0, `every knowledge-check question is tagged to a real lesson id (stray: ${strayKc.join(", ")})`);
  const kcLessons = K.map((q) => q.topic);
  const kcDistinct = new Set(kcLessons);
  check(
    kcDistinct.size === KC_SIZE && K.length === KC_SIZE,
    `the knowledge check sits on ${KC_SIZE} distinct lessons (found ${kcDistinct.size} on ${K.length} items)`,
  );
  const kcPerSection = Object.fromEntries(sections.map((s) => [s, 0]));
  for (const l of kcDistinct) if (lessonSection.has(l)) kcPerSection[lessonSection.get(l)] += 1;
  const kcMissingSections = sections.filter((s) => kcPerSection[s] === 0);
  check(
    kcMissingSections.length === 0,
    `every section carries a knowledge-check question (missing: ${kcMissingSections.join(", ") || "none"})`,
  );
  const declaredKeysOk =
    Object.keys(KC_SECTION_SPREAD).length === sections.length && sections.every((s) => Number.isInteger(KC_SECTION_SPREAD[s]));
  check(
    declaredKeysOk && sections.every((s) => kcPerSection[s] === KC_SECTION_SPREAD[s]),
    `the knowledge check sits on the declared section spread (${sections.map((s) => `${s.replace("pob-sec-", "S")} ${KC_SECTION_SPREAD[s]}`).join(", ")}) — found ${sections.map((s) => `${s.replace("pob-sec-", "S")} ${kcPerSection[s]}`).join(", ")}`,
  );
  const derivedSpread = largestRemainder(sections.map((s) => lessonsBySection.get(s)), KC_SIZE);
  check(
    declaredKeysOk && sections.every((s, i) => KC_SECTION_SPREAD[s] === derivedSpread[i]),
    `the declared knowledge-check spread is the largest-remainder allocation of ${KC_SIZE} places by lesson count (derived ${derivedSpread.join("/")})`,
  );

  // 3. item shape --------------------------------------------------------------------------
  const all = [...P, ...K];
  const badFields = all.filter((q) => {
    const keys = Object.keys(q);
    return keys.length !== SHAPE.length || keys.some((k, i) => k !== SHAPE[i]);
  });
  check(badFields.length === 0, `every item carries the six fields in order (${SHAPE.join(", ")}) — wrong on: ${badFields.map((q) => q.id).join(", ") || "none"}`);
  const answerMissing = all.filter((q) => !Array.isArray(q.options) || !q.options.includes(q.answer));
  check(
    answerMissing.length === 0,
    `every item has its answer among its own options (${answerMissing.map((q) => q.id).join(", ") || "none"})`,
  );
  const badOptions = all.filter((q) => {
    if (!Array.isArray(q.options) || q.options.length !== 4) return true;
    if (q.options.some((o) => typeof o !== "string" || !o.trim())) return true;
    return new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4;
  });
  check(
    badOptions.length === 0,
    `every item offers four distinct non-empty options (${badOptions.map((q) => q.id).join(", ") || "none"})`,
  );
  const badExplanations = all.filter(
    (q) => typeof q.explanation !== "string" || q.explanation.trim().split(/\s+/).length < 4 || !/[.!?]$/.test(q.explanation.trim()),
  );
  check(
    badExplanations.length === 0,
    `every item's explanation is a real sentence (${badExplanations.map((q) => q.id).join(", ") || "none"})`,
  );
  const dupIds = (items) => items.map((q) => q.id).filter((id, i, arr) => arr.indexOf(id) !== i);
  check(
    dupIds(P).length === 0 && dupIds(K).length === 0,
    `no id is repeated inside a bank (practice: ${dupIds(P).join(", ") || "none"}; knowledge check: ${dupIds(K).join(", ") || "none"})`,
  );

  // 4. answer position spread ---------------------------------------------------------------
  const pPositions = countPositions(P);
  const kPositions = countPositions(K);
  const ceiling = (n) => MAX_POSITION_SHARE * n;
  check(POS.every((p) => pPositions[p] > 0), `all four answer positions are used in the practice bank (${posLine(pPositions)})`);
  check(
    POS.every((p) => pPositions[p] <= ceiling(P.length)),
    `practice answer positions are balanced — none holds more than ${Math.round(MAX_POSITION_SHARE * 100)}% of the ${P.length} items (${posLine(pPositions)})`,
  );
  check(POS.every((p) => kPositions[p] > 0), `all four answer positions are used in the knowledge check (${posLine(kPositions)})`);
  check(
    POS.every((p) => kPositions[p] <= ceiling(K.length)),
    `knowledge-check answer positions are balanced — none holds more than ${Math.round(MAX_POSITION_SHARE * 100)}% of the ${K.length} items (${posLine(kPositions)})`,
  );

  // 5. the five papers ----------------------------------------------------------------------
  const papers = splitPracticePapers(P, PER_PAPER);
  check(papers.length === PRACTICE_PAPER_COUNT, `the bank splits into ${PRACTICE_PAPER_COUNT} papers (found ${papers.length})`);
  check(
    papers.every((pp) => pp.questions.length === PER_PAPER),
    `every practice paper holds ${PER_PAPER} questions (found ${papers.map((pp) => pp.questions.length).join("/") || "none"})`,
  );
  check(
    papers.reduce((n, pp) => n + pp.questions.length, 0) === P.length,
    `the ${PRACTICE_PAPER_COUNT} papers hold every practice question exactly once (${papers.reduce((n, pp) => n + pp.questions.length, 0)} of ${P.length})`,
  );
  papers.forEach((pp, i) => {
    const here = new Set(pp.questions.map((q) => lessonSection.get(q.topic)).filter(Boolean));
    const absent = sections.filter((s) => !here.has(s));
    check(
      absent.length === 0,
      `practice paper ${i + 1} spans all ${sections.length} sections (missing: ${absent.join(", ") || "none"})`,
    );
  });

  // 6. the mirrors --------------------------------------------------------------------------
  for (const file of Object.keys(st.mirror)) {
    const [a, b] = st.mirror[file];
    check(
      a.equals(b),
      `public/content/${SUBJECT}/${file} is byte-identical to content/${SUBJECT}/${file} (${b.length} bytes vs ${a.length})`,
    );
  }

  // 7. prompts ------------------------------------------------------------------------------
  const promptIndex = (items) => {
    const m = new Map();
    for (const q of items) {
      const key = fold(q.question);
      if (!m.has(key)) m.set(key, []);
      m.get(key).push(q.id);
    }
    return [...m.entries()].filter(([, ids]) => ids.length > 1);
  };
  const dupP = promptIndex(P);
  check(dupP.length === 0, `no two practice questions carry the same prompt (${dupP.map(([, ids]) => ids.join(" = ")).join("; ") || "none"})`);
  const dupK = promptIndex(K);
  check(dupK.length === 0, `no two knowledge-check questions carry the same prompt (${dupK.map(([, ids]) => ids.join(" = ")).join("; ") || "none"})`);
  const pSet = new Map(P.map((q) => [fold(q.question), q.id]));
  const shared = K.filter((q) => pSet.has(fold(q.question)));
  check(
    shared.length === 0,
    `no prompt is shared between the practice bank and the knowledge check (${shared.map((q) => `${q.id} = ${pSet.get(fold(q.question))}`).join("; ") || "none"})`,
  );

  // 8. no digits, percentages or currency ---------------------------------------------------
  const textOf = (q) => [q.question, ...(q.options || []), q.explanation].join(" ");
  const digitHits = all.filter((q) => /\d/.test(textOf(q)));
  check(
    digitHits.length === 0,
    `no question, option or explanation in either bank contains a digit — no year, rate, threshold, fee, amount or percentage (${digitHits.map((q) => q.id).join(", ") || "none"})`,
  );
  const pctHits = all.filter((q) => /%|per ?cent|percent/i.test(textOf(q)));
  check(pctHits.length === 0, `no item claims a percentage in words (${pctHits.map((q) => q.id).join(", ") || "none"})`);
  const curHits = all.filter((q) => /[$£€¥]/.test(textOf(q)));
  check(curHits.length === 0, `no item carries a currency symbol (${curHits.map((q) => q.id).join(", ") || "none"})`);

  // 9. the ledger closes --------------------------------------------------------------------
  const retirements = st.retirements.kc;
  const authoredKc = st.authored.kc;
  const blankReasons = Object.entries(retirements).filter(([, reason]) => typeof reason !== "string" || reason.trim().length < 30);
  check(blankReasons.length === 0, `every knowledge-check retirement carries a written reason (${blankReasons.map(([id]) => id).join(", ") || "none"})`);
  const shippedIds = new Set(K.map((q) => q.id));
  const stillShipped = Object.keys(retirements).filter((id) => shippedIds.has(id));
  check(stillShipped.length === 0, `no retired knowledge-check id is still in the bank (${stillShipped.join(", ") || "none"})`);
  const authoredIds = Object.keys(authoredKc);
  const missingAuthored = authoredIds.filter((id) => !shippedIds.has(id));
  const wrongLesson = authoredIds.filter((id) => {
    const q = K.find((x) => x.id === id);
    return q && authoredKc[id].lesson && q.topic !== authoredKc[id].lesson;
  });
  check(
    missingAuthored.length === 0 && wrongLesson.length === 0,
    `every authored knowledge-check item is in the bank on its declared lesson (missing: ${missingAuthored.join(", ") || "none"}; wrong lesson: ${wrongLesson.join(", ") || "none"})`,
  );
  const keptKc = K.filter((q) => !authoredIds.includes(q.id)).length;
  check(
    keptKc + Object.keys(retirements).length === KC_SIZE && keptKc + authoredIds.length === KC_SIZE,
    `the knowledge check's ${KC_SIZE} places close: kept ${keptKc} + retired ${Object.keys(retirements).length} = the promised ${KC_SIZE} = kept ${keptKc} + authored ${authoredIds.length}`,
  );
  const practiceAuthoredIds = P.filter((q) => idNumber(q.id) > PREVIOUS_PRACTICE_MAX).map((q) => q.id);
  const tail = P.slice(P.length - AUTHORED_PRACTICE_COUNT).map((q) => q.id);
  const expectedIds = Array.from({ length: AUTHORED_PRACTICE_COUNT }, (_, i) => `p${PREVIOUS_PRACTICE_MAX + 1 + i}`);
  check(
    practiceAuthoredIds.length === AUTHORED_PRACTICE_COUNT &&
      practiceAuthoredIds.every((id, i) => id === expectedIds[i]) &&
      tail.every((id, i) => id === expectedIds[i]),
    `the newly authored practice ids are p${PREVIOUS_PRACTICE_MAX + 1} upward, exactly ${AUTHORED_PRACTICE_COUNT} of them, and only they sit above p${PREVIOUS_PRACTICE_MAX}`,
  );

  return {
    pass,
    failures,
    lessonIds,
    sections,
    kcPerSection,
    pPositions,
    kPositions,
    papers,
    lessonCounts: lessonIds.map((l) => [l, P.filter((q) => q.topic === l).length]),
  };
}

// ---------------------------------------------------------------------------------------------
// Red controls. Each doctors a fresh copy of the state and must be caught by its pinned assertion.
// ---------------------------------------------------------------------------------------------
function rotateTo(options, answer, target) {
  const cur = options.indexOf(answer);
  const shift = ((target - cur) % 4 + 4) % 4;
  if (shift === 0) return options.slice();
  return options.map((_, i) => options[((i - shift) % 4 + 4) % 4]);
}

export const RED_CONTROLS = {
  "practice-count-drifted": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    st.practice.pop();
  },
  "kc-count-drifted": (st) => {
    mustFind(st.kc.length > 1, "two knowledge-check items");
    st.kc.pop();
  },
  "lesson-undrilled": (st) => {
    const lessonSection = new Map();
    const secLessons = new Map();
    for (const m of st.modules) {
      secLessons.set(m.id, m.lessons.map((l) => l.id));
      for (const l of m.lessons) lessonSection.set(l.id, m.id);
    }
    const counts = new Map();
    for (const q of st.practice) counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
    const victim = [...counts.entries()].find(([l, n]) => n === 1 && (secLessons.get(lessonSection.get(l)) || []).length > 1);
    mustFind(victim, "a lesson drilled by exactly one practice question in a section of two or more lessons");
    const [lesson] = victim;
    const item = st.practice.find((q) => q.topic === lesson);
    const other = secLessons.get(lessonSection.get(lesson)).find((l) => l !== lesson);
    mustFind(item && other, "that drill's item and a sibling lesson");
    item.topic = other;
  },
  "answer-not-an-option": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    st.practice[0].answer = "Not one of the four offered options";
  },
  "options-not-distinct": (st) => {
    const item = st.practice.find((q) => Array.isArray(q.options) && q.options.length === 4);
    mustFind(item, "a practice item with four options");
    item.options = [item.options[0], item.options[0], item.options[2], item.options[3]];
  },
  "field-order-wrong": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    const q = st.practice[0];
    st.practice[0] = {
      question: q.question,
      id: q.id,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
      topic: q.topic,
    };
  },
  "explanation-not-a-sentence": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    st.practice[0].explanation = "Yes";
  },
  "kc-lesson-repeated": (st) => {
    const counts = new Map();
    for (const q of st.kc) counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
    const a = st.kc.find((q) => q.topic === [...counts.entries()].find(([, n]) => n === 1)?.[0]);
    const b = st.kc.find((q) => q !== a && q.topic !== a.topic);
    mustFind(a && b && counts.size === st.kc.length, "two knowledge-check items on distinct lessons");
    b.topic = a.topic;
  },
  "kc-section-missing": (st) => {
    const lessonSection = new Map();
    const secLessons = new Map();
    for (const m of st.modules) {
      secLessons.set(m.id, m.lessons.map((l) => l.id));
      for (const l of m.lessons) lessonSection.set(l.id, m.id);
    }
    const per = new Map();
    for (const q of st.kc) per.set(lessonSection.get(q.topic), (per.get(lessonSection.get(q.topic)) || 0) + 1);
    const lone = [...per.entries()].find(([, n]) => n === 1);
    mustFind(lone, "a section carrying exactly one knowledge-check item");
    const [sec] = lone;
    const item = st.kc.find((q) => lessonSection.get(q.topic) === sec);
    const target = secLessons.get([...per.keys()].find((s) => s !== sec && per.get(s) >= 2)) || null;
    mustFind(item && target, "that item and a lesson in a section with two or more items");
    item.topic = target[0];
  },
  "practice-answer-position-skewed": (st) => {
    const move = st.practice.filter((q) => q.options.indexOf(q.answer) !== 0).slice(0, 45);
    mustFind(move.length === 45, "45 practice items whose answer is not at position A");
    for (const q of move) q.options = rotateTo(q.options, q.answer, 0);
  },
  "kc-answer-position-skewed": (st) => {
    mustFind(st.kc.length > 0, "a knowledge-check item");
    for (const q of st.kc) q.options = rotateTo(q.options, q.answer, 1);
  },
  "paper-missing-section": (st) => {
    const lessonSection = new Map();
    const secLessons = new Map();
    for (const m of st.modules) {
      secLessons.set(m.id, m.lessons.map((l) => l.id));
      for (const l of m.lessons) lessonSection.set(l.id, m.id);
    }
    const PER_PAPER = questionsPerPaper(practiceBankSize(SUBJECT));
    const papers = splitPracticePapers(st.practice, PER_PAPER);
    mustFind(papers.length === PRACTICE_PAPER_COUNT, `${PRACTICE_PAPER_COUNT} papers`);
    const last = papers[papers.length - 1];
    const inPaper = new Map();
    for (const q of last.questions) inPaper.set(lessonSection.get(q.topic), (inPaper.get(lessonSection.get(q.topic)) || 0) + 1);
    const lone = [...inPaper.entries()].find(([, n]) => n === 1);
    mustFind(lone, "a section carried once in the last paper");
    const [sec] = lone;
    const item = last.questions.find((q) => lessonSection.get(q.topic) === sec);
    const donorSec = [...inPaper.entries()].find(([s, n]) => s !== sec && n >= 2)?.[0];
    mustFind(item && donorSec, "that item and a section the last paper already carries");
    item.topic = secLessons.get(donorSec)[0];
  },
  "mirror-drifted": (st) => {
    const [a, b] = st.mirror["practice.json"];
    mustFind(b.length > 0, "the public practice mirror");
    st.mirror["practice.json"] = [a, Buffer.concat([b, Buffer.from("\n")])];
  },
  "duplicate-prompt": (st) => {
    mustFind(st.practice.length > 1, "two practice items");
    st.practice[1].question = st.practice[0].question;
  },
  "prompt-shared-with-kc": (st) => {
    mustFind(st.practice.length > 0 && st.kc.length > 0, "a practice item and a knowledge-check item");
    const taken = new Set([...st.practice.map((q) => fold(q.question))]);
    const victim = st.kc.find((q) => !taken.has(fold(q.question)));
    mustFind(victim, "a knowledge-check prompt not already in the practice bank");
    st.practice[0].question = victim.question;
  },
  "digit-added": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    st.practice[0].explanation += " The figure was 20 in 2027.";
  },
  "percent-word-added": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    st.practice[0].explanation += " It rose by five per cent.";
  },
  "currency-symbol-added": (st) => {
    mustFind(st.practice.length > 0, "a practice item");
    st.practice[0].explanation += " It was priced at J$.";
  },
  "retirement-reason-blanked": (st) => {
    const id = Object.keys(st.retirements.kc)[0];
    mustFind(id, "a knowledge-check retirement");
    st.retirements.kc[id] = " ";
  },
  "retired-still-shipped": (st) => {
    const id = Object.keys(st.retirements.kc)[0];
    mustFind(id && st.kc.length > 0, "a retirement and a shipped knowledge-check item");
    st.kc[0].id = id;
  },
  "authored-kc-wrong-lesson": (st) => {
    const id = Object.keys(st.authored.kc).find((x) => st.kc.some((q) => q.id === x));
    mustFind(id, "an authored knowledge-check item in the bank");
    const used = new Set(st.kc.map((q) => q.topic));
    const allLessons = st.modules.flatMap((m) => m.lessons.map((l) => l.id));
    const spare = allLessons.find((l) => !used.has(l));
    mustFind(spare, "a lesson no knowledge-check item uses");
    st.kc.find((q) => q.id === id).topic = spare;
  },
  "authored-practice-id-gap": (st) => {
    const id = `p${PREVIOUS_PRACTICE_MAX + 1}`;
    mustFind(st.practice.some((q) => q.id === id), "the first authored practice id");
    st.practice.find((q) => q.id === id).id = `p${PREVIOUS_PRACTICE_MAX + 2}`;
  },
};

// What each control must be caught BY. An entry may be a function of the state when the message
// it pins contains a value that lives in the data - a literal there would expire with the bank.
export const RED_EXPECT = {
  "practice-count-drifted": () => ["practice holds exactly the promised"],
  "kc-count-drifted": () => ["the knowledge check holds exactly"],
  "lesson-undrilled": () => ["every lesson in the subject is drilled by at least one practice question"],
  "answer-not-an-option": () => ["has its answer among its own options"],
  "options-not-distinct": () => ["offers four distinct non-empty options"],
  "field-order-wrong": () => ["carries the six fields in order"],
  "explanation-not-a-sentence": () => ["explanation is a real sentence"],
  "kc-lesson-repeated": () => [`the knowledge check sits on ${knowledgeCheckSize()} distinct lessons`],
  "kc-section-missing": () => ["every section carries a knowledge-check question"],
  "practice-answer-position-skewed": () => ["practice answer positions are balanced"],
  "kc-answer-position-skewed": () => ["knowledge-check answer positions are balanced"],
  "paper-missing-section": () => [`practice paper ${PRACTICE_PAPER_COUNT} spans all`],
  "mirror-drifted": () => [`public/content/${SUBJECT}/practice.json is byte-identical to content/${SUBJECT}/practice.json`],
  "duplicate-prompt": () => ["no two practice questions carry the same prompt"],
  "prompt-shared-with-kc": () => ["no prompt is shared between the practice bank and the knowledge check"],
  "digit-added": () => ["contains a digit"],
  "percent-word-added": () => ["no item claims a percentage in words"],
  "currency-symbol-added": () => ["no item carries a currency symbol"],
  "retirement-reason-blanked": () => ["every knowledge-check retirement carries a written reason"],
  "retired-still-shipped": () => ["no retired knowledge-check id is still in the bank"],
  "authored-kc-wrong-lesson": () => ["every authored knowledge-check item is in the bank on its declared lesson"],
  "authored-practice-id-gap": () => [`the newly authored practice ids are p${PREVIOUS_PRACTICE_MAX + 1} upward`],
};

function runControl(name) {
  const st = loadState();
  RED_CONTROLS[name](st);
  const { failures } = runChecks(st);
  if (!failures.length) return { ok: false, real: [], why: "WAS NOT CAUGHT — the check is blind to it" };
  const spec = RED_EXPECT[name] || [];
  const expect = typeof spec === "function" ? spec(st) : spec;
  const missing = expect.filter((e) => !failures.some((f) => f.includes(e)));
  if (missing.length) return { ok: false, real: failures, why: `CAUGHT BY THE WRONG ASSERTION — no failure containing "${missing[0]}"` };
  return { ok: true, real: failures.filter((f) => expect.some((e) => f.includes(e))) };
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
const { pass, failures, lessonIds, sections, kcPerSection, pPositions, kPositions, lessonCounts } = runChecks(st);
for (const f of failures) console.log("FAIL: " + f);

const per = sections.map((s) => {
  const inSec = lessonCounts.filter(([l]) => st.modules.find((m) => m.id === s).lessons.some((x) => x.id === l));
  const drilled = inSec.filter(([, n]) => n > 0).length;
  return `${s.replace("pob-sec-", "S")} ${inSec.length} lessons / ${inSec.reduce((n, [, c]) => n + c, 0)} practice / ${kcPerSection[s]} kc (${drilled} drilled)`;
});
console.log("sections: " + per.join(" · "));

console.log(
  `\ncheck-pob-bank-balance: ${pass} checks passed, ${failures.length} failed · ` +
    `practice ${st.practice.length} (${questionsPerPaper(practiceBankSize(SUBJECT))} per paper) · ` +
    `knowledge check ${st.kc.length} on ${new Set(st.kc.map((q) => q.topic)).size} lessons · ` +
    `${lessonIds.filter((l) => st.practice.some((q) => q.topic === l)).length} lessons drilled · ` +
    `positions practice ${POS.map((p) => pPositions[p]).join("/")} · kc ${POS.map((p) => kPositions[p]).join("/")}`,
);

if (argv.includes("--no-red-control")) process.exit(failures.length ? 1 : 0);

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
process.exit(failures.length || bad ? 1 : 0);
