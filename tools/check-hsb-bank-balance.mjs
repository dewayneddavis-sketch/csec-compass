// check-hsb-bank-balance — the Human and Social Biology practice bank and knowledge check must
// tell the truth about the 57 lessons that actually ship.
//
// The coverage build took HSB to 57 lessons across the owner's five sections and FROZE both banks
// while it ran. When Section E closed, the practice bank held 100 items on 23 lessons (one lesson
// carried 11) and 34 lessons had no practice question at all; its answer positions sat A 89 / B 6 /
// C 5 / D 0, so a student who always picked the first option scored 89%. The knowledge check sat on
// 25 items over 22 lessons (three lessons carried two each) with positions C 9 / B 8 / A 8 / D 0.
//
// Nothing failed before this harness existed, because no harness had ever looked at HSB's banks.
// This harness is that look, for content/human-social-biology and its byte-identical
// public/content mirror:
//   1. the practice bank holds exactly the size the site PROMISES - practiceBankSize(SUBJECT)
//      from src/data/bankSizes.js, never a number retyped here - and the knowledge check holds
//      knowledgeCheckSize(). The per-paper size is DERIVED through questionsPerPaper(). The
//      promised bank must also clear the owner's rule: no fewer than 1.6 practice questions a
//      lesson (57 lessons at the standard 100 = 1.75, above Physics's 1.64 floor, so HSB takes no
//      bank-size override).
//   2. every practice topic is a real lesson id and EVERY one of the 57 lessons is drilled by at
//      least one practice question; the knowledge check sits on exactly knowledgeCheckSize()
//      distinct real lessons, every section carries at least one, and its per-section spread is
//      the one DECLARED below - which must itself be the allocation DERIVED from the lesson
//      counts and the lessons the gap and heredity harnesses pin to a knowledge-check place.
//   3. item shape: exactly the six fields in order, the answer among four distinct non-empty
//      options, an explanation that is a real sentence, unique ids.
//   4. answer positions: all four positions used, none holding more than 40% of the items, in
//      the practice bank AND in the knowledge check.
//   5. the bank order splits into PRACTICE_PAPER_COUNT papers of questionsPerPaper(), between
//      them every question exactly once, and EACH paper spans all five sections. The bank's ORDER
//      *is* the split (src/data/practicePapers.js slices consecutive runs), so a spread that
//      looks right in the bank can still be missing a section in the last paper.
//   6. content/ and public/content/ are byte-identical for both files.
//   7. no prompt repeats inside a bank, none is shared between the two banks.
//   8. the ledger closes. RETIRED_PRACTICE, RETAGGED_PRACTICE, AUTHORED_PRACTICE and their
//      knowledge-check counterparts are the pass's written record, kept here so they cannot drift
//      from the bank: every retirement carries a written reason, no retired id is still shipped,
//      every retag sits on its declared lesson, every authored id is shipped on its declared
//      lesson, the authored practice ids are p116 upward exactly, and kept + retired = the
//      promised count = kept + authored.
//
// Digits are allowed in HSB items (46 chromosomes, 28 days, 25%), so this harness copies none of
// PoB's no-digit assertions.
//
// What it cannot prove: that an authored question's answer is the right one, or that it is taught
// by the lesson it is tagged to. Only a reader can do that.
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

const SUBJECT = "human-social-biology";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHAPE = ["id", "question", "options", "answer", "explanation", "topic"];
const POS = ["A", "B", "C", "D"];

// The rule the owner's 2026-10-22 and 2026-12-19 calls applied, and the ceiling on any one answer
// position (the lead's rule, 2026-12-19).
const RULE_FLOOR_PER_LESSON = 1.6;
const MAX_POSITION_SHARE = 0.4;

// The highest ids on main when this pass branched. Ids are never renumbered or reused, so every id
// above these is newly authored by this pass.
const PREVIOUS_PRACTICE_MAX = 115;
const PREVIOUS_KC_MAX = 32;

// ---------------------------------------------------------------------------------------------
// THE KNOWLEDGE-CHECK SPREAD.
//
// The 25 places are NOT free to fall where largest-remainder by lesson count alone would put them
// (A 5 / B 9 / C 2 / D 4 / E 5). Twenty-two of the 25 lessons are already pinned to a
// knowledge-check item by the two harnesses this pass reconciles:
//   * check-human-social-biology-heredity.mjs: every pre-existing lesson except hsb-l3-2 keeps its
//     item (18 lessons), and each of hsb-l7-1..4 keeps exactly one (4 lessons);
//   * check-human-social-biology-gap.mjs: every one of its seven new lessons keeps an item (those
//     seven sit inside the eighteen above).
// That commits B 11 and C 5 before a single free place is given out, so A 5 / B 9 / C 2 would
// require retiring items on eleven Section B lessons and three of the four heredity lessons -
// weakening a pin to make the data fit. So the derivation below keeps every pinned lesson and
// gives the three FREE places, one at a time, to the section with the most lessons per
// knowledge-check place: that minimises the heaviest section's load and is asserted to be the
// minimax choice (no other split of the three free places does better).
// ---------------------------------------------------------------------------------------------
const KC_PINNED_LESSONS = [
  "hsb-l2-1", // Section A: the cell
  "hsb-l1-1", "hsb-l1-2", "hsb-l1-3", "hsb-l1-4", "hsb-l1-5", "hsb-l1-6",
  "hsb-l3-1", "hsb-l3-3", "hsb-l3-4", "hsb-l6-2", "hsb-l6-3", // Section B
  "hsb-l2-2", "hsb-l7-1", "hsb-l7-2", "hsb-l7-3", "hsb-l7-4", // Section C
  "hsb-l4-1", "hsb-l4-2", "hsb-l6-1", // Section D
  "hsb-l5-1", "hsb-l5-2", // Section E
];
const KC_FREE_PLACES = ["hsb-s1-5", "hsb-s1-10", "hsb-s5-4"];

// The declared spread - must equal the derived one.
const KC_SECTION_SPREAD = {
  "hsb-sec-a": 3,
  "hsb-sec-b": 11,
  "hsb-sec-c": 5,
  "hsb-sec-d": 3,
  "hsb-sec-e": 3,
};

// ---------------------------------------------------------------------------------------------
// THIS PASS'S WRITTEN RECORD. Every retirement carries its reason; every retag and every authored
// item carries the lesson it lands on. Kept in step with content/human-social-biology/*.json.
// ---------------------------------------------------------------------------------------------
const RETAGGED_PRACTICE = {
  p53: "hsb-s2-2",
  p69: "hsb-s2-4",
  p70: "hsb-s2-4",
  p75: "hsb-s2-5",
  p77: "hsb-l3-4",
  p105: "hsb-s5-4",
  p10: "hsb-s5-6",
};

const RETIRED_PRACTICE = {
  p15: "Surplus on hsb-l1-1 (five items): the lesson keeps p1 (functions of the skeleton) and p2 (the antagonistic pair), so this ligament item is retired to free a place for a lesson with no practice question.",
  p16: "Surplus on hsb-l1-1: the lesson keeps p1 and p2; a tendon item adds nothing the ligament ground does not already cover, so the place goes to a lesson with no practice question.",
  p17: "Surplus on hsb-l1-1: the lesson keeps p1 and p2; cardiac muscle is named in the body but not asked again, so the place goes to a lesson with no practice question.",
  p20: "Surplus on hsb-l1-2 (eleven items, the heaviest lesson in the bank): the lesson keeps p3 (the deoxygenated pathway), p4 (the alveoli) and p27 (haemoglobin), so this bone-marrow item is retired.",
  p21: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; veins having valves is not asked again, so the place goes to a lesson with no practice question.",
  p23: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27, and the heart's one-way valves are already the subject of p3's pathway, so this item is retired.",
  p24: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; plasma carrying carbon dioxide is not asked again, so the place goes to a lesson with no practice question.",
  p25: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; the pulse is not asked again, so the place goes to a lesson with no practice question.",
  p28: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; capillaries having walls one cell thick is not asked again, so the place goes to a lesson with no practice question.",
  p29: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; the names of breathing in and out are not asked again, so the place goes to a lesson with no practice question.",
  p30: "Surplus on hsb-l1-2: the lesson keeps p3, p4 and p27; the diaphragm is named in the body but not asked again, so the place goes to a lesson with no practice question.",
  p38: "Surplus on hsb-l1-3 (six items): the lesson keeps p36 (the kidney removes urea) and p37 (the liver makes urea), so this item on what is not excreted is retired.",
  p39: "Surplus on hsb-l1-3: the lesson keeps p36 and p37; the ureter is named in the body but not asked again, so the place goes to a lesson with no practice question.",
  p40: "Surplus on hsb-l1-3: the lesson keeps p36 and p37; the urethra is not asked again, so the place goes to a lesson with no practice question.",
  p41: "Surplus on hsb-l1-3: the lesson keeps p36 and p37; sweating and temperature control is not asked again, so the place goes to a lesson with no practice question.",
  p46: "Surplus on hsb-l1-4 (five items): the lesson keeps p47 (the retina) and p49 (the cochlea), so this item asking which organ is a sense organ is retired.",
  p48: "Surplus on hsb-l1-4: the lesson keeps p47 and p49; the lens focusing light on the retina is not asked again, so the place goes to a lesson with no practice question.",
  p50: "Surplus on hsb-l1-4: the lesson keeps p47 and p49; taste buds are not asked again, so the place goes to a lesson with no practice question.",
  p44: "Surplus on hsb-l1-5 (four items): the lesson keeps p42 (the pancreas makes insulin) and p43 (insulin stores glucose as glycogen), so this thyroxine item is retired.",
  p45: "Surplus on hsb-l1-5: the lesson keeps p42 and p43; the pituitary is already asked by the knowledge check (q26, the master gland), so the place goes to a lesson with no practice question.",
  p31: "Surplus on hsb-l1-6 (five items): the lesson keeps p33 (lactic acid) and p35 (the aerobic equation), so this item on exercise raising the breathing rate is retired.",
  p32: "Surplus on hsb-l1-6: the lesson keeps p33 and p35; gaseous exchange by diffusion is not asked again, so the place goes to a lesson with no practice question.",
  p34: "Surplus on hsb-l1-6: the lesson keeps p33 and p35, and p35's equation already states that aerobic respiration uses oxygen, so this item is retired.",
  p6: "Repeats the vitamin C question the knowledge check already asks on this lesson (q5, scurvy); hsb-l3-1 keeps p72 and p73 for its own nutrient ground, so this practice item is retired.",
  p71: "Surplus on hsb-l3-1 (five items): the lesson keeps p72 (carbohydrates as the main energy source) and p73 (proteins for growth and repair), so this item on a balanced diet is retired.",
  p80: "Surplus on hsb-l3-2 (seven items): the lesson keeps p5 (villi), p81 (salivary amylase) and p83 (bile), so this item defining digestion is retired.",
  p82: "Surplus on hsb-l3-2: the lesson keeps p5, p81 and p83; pepsin digesting protein is not asked again, so the place goes to a lesson with no practice question.",
  p85: "Surplus on hsb-l3-2: the lesson keeps p5, p81 and p83; glucose absorbed into the blood is not asked again, so the place goes to a lesson with no practice question.",
  p86: "Surplus on hsb-l3-2: the lesson keeps p5, p81 and p83; water absorbed in the large intestine is not asked again, so the place goes to a lesson with no practice question.",
  p78: "Surplus on hsb-l3-4 (six items before the pass): the lesson keeps p74 (vitamin A), p76 (iodine) and p77 (iron, retagged in), so this kwashiorkor item is retired.",
  p79: "Surplus on hsb-l3-4: the lesson keeps p74, p76 and p77; marasmus is named in the body but not asked again, so the place goes to a lesson with no practice question.",
  p57: "Surplus on hsb-l4-1 (nine items): the lesson keeps p7 (non-communicable), p56 (communicable) and p60 (malaria), so this tuberculosis item is retired; hsb-s4-1 now asks tuberculosis in its own right.",
  p58: "Surplus on hsb-l4-1: the lesson keeps p7, p56 and p60; cholera spread by contaminated water is not asked again, so the place goes to a lesson with no practice question.",
  p59: "Surplus on hsb-l4-1: the lesson keeps p7, p56 and p60; dengue carried by the Aedes mosquito is not asked again, so the place goes to a lesson with no practice question.",
  p100: "Surplus on hsb-l4-1: the lesson keeps p7, p56 and p60, and the vector question is already the knowledge check's item on this lesson (q23), so this practice item is retired.",
  p65: "Surplus on hsb-l4-2 (six items): the lesson keeps p8 (active immunity), p64 (HIV attacks lymphocytes) and p99 (herd immunity), so this item on how HIV is transmitted is retired.",
  p66: "Surplus on hsb-l4-2: the lesson keeps p8, p64 and p99; what AIDS means is not asked again, so the place goes to a lesson with no practice question.",
  p97: "Surplus on hsb-l4-2: the lesson keeps p8, p64 and p99; vaccination programmes as a public health measure is not asked again, so the place goes to a lesson with no practice question.",
  p54: "Surplus on hsb-l6-1 (five items): the lesson keeps p11 (a stimulant drug), p52 (alcohol and the liver) and p55 (addiction), so this aspirin item is retired.",
  p61: "Repeats the barrier-method ground of p12 (which is kept for hsb-l6-2 because it also asks about STI protection), so this second condom item is retired.",
  p92: "Surplus on hsb-l6-3 (five items): the lesson keeps p90 (fertilisation) and p91 (the placenta), so this item on puberty in girls is retired.",
  p93: "Surplus on hsb-l6-3: the lesson keeps p90 and p91; the hormones that control the menstrual cycle are not asked again, so the place goes to a lesson with no practice question.",
  p94: "Surplus on hsb-l6-3: the lesson keeps p90 and p91; the 28-day cycle is not asked again, so the place goes to a lesson with no practice question.",
};

const AUTHORED_PRACTICE = {
  p116: { lesson: "hsb-s1-1", what: "four of the seven characteristics of living organisms" },
  p117: { lesson: "hsb-s1-1", what: "photosynthesis is not one of the seven characteristics" },
  p118: { lesson: "hsb-s1-2", what: "a virus is not a cell and reproduces only inside a living cell" },
  p119: { lesson: "hsb-s1-2", what: "an unspecialised cell can divide and its new cells can become specialised" },
  p120: { lesson: "hsb-s1-3", what: "root hair cells take in mineral ions by active transport" },
  p121: { lesson: "hsb-s1-3", what: "passive transport needs no energy and goes down the gradient" },
  p122: { lesson: "hsb-s1-4", what: "a potato cylinder in concentrated sugar solution loses water" },
  p123: { lesson: "hsb-s1-5", what: "the word equation for photosynthesis" },
  p124: { lesson: "hsb-s1-5", what: "light, carbon dioxide and temperature limit photosynthesis" },
  p125: { lesson: "hsb-s1-6", what: "destarching the plant before the starch test" },
  p126: { lesson: "hsb-s1-7", what: "quinine comes from the bark of the cinchona tree" },
  p127: { lesson: "hsb-s1-8", what: "the arrow points from the food to the feeder" },
  p128: { lesson: "hsb-s1-8", what: "about 10 per cent of energy passes to the next level" },
  p129: { lesson: "hsb-s1-9", what: "counting three chains in the mangrove web" },
  p130: { lesson: "hsb-s1-9", what: "every arrow in a food web points from food to feeder" },
  p131: { lesson: "hsb-s1-10", what: "carbon dioxide and methane are the main greenhouse gases" },
  p132: { lesson: "hsb-s1-10", what: "photosynthesis removes carbon dioxide from the air" },
  p133: { lesson: "hsb-s2-1", what: "the per 100 g column allows a fair comparison" },
  p134: { lesson: "hsb-s2-2", what: "carbon monoxide binds to haemoglobin" },
  p135: { lesson: "hsb-s2-3", what: "O negative is the universal donor" },
  p136: { lesson: "hsb-s2-6", what: "the axon carries the impulse away from the cell body" },
  p137: { lesson: "hsb-s2-7", what: "the order of a reflex arc" },
  p138: { lesson: "hsb-s2-8", what: "asexual reproduction gives clones" },
  p139: { lesson: "hsb-s4-1", what: "tuberculosis is bacterial and treated with antibiotics" },
  p140: { lesson: "hsb-s4-1", what: "asthma is not infectious" },
  p141: { lesson: "hsb-s4-2", what: "gonorrhoea is caused by a bacterium" },
  p142: { lesson: "hsb-s4-3", what: "syphilis and HIV cross the placenta" },
  p143: { lesson: "hsb-s4-4", what: "a pandemic spreads across many countries" },
  p144: { lesson: "hsb-s4-5", what: "fish that eat larvae are biological control" },
  p145: { lesson: "hsb-s4-6", what: "the full antibiotic course prevents resistance" },
  p146: { lesson: "hsb-s5-1", what: "a scrubber removes sulphur dioxide" },
  p147: { lesson: "hsb-s5-2", what: "boiling is the most reliable domestic method" },
  p148: { lesson: "hsb-s5-3", what: "coliforms are indicator bacteria for sewage" },
  p149: { lesson: "hsb-s5-4", what: "alum is added in coagulation" },
  p150: { lesson: "hsb-s5-5", what: "cooked food and meat must not go on a compost heap" },
  p151: { lesson: "hsb-s5-6", what: "the liquid from a landfill is leachate" },
  p152: { lesson: "hsb-s5-7", what: "rats in refuse spread leptospirosis" },
  p153: { lesson: "hsb-s5-7", what: "choked gullies flood the street" },
  p154: { lesson: "hsb-s5-8", what: "reducing is the first way to control waste volume" },
  p155: { lesson: "hsb-s5-8", what: "incineration comes last because of ash and fumes" },
  p156: { lesson: "hsb-s5-9", what: "deforestation brings soil erosion and landslides" },
  p157: { lesson: "hsb-s5-10", what: "a line graph shows a trend over time" },
  p158: { lesson: "hsb-s5-10", what: "a scatter graph shows whether two measurements are related" },
};

const RETAGGED_KC = { q11: "hsb-s5-4" };

const RETIRED_KC = {
  q7: "A second item on hsb-l4-1 (an example of a communicable disease), repeating p56 in the practice bank; the lesson's single place is kept by q23 (what a vector is), which no practice item asks.",
  q15: "A second item on hsb-l6-2 (which STI attacks the immune system); that ground is now taught by hsb-s4-2, which carries no knowledge-check place in the derived spread, so the lesson's place is kept by q14 (tubal ligation), its own family-planning material.",
};

const AUTHORED_KC = {
  q33: { lesson: "hsb-s1-5", what: "photosynthesis takes place in the chloroplast" },
  q34: { lesson: "hsb-s1-10", what: "melting ice and rising sea levels follow global warming" },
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
    retirements: { practice: { ...RETIRED_PRACTICE }, kc: { ...RETIRED_KC } },
    retags: { practice: { ...RETAGGED_PRACTICE }, kc: { ...RETAGGED_KC } },
    authored: { practice: { ...AUTHORED_PRACTICE }, kc: { ...AUTHORED_KC } },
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

// The derived knowledge-check spread: every pinned lesson keeps its place, then each free place
// goes to the section with the most lessons per place (ties to the earlier section). `free` is
// the number of places not yet given out.
function deriveKcSpread(lessonsBySection, pinnedPerSection, total) {
  const out = pinnedPerSection.map((n) => n);
  let free = total - out.reduce((a, b) => a + b, 0);
  if (free < 0) return { spread: out, free };
  while (free > 0) {
    let best = -1;
    let bestRatio = -1;
    for (let i = 0; i < out.length; i += 1) {
      const ratio = lessonsBySection[i] / out[i];
      if (ratio > bestRatio) { bestRatio = ratio; best = i; }
    }
    out[best] += 1;
    free -= 1;
  }
  return { spread: out, free };
}

// The heaviest load (lessons per knowledge-check place) any split of the free places can achieve.
function worstLoad(lessonsBySection, pinnedPerSection, total) {
  let best = Infinity;
  const n = lessonsBySection.length;
  const walk = (i, left, acc) => {
    if (i === n - 1) {
      const spread = [...acc, pinnedPerSection[i] + left];
      const worst = Math.max(...lessonsBySection.map((l, k) => l / spread[k]));
      if (worst < best) best = worst;
      return;
    }
    for (let give = 0; give <= left; give += 1) walk(i + 1, left - give, [...acc, pinnedPerSection[i] + give]);
  };
  const pinnedTotal = pinnedPerSection.reduce((a, b) => a + b, 0);
  walk(0, total - pinnedTotal, []);
  return best;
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
  check(
    PRACTICE_SIZE === PER_PAPER * PRACTICE_PAPER_COUNT,
    `the promised ${PRACTICE_SIZE} questions split into ${PRACTICE_PAPER_COUNT} papers of ${PER_PAPER} with none left over`,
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
  const kcDistinct = new Set(K.map((q) => q.topic));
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
  const weights = sections.map((s) => lessonsBySection.get(s));
  const pinnedCounts = sections.map((s) => KC_PINNED_LESSONS.filter((l) => lessonSection.get(l) === s).length);
  const derived = deriveKcSpread(weights, pinnedCounts, KC_SIZE);
  const declaredKeysOk =
    Object.keys(KC_SECTION_SPREAD).length === sections.length && sections.every((s) => Number.isInteger(KC_SECTION_SPREAD[s]));
  check(
    declaredKeysOk && sections.every((s) => kcPerSection[s] === KC_SECTION_SPREAD[s]),
    `the knowledge check sits on the declared section spread (${sections.map((s) => `${s.replace("hsb-sec-", "S")} ${KC_SECTION_SPREAD[s]}`).join(", ")}) — found ${sections.map((s) => `${s.replace("hsb-sec-", "S")} ${kcPerSection[s]}`).join(", ")}`,
  );
  check(
    declaredKeysOk && derived.free === 0 && sections.every((s, i) => KC_SECTION_SPREAD[s] === derived.spread[i]),
    `the declared knowledge-check spread is the derived allocation of ${KC_SIZE} places by lesson count over the pinned lessons (derived ${derived.spread.join("/")})`,
  );
  const worst = worstLoad(weights, pinnedCounts, KC_SIZE);
  const mine = Math.max(...weights.map((w, i) => w / derived.spread[i]));
  check(
    Math.abs(mine - worst) < 1e-9,
    `the derived spread is the minimax allocation of the ${KC_SIZE - pinnedCounts.reduce((a, b) => a + b, 0)} free places (heaviest load ${mine.toFixed(2)} lessons per place, best possible ${worst.toFixed(2)})`,
  );
  const expectedKcLessons = new Set([...KC_PINNED_LESSONS, ...KC_FREE_PLACES]);
  const missingPinned = [...expectedKcLessons].filter((l) => !kcDistinct.has(l));
  const extraKc = [...kcDistinct].filter((l) => !expectedKcLessons.has(l));
  check(
    missingPinned.length === 0 && extraKc.length === 0,
    `the knowledge check sits on exactly the pinned lessons plus the free places (missing: ${missingPinned.join(", ") || "none"}; extra: ${extraKc.join(", ") || "none"})`,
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

  // 8. the ledger closes --------------------------------------------------------------------
  const ledger = (bankName, items, retirements, retags, authored, previousMax) => {
    const blankReasons = Object.entries(retirements).filter(([, reason]) => typeof reason !== "string" || reason.trim().length < 30);
    check(blankReasons.length === 0, `every ${bankName} retirement carries a written reason (${blankReasons.map(([id]) => id).join(", ") || "none"})`);
    const shippedIds = new Set(items.map((q) => q.id));
    const stillShipped = Object.keys(retirements).filter((id) => shippedIds.has(id));
    check(stillShipped.length === 0, `no retired ${bankName} id is still in the bank (${stillShipped.join(", ") || "none"})`);
    const retagIds = Object.keys(retags);
    const retagGone = retagIds.filter((id) => !shippedIds.has(id));
    const retagWrong = retagIds.filter((id) => {
      const q = items.find((x) => x.id === id);
      return q && q.topic !== retags[id];
    });
    check(
      retagGone.length === 0 && retagWrong.length === 0,
      `every retagged ${bankName} item is in the bank on its declared lesson (missing: ${retagGone.join(", ") || "none"}; wrong lesson: ${retagWrong.join(", ") || "none"})`,
    );
    const authoredIds = Object.keys(authored);
    const missingAuthored = authoredIds.filter((id) => !shippedIds.has(id));
    const wrongLesson = authoredIds.filter((id) => {
      const q = items.find((x) => x.id === id);
      return q && q.topic !== authored[id].lesson;
    });
    check(
      missingAuthored.length === 0 && wrongLesson.length === 0,
      `every authored ${bankName} item is in the bank on its declared lesson (missing: ${missingAuthored.join(", ") || "none"}; wrong lesson: ${wrongLesson.join(", ") || "none"})`,
    );
    const authoredShipped = items.filter((q) => idNumber(q.id) > previousMax).map((q) => q.id);
    const expected = Array.from({ length: authoredIds.length }, (_, i) => `${bankName === "practice" ? "p" : "q"}${previousMax + 1 + i}`);
    check(
      authoredShipped.length === authoredIds.length && authoredShipped.every((id) => expected.includes(id)),
      `the newly authored ${bankName} ids are above ${bankName === "practice" ? "p" : "q"}${previousMax} and exactly ${authoredIds.length} of them (found ${authoredShipped.join(", ") || "none"})`,
    );
    const kept = items.filter((q) => !authoredIds.includes(q.id)).length;
    const promised = bankName === "practice" ? PRACTICE_SIZE : KC_SIZE;
    check(
      kept + Object.keys(retirements).length === promised && kept + authoredIds.length === promised,
      `the ${bankName} ledger closes: kept ${kept} + retired ${Object.keys(retirements).length} = the promised ${promised} = kept ${kept} + authored ${authoredIds.length}`,
    );
  };
  ledger("practice", P, st.retirements.practice, st.retags.practice, st.authored.practice, PREVIOUS_PRACTICE_MAX);
  ledger("knowledge-check", K, st.retirements.kc, st.retags.kc, st.authored.kc, PREVIOUS_KC_MAX);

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
const sectionMaps = (st) => {
  const lessonSection = new Map();
  const secLessons = new Map();
  for (const m of st.modules) {
    secLessons.set(m.id, m.lessons.map((l) => l.id));
    for (const l of m.lessons) lessonSection.set(l.id, m.id);
  }
  return { lessonSection, secLessons };
};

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
    const { lessonSection, secLessons } = sectionMaps(st);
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
    const { lessonSection, secLessons } = sectionMaps(st);
    const per = new Map();
    for (const q of st.kc) per.set(lessonSection.get(q.topic), (per.get(lessonSection.get(q.topic)) || 0) + 1);
    const fewest = [...per.entries()].sort((a, b) => a[1] - b[1])[0];
    const most = [...per.entries()].sort((a, b) => b[1] - a[1])[0];
    mustFind(fewest && most && fewest[0] !== most[0], "a thinnest section and a heaviest one");
    const [sec] = fewest;
    const target = secLessons.get(most[0])[0];
    mustFind(target, "a lesson in the heaviest section");
    for (const q of st.kc.filter((x) => lessonSection.get(x.topic) === sec)) q.topic = target;
  },
  "practice-answer-position-skewed": (st) => {
    const atA = st.practice.filter((q) => q.options.indexOf(q.answer) === 0).length;
    const need = Math.floor(MAX_POSITION_SHARE * st.practice.length) + 1 - atA;
    const move = st.practice.filter((q) => q.options.indexOf(q.answer) !== 0).slice(0, need);
    mustFind(need > 0 && move.length === need, `${need} practice items whose answer is not at position A`);
    for (const q of move) q.options = rotateTo(q.options, q.answer, 0);
  },
  "kc-answer-position-skewed": (st) => {
    const atA = st.kc.filter((q) => q.options.indexOf(q.answer) === 0).length;
    const need = Math.floor(MAX_POSITION_SHARE * st.kc.length) + 1 - atA;
    const move = st.kc.filter((q) => q.options.indexOf(q.answer) !== 0).slice(0, need);
    mustFind(need > 0 && move.length === need, `${need} knowledge-check items whose answer is not at position A`);
    for (const q of move) q.options = rotateTo(q.options, q.answer, 0);
  },
  "paper-missing-section": (st) => {
    const { lessonSection, secLessons } = sectionMaps(st);
    const PER_PAPER = questionsPerPaper(practiceBankSize(SUBJECT));
    const papers = splitPracticePapers(st.practice, PER_PAPER);
    mustFind(papers.length === PRACTICE_PAPER_COUNT, `${PRACTICE_PAPER_COUNT} papers`);
    const paper = papers[0];
    const per = new Map();
    for (const q of paper.questions) per.set(lessonSection.get(q.topic), (per.get(lessonSection.get(q.topic)) || 0) + 1);
    const fewest = [...per.entries()].sort((a, b) => a[1] - b[1])[0];
    const most = [...per.entries()].sort((a, b) => b[1] - a[1])[0];
    mustFind(fewest && most && fewest[0] !== most[0], "a section the first paper carries and a heavier one");
    const [sec] = fewest;
    const [donor] = most;
    for (const q of paper.questions.filter((x) => lessonSection.get(x.topic) === sec)) q.topic = secLessons.get(donor)[0];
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
  "kc-slot-moved-off-its-lesson": (st) => {
    const { lessonSection } = sectionMaps(st);
    const counts = new Map();
    for (const q of st.kc) counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
    const item = st.kc.find((q) => KC_FREE_PLACES.includes(q.topic));
    mustFind(item, "a knowledge-check item on a free-place lesson");
    const taken = new Set(st.kc.map((q) => q.topic));
    const target = st.modules.flatMap((m) => m.lessons.map((l) => l.id))
      .find((l) => taken.has(l) && lessonSection.get(l) !== lessonSection.get(item.topic));
    mustFind(target, "a lesson in another section that already carries a knowledge-check item");
    item.topic = target;
  },
  "retirement-reason-blanked": (st) => {
    const id = Object.keys(st.retirements.practice)[0];
    mustFind(id, "a practice retirement");
    st.retirements.practice[id] = " ";
  },
  "retired-still-shipped": (st) => {
    const id = Object.keys(st.retirements.practice)[0];
    mustFind(id && st.practice.length > 0, "a retirement and a shipped practice item");
    st.practice[0].id = id;
  },
  "retag-wrong-lesson": (st) => {
    const id = Object.keys(st.retags.practice)[0];
    mustFind(id && st.practice.some((q) => q.id === id), "a retagged practice item in the bank");
    const q = st.practice.find((x) => x.id === id);
    const taken = new Set(st.practice.map((x) => x.topic));
    const other = st.modules.flatMap((m) => m.lessons.map((l) => l.id)).find((l) => l !== q.topic && taken.has(l));
    mustFind(other, "another lesson that already carries a practice question");
    q.topic = other;
  },
  "authored-kc-wrong-lesson": (st) => {
    const id = Object.keys(st.authored.kc).find((x) => st.kc.some((q) => q.id === x));
    mustFind(id, "an authored knowledge-check item in the bank");
    const used = new Set(st.kc.map((q) => q.topic));
    const spare = st.modules.flatMap((m) => m.lessons.map((l) => l.id)).find((l) => !used.has(l));
    mustFind(spare, "a lesson no knowledge-check item uses");
    st.kc.find((q) => q.id === id).topic = spare;
  },
  "authored-practice-id-gap": (st) => {
    const last = `p${PREVIOUS_PRACTICE_MAX + Object.keys(AUTHORED_PRACTICE).length}`;
    const item = st.practice.find((q) => q.id === last);
    mustFind(item, "the last authored practice id");
    item.id = `p${PREVIOUS_PRACTICE_MAX + Object.keys(AUTHORED_PRACTICE).length + 1}`;
  },
  "ledger-arithmetic-broken": (st) => {
    const spare = st.modules.flatMap((m) => m.lessons.map((l) => l.id))[0];
    st.authored.practice[`p${PREVIOUS_PRACTICE_MAX + 999}`] = { lesson: spare, what: "a doctored ledger row" };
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
  "paper-missing-section": () => ["practice paper 1 spans all"],
  "mirror-drifted": () => [`public/content/${SUBJECT}/practice.json is byte-identical to content/${SUBJECT}/practice.json`],
  "duplicate-prompt": () => ["no two practice questions carry the same prompt"],
  "prompt-shared-with-kc": () => ["no prompt is shared between the practice bank and the knowledge check"],
  "kc-slot-moved-off-its-lesson": () => ["the knowledge check sits on the declared section spread"],
  "retirement-reason-blanked": () => ["every practice retirement carries a written reason"],
  "retired-still-shipped": () => ["no retired practice id is still in the bank"],
  "retag-wrong-lesson": () => ["every retagged practice item is in the bank on its declared lesson"],
  "authored-kc-wrong-lesson": () => ["every authored knowledge-check item is in the bank on its declared lesson"],
  "authored-practice-id-gap": () => [`the newly authored practice ids are above p${PREVIOUS_PRACTICE_MAX}`],
  "ledger-arithmetic-broken": () => ["the practice ledger closes"],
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
  return `${s.replace("hsb-sec-", "S")} ${inSec.length} lessons / ${inSec.reduce((n, [, c]) => n + c, 0)} practice / ${kcPerSection[s]} kc (${drilled} drilled)`;
});
console.log("sections: " + per.join(" · "));

console.log(
  `\ncheck-hsb-bank-balance: ${pass} checks passed, ${failures.length} failed · ` +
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
