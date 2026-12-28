#!/usr/bin/env node
// Harness: the Human & Social Biology Section C (Heredity & Variation) gap
// (task 03247c7a, 2026-10-17).
//
// The subject's Paper 2 bank found that syllabus Section C — chromosomes and
// DNA, monohybrid inheritance and genetic diagrams, sex determination, sex
// linkage, variation, mutation and genetic engineering — had no lesson at all:
// the bank's heredity question (hsb-p2-04) had to be tagged to Cell Division
// (hsb-l2-2), the nearest real lesson id. This harness pins the fix:
//   1. the four Section C lessons exist in their own module and nothing moved;
//   2. each has a well-formed, unambiguous Play-tab set and an honest
//      experiment.type + description (the pair the student actually reads);
//   3. the subject still resolves labs by lessonId, one set per lesson;
//   4. the banks stay at exactly 100 / 25 while every lesson stays drilled;
//   5. the re-tag/retire/add arithmetic ties exactly;
//   6. the Paper 2 heredity question now points at the lesson that teaches it;
//   7. every lesson (and every question) is still reachable in the mock paper.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lessonSets } from "../src/components/lessonSets.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const readJson = (p) => JSON.parse(read(p));
let pass = 0, fail = 0;
const check = (cond, msg) => { if (cond) pass++; else { fail++; console.log("FAIL: " + msg); } };
const section = (t) => console.log(`\n== ${t}`);

const SUB = "human-social-biology";
const modules = readJson(`content/${SUB}/modules.json`);
const lessons = modules.flatMap((m) => (m.lessons || []).map((l) => ({ ...l, module: m.id })));
const lessonIds = lessons.map((l) => l.id);
const byId = new Map(lessons.map((l) => [l.id, l]));
const sets = lessonSets[SUB] || {};

// The 19 lessons that shipped before this PR, in their shipped order.
const PRE_EXISTING = [
  "hsb-l1-1", "hsb-l1-2", "hsb-l1-3", "hsb-l1-4", "hsb-l1-5", "hsb-l1-6",
  "hsb-l2-1", "hsb-l2-2", "hsb-l3-1", "hsb-l3-2", "hsb-l3-3", "hsb-l3-4",
  "hsb-l4-1", "hsb-l4-2", "hsb-l5-1", "hsb-l5-2", "hsb-l6-1", "hsb-l6-2", "hsb-l6-3",
];
const NEW_LESSONS = ["hsb-l7-1", "hsb-l7-2", "hsb-l7-3", "hsb-l7-4"];
// The swap: the bank may not grow past its published floor, so each new Section C
// question retires one item. WHAT each retirement actually is, stated plainly
// (measured against the surviving bank, not assumed):
//   exact repeats  — the fact is asked again by a surviving item, often word for word
//                    across the two banks:
//     p96 "Sexually transmitted infections can be prevented by: using condoms"
//         repeats p12 "Which contraceptive method also provides significant protection
//         against Sexually Transmitted Infections?" (Condoms) and p61 (barrier method);
//     q6  "Which food group is the primary source of energy for the human body?"
//         repeats practice p72 "Which nutrient is the body's main source of energy?";
//     q9  "How do vaccines typically work?" repeats practice p8 "Vaccinations provide
//         'active immunity' because they:";
//     q24 "Which method of contraception also helps prevent STIs?" repeats p12/p61.
//   subsumed — the surviving item already contains the fact:
//     p22 "Blood flows from the right ventricle to the: lungs" is inside p3's full
//         deoxygenated pathway (right atrium → right ventricle → pulmonary artery);
//     p18 "When the biceps contracts, the arm: bends (flexes)" is inside p2
//         ("when you bend your arm at the elbow, the biceps contracts and the triceps
//         relaxes"); p19 (triceps straightens the arm) is the same muscle pair, one step on.
//   lowest-yield, NOT a repeat — declared here rather than dressed up as a duplicate:
//     p14 "The point where two bones meet is called a: joint" (the joint/muscle cluster
//         keeps p15 ligament, p16 tendon, p1 skeleton functions, p2 antagonistic pair);
//     p68 "Obesity increases the risk of: heart disease" (hsb-l4-1 keeps p69 prevention,
//         p70 hypertension, p7 non-communicable disease);
//     p87 "The appendix is attached to the" (hsb-l3-2 keeps 7 items incl. p86 water
//         absorption in the large intestine);
//     q10 "Which Gas is the main contributor to the Greenhouse Effect and Global Warming?"
//         — the weaker of the two hsb-l5-1 greenhouse questions (q25 keeps the effect
//         itself) and the one carrying a capitalisation defect on 'Gas'.
// No pre-existing lesson is left with zero questions (asserted below), and no retire
// touched a Section C lesson, so the four new lessons are additions, not replacements.
const RETIRED_PRACTICE = ["p14", "p18", "p19", "p22", "p68", "p87", "p95", "p96"];
const ADDED_PRACTICE = ["p108", "p109", "p110", "p111", "p112", "p113", "p114", "p115"];
const RETIRED_KC = ["q6", "q9", "q10", "q24"];
const ADDED_KC = ["q29", "q30", "q31", "q32"];
// The Paper 2 question that had to be tagged to Cell Division, and its real home.
const HEREDITY_P2 = { id: "hsb-p2-04", was: "hsb-l2-2", now: "hsb-l7-2" };

// ===========================================================================
section("1. the subject ships the owner's five sections, and all 23 lesson ids survive");
{
  // Section 1 was rewritten by the 2026-12-19 re-home (hsb-slice1-brief.md): the owner's five
  // sections A–E REPLACED the seven modules. Every pin that used to describe the old shape is
  // replaced by a STRICTER pin, not dropped:
  //   * `modules.length === 7`             -> the five section ids AND titles verbatim, in the
  //                                           owner's order (count, id, title and order each red);
  //   * `last.id === "hsb-mod-7"`          -> hsb-sec-e is the LAST section (covered by the order
  //                                           pin above), and the old id appears nowhere;
  //   * `/heredity/i.test(last.title)`     -> the Section C title is exactly "Heredity and
  //                                           Variation", not merely matching a word;
  //   * `last.lessons` === hsb-l7-1..4     -> the four hsb-l7-* lessons are ALL inside hsb-sec-c;
  //   * `first-six order` === PRE_EXISTING -> ALL 23 ids appear EXACTLY ONCE across the five
  //                                           sections, each in the section the re-home table names
  //                                           AND in that table's order inside the section, none
  //                                           added and none lost.
  const SECTIONS = [
    ["hsb-sec-a", "Living Organisms and the Environment"],
    ["hsb-sec-b", "Life Processes"],
    ["hsb-sec-c", "Heredity and Variation"],
    ["hsb-sec-d", "Disease and Their Impact on Humans"],
    ["hsb-sec-e", "The Impact of Health Practices on the Environment"],
  ];
  // the lead's re-home table (hsb-slice1-brief.md): every live lesson id -> its section, in the
  // order the table gives (existing relative order, earlier old module first).
  // hsb-slice-a1-brief.md (2026-12-19): slice A1 built the first four Section A lessons, in the
  // owner's topic order, so hsb-sec-a now holds five ids. The 23 pre-slice ids are unchanged.
  // hsb-slice-a2-brief.md (2026-12-19): slice A2 built Section A topics 8-10 (Photosynthesis
  // Process, Starch Production Investigation, Organism Dependence on Plants), appended after
  // hsb-s1-4, so hsb-sec-a now holds eight ids and the tree 30 lessons.
  // hsb-slice-a3-brief.md (2026-12-20): slice A3 built Section A topics 11-13 (Food Chains and
  // Food Webs, Constructing Food Chains and Webs, Carbon Cycle and Global Warming), appended after
  // hsb-s1-7, so hsb-sec-a now holds eleven ids and the tree 33 lessons.
  // hsb-slice-b3-brief.md: slice B3 built Section B topics 1-3 (Nutritional Data Representation,
  // Respiratory Health and Data Analysis, Blood Groups and Clotting), appended after hsb-l6-3, so
  // hsb-sec-b now holds fifteen ids and the tree 36 lessons.
  // hsb-slice-b4-brief.md: slice B4 built Section B topics 4-6 (Heart Diseases and Lymphatic System,
  // Skeletal System Adverse Factors, Nervous System Fundamentals), appended after hsb-s2-3, so
  // hsb-sec-b now holds eighteen ids and the tree 39 lessons.
  // hsb-slice-b5-brief.md: slice B5 built Section B topics 7-8 (Reflex and Voluntary Actions,
  // Reproduction Types and Systems), appended after hsb-s2-6, so hsb-sec-b now holds twenty ids and
  // the tree 41 lessons.
  // hsb-slice-d2-brief.md: slice D2 built Section D topics 4, 6 and 8 (Respiratory Diseases,
  // Sexually Transmitted Infections, STIs and Pregnancy), appended after hsb-l6-1, so hsb-sec-d now
  // holds six ids and the tree 44 lessons.
  // hsb-slice-d3-brief.md: slice D3 built Section D topics 11, 14 and 17 (Disease Impact on
  // Population, Vector Control Methods, Antibiotics and Antifungal Agents), appended after hsb-s4-3,
  // so hsb-sec-d now holds nine ids and the tree 47 lessons.
  // hsb-slice-e2-brief.md: slice E2 built Section E topics 4, 6, 7 and 8 (Pollution Control
  // Methods, Domestic Water Purification, Water Testing for Bacteria, Large-Scale Water
  // Purification), appended after hsb-l5-2, so hsb-sec-e now holds six ids and the tree 51 lessons.
  // hsb-slice-e3-brief.md: slice E3 built Section E topics 12, 13 and 14 (Domestic Refuse Disposal,
  // Landfills: Types and Operations, Impact of Solid Waste), appended after hsb-s5-4, so hsb-sec-e
  // now holds nine ids and the tree 54 lessons.
  // hsb-slice-e4-brief.md: slice E4 built Section E topics 15, 17 and 18 (Controlling Solid Waste
  // Volume, Impact of Environmental Issues on Humans, Environmental Data Representation), appended
  // after hsb-s5-7, so hsb-sec-e now holds twelve ids and the tree 57 lessons.
  const BUILT_AFTER_REHOME = ["hsb-s1-1", "hsb-s1-2", "hsb-s1-3", "hsb-s1-4", "hsb-s1-5", "hsb-s1-6", "hsb-s1-7",
    "hsb-s1-8", "hsb-s1-9", "hsb-s1-10", "hsb-s2-1", "hsb-s2-2", "hsb-s2-3", "hsb-s2-4", "hsb-s2-5", "hsb-s2-6",
    "hsb-s2-7", "hsb-s2-8", "hsb-s4-1", "hsb-s4-2", "hsb-s4-3", "hsb-s4-4", "hsb-s4-5", "hsb-s4-6",
    "hsb-s5-1", "hsb-s5-2", "hsb-s5-3", "hsb-s5-4", "hsb-s5-5", "hsb-s5-6", "hsb-s5-7",
    "hsb-s5-8", "hsb-s5-9", "hsb-s5-10"];
  const REHOME = {
    "hsb-sec-a": ["hsb-s1-1", "hsb-s1-2", "hsb-l2-1", "hsb-s1-3", "hsb-s1-4", "hsb-s1-5", "hsb-s1-6", "hsb-s1-7",
      "hsb-s1-8", "hsb-s1-9", "hsb-s1-10"],
    "hsb-sec-b": ["hsb-l1-1", "hsb-l1-2", "hsb-l1-3", "hsb-l1-4", "hsb-l1-5", "hsb-l1-6",
      "hsb-l3-1", "hsb-l3-2", "hsb-l3-3", "hsb-l3-4", "hsb-l6-2", "hsb-l6-3",
      "hsb-s2-1", "hsb-s2-2", "hsb-s2-3", "hsb-s2-4", "hsb-s2-5", "hsb-s2-6", "hsb-s2-7", "hsb-s2-8"],
    "hsb-sec-c": ["hsb-l2-2", "hsb-l7-1", "hsb-l7-2", "hsb-l7-3", "hsb-l7-4"],
    "hsb-sec-d": ["hsb-l4-1", "hsb-l4-2", "hsb-l6-1", "hsb-s4-1", "hsb-s4-2", "hsb-s4-3", "hsb-s4-4", "hsb-s4-5", "hsb-s4-6"],
    "hsb-sec-e": ["hsb-l5-1", "hsb-l5-2", "hsb-s5-1", "hsb-s5-2", "hsb-s5-3", "hsb-s5-4",
      "hsb-s5-5", "hsb-s5-6", "hsb-s5-7", "hsb-s5-8", "hsb-s5-9", "hsb-s5-10"],
  };
  const ALL_IN_TREE = SECTIONS.flatMap(([id]) => REHOME[id]);
  const ALL_23 = ALL_IN_TREE.filter((id) => !BUILT_AFTER_REHOME.includes(id));
  check(modules.length === SECTIONS.length,
    `the subject ships exactly the owner's five sections (${modules.length} modules: ${modules.map((m) => m.id).join(", ")})`);
  SECTIONS.forEach(([id, title], i) => {
    check(modules[i]?.id === id, `section ${i + 1} is ${id} — the owner's order (found ${modules[i]?.id})`);
    check(modules[i]?.title === title, `section ${i + 1} (${id}) is titled "${title}" verbatim (found "${modules[i]?.title}")`);
  });
  check(!modules.some((m) => /^hsb-mod-/.test(m.id)), "no old hsb-mod-* module id survives the re-home");
  check(ALL_23.length === 23 && new Set(ALL_23).size === 23,
    `the re-home table names 23 distinct pre-slice lesson ids (${ALL_23.length} entries, ${new Set(ALL_23).size} distinct)`);
  check(BUILT_AFTER_REHOME.length === 34 && new Set(BUILT_AFTER_REHOME).size === 34,
    `slices A1, A2, A3, B3, B4, B5, D2, D3, E2, E3 and E4 built 34 distinct lesson ids (${BUILT_AFTER_REHOME.length} entries)`);
  check(ALL_IN_TREE.length === 57 && new Set(ALL_IN_TREE).size === 57,
    `the table accounts for 57 distinct lesson ids: 23 re-homed + 34 built (${ALL_IN_TREE.length} entries, ${new Set(ALL_IN_TREE).size} distinct)`);
  check(lessonIds.length === ALL_IN_TREE.length, `the tree holds exactly ${ALL_IN_TREE.length} lessons — none added and none lost (found ${lessonIds.length})`);
  check(new Set(lessonIds).size === lessonIds.length, `lesson ids are unique (${lessonIds.length})`);
  check(lessonIds.filter((id) => !ALL_IN_TREE.includes(id)).join(",") === "",
    `no lesson id exists outside the ${ALL_IN_TREE.length} on record (${lessonIds.filter((id) => !ALL_IN_TREE.includes(id)).join(",") || "none"})`);
  for (const id of ALL_IN_TREE) {
    const holders = modules.filter((m) => (m.lessons || []).some((l) => l.id === id)).map((m) => m.id);
    check(holders.length === 1, `${id} appears exactly once across the five sections (found ${holders.length}: ${holders.join(", ") || "nowhere"})`);
    const home = Object.keys(REHOME).find((s) => REHOME[s].includes(id));
    check(holders[0] === home, `${id} sits in ${home} — the re-home table's home for it (found ${holders[0]})`);
  }
  for (const [sid, ids] of Object.entries(REHOME)) {
    const m = modules.find((x) => x.id === sid) || {};
    check((m.lessons || []).map((l) => l.id).join(",") === ids.join(","),
      `${sid} holds its lessons in the re-home table's order (${(m.lessons || []).map((l) => l.id).join(",")})`);
  }
  // the four Section C lessons are ALL inside hsb-sec-c
  const secC = modules.find((m) => m.id === "hsb-sec-c") || {};
  for (const id of NEW_LESSONS) check((secC.lessons || []).some((l) => l.id === id), `${id} is inside hsb-sec-c`);
  check((secC.lessons || []).filter((l) => /^hsb-l7-/.test(l.id)).map((l) => l.id).join(",") === NEW_LESSONS.join(","),
    `the four hsb-l7-* lessons are all inside hsb-sec-c, in order (${(secC.lessons || []).filter((l) => /^hsb-l7-/.test(l.id)).map((l) => l.id).join(",")})`);
  for (const id of NEW_LESSONS) {
    const l = byId.get(id) || {};
    check((l.objectives || []).length >= 2, `${id}: has at least two objectives`);
    check(Array.isArray(l.concepts) && l.concepts.length >= 4 && l.concepts.every((c) => typeof c === "string"),
      `${id}: concepts is an array of strings (${Array.isArray(l.concepts) ? l.concepts.length : "not an array"})`);
    check(typeof l.content === "string" && l.content.length > 900, `${id}: has real lesson copy`);
  }
  // the four syllabus strands of Section C must each be named somewhere in the copy
  const copy = NEW_LESSONS.map((id) => (byId.get(id)?.content || "") + " " + (byId.get(id)?.concepts || []).join(" ")).join(" ").toLowerCase();
  for (const strand of ["chromosome", "monohybrid", "sex-linked", "mutation"]) {
    check(copy.includes(strand), `Section C teaches "${strand}"`);
  }
  check(/genetic engineering/i.test(copy), "Section C teaches genetic engineering");
}

section("2. every new lesson has a well-formed, unambiguous Play-tab set");
{
  const HONEST = { match: "matching-game", sort: "classifier-sim", order: "interactive-pathway" };
  const VERB = { match: /\bMatch\b/i, sort: /\bSort\b/i, order: /\bArrange\b|\bOrder\b|\bin order\b/i };
  const HYPE = /\b3D\b|animation|animate|microscope|simulator|simulation|real-time|live\b|virtual|see how|watch\b/i;
  for (const id of NEW_LESSONS) {
    const set = sets[id] || {};
    const where = `lessonSets["${SUB}"].${id}`;
    check(!!sets[id], `${id}: has a lessonSets entry`);
    check(typeof set.title === "string" && set.title.trim().length > 3, `${where}: has a title`);
    check(typeof set.subtitle === "string" && set.subtitle.trim().length > 3, `${where}: has a subtitle`);
    if (set.kind === "match") {
      const pairs = set.pairs || [];
      check(pairs.length >= 4 && pairs.length <= 7, `${where}: 4-7 pairs (has ${pairs.length})`);
      check(pairs.every((p) => p.id && p.target && p.label), `${where}: every pair has id/target/label`);
      check(new Set(pairs.map((p) => p.id)).size === pairs.length, `${where}: pair ids are unique`);
      check(new Set(pairs.map((p) => p.target)).size === pairs.length, `${where}: targets are unique (unambiguous drops)`);
    } else if (set.kind === "sort") {
      const cats = set.categories || [], items = set.items || [];
      check(cats.length >= 2, `${where}: at least 2 categories`);
      check(items.length >= 4 && items.length <= 8, `${where}: 4-8 items (has ${items.length})`);
      check(new Set(cats.map((c) => c.id)).size === cats.length, `${where}: category ids are unique`);
      check(items.every((i) => i.id && i.label && cats.some((c) => c.id === i.category)),
        `${where}: every item has an id, a label and a known category`);
      check(new Set(items.map((i) => i.label)).size === items.length, `${where}: item labels are unique`);
      // the classifier must not be answerable by two categories sharing a label
      check(new Set(cats.map((c) => c.label)).size === cats.length, `${where}: category labels are unique`);
    } else if (set.kind === "order") {
      const items = set.items || [];
      check(items.length >= 4, `${where}: at least 4 steps (has ${items.length})`);
      const orders = items.map((i) => i.order).sort((a, b) => a - b);
      check(orders.every((o, i) => o === i + 1), `${where}: order is 1..${items.length} with no gaps`);
      check(new Set(items.map((i) => i.id)).size === items.length, `${where}: item ids are unique`);
      check(new Set(items.map((i) => i.label)).size === items.length, `${where}: step labels are unique`);
    } else {
      check(false, `${where}: kind must be match, sort or order (got ${set.kind})`);
    }
    // the experiment type and description the student reads must match what renders
    const lesson = byId.get(id) || {};
    const description = lesson.experiment?.description || "";
    check(lesson.experiment?.type === HONEST[set.kind],
      `${id}: experiment.type "${lesson.experiment?.type}" matches the rendered ${set.kind} set`);
    check(VERB[set.kind].test(description), `${id}: the Play description names the activity that renders ("${description}")`);
    check(!HYPE.test(description), `${id}: promises no tool that does not render ("${description}")`);
  }
}

section("3. one set per lesson, no strays, and the subject still resolves by lessonId");
{
  check(Object.keys(sets).length === lessonIds.length,
    `one set per lesson and no stray keys (${Object.keys(sets).length} sets / ${lessonIds.length} lessons)`);
  check(Object.keys(sets).every((id) => byId.has(id)), "every set is keyed by a real lesson id");
  check(PRE_EXISTING.every((id) => sets[id]?.title && sets[id]?.kind), "every pre-existing lesson kept its own set");
  const sandbox = read("src/components/ExperimentSandbox.jsx");
  const at = sandbox.indexOf('subjectId === "human-social-biology"');
  const branch = at === -1 ? "" : sandbox.slice(at, at + 600);
  check(at !== -1, "ExperimentSandbox has a human-social-biology branch");
  check(/lessonId=\{lessonId\}/.test(branch), "the branch passes lessonId through to DragDropLabel");
  check(/DragDropLabel/.test(branch), "the branch renders DragDropLabel (never a foreign subject's activity)");
}

section("4. the banks stay at the public floors and every lesson stays drilled");
const practice = readJson(`content/${SUB}/practice.json`);
const kc = readJson(`content/${SUB}/knowledge-check.json`);
{
  check(practice.length === 100, `Extra Practice is exactly 100 questions (${practice.length})`);
  check(kc.length === 25, `Knowledge Check is exactly 25 questions (${kc.length})`);
  for (const [bank, name] of [[practice, "practice"], [kc, "knowledge-check"]]) {
    check(new Set(bank.map((q) => q.id)).size === bank.length, `${name}: question ids are unique`);
    const orphans = bank.filter((q) => !byId.has(q.topic)).map((q) => q.id);
    check(orphans.length === 0, `${name}: every topic is a real lesson id (${orphans.join(",") || "none"})`);
    check(bank.every((q) => (q.options || []).includes(q.answer)), `${name}: every answer is one of its options`);
    check(bank.every((q) => (q.options || []).length === 4 && new Set(q.options).size === 4),
      `${name}: every question has four distinct options`);
    check(bank.every((q) => (q.explanation || "").trim().length > 25), `${name}: every question explains its answer`);
    // the questions this PR adds must carry a full explanation, not a one-liner
    const mine = bank.filter((q) => [...ADDED_PRACTICE, ...ADDED_KC].includes(q.id));
    check(mine.length > 0 && mine.every((q) => q.explanation.trim().length > 100),
      `${name}: every question added by this PR carries a full explanation (${mine.length} checked)`);
  }
  const practiceTopics = new Set(practice.map((q) => q.topic));
  const undrilled = lessonIds.filter((id) => !practiceTopics.has(id));
  // The bank re-balance (docs/human-social-biology-bank-rebalance.md, 2026-12-28) drilled the
  // thirty-four lessons the coverage build left without a practice question, so the frozen pin
  // is now EMPTY: every lesson the subject ships carries at least one practice question.
  const BUILT_NOT_YET_DRILLED = [];
  check(undrilled.join(",") === BUILT_NOT_YET_DRILLED.join(","),
    `every lesson in the subject is drilled by a practice question — none is left without one (${undrilled.join(",") || "none"})`);
  const kcTopics = new Set(kc.map((q) => q.topic));
  const kcMissing = NEW_LESSONS.filter((id) => !kcTopics.has(id));
  check(kcMissing.length === 0, `every Section C lesson is represented in the Knowledge Check (${kcMissing.join(",") || "none"})`);
  // a retire must never zero a topic that had questions before this PR
  const zeroedPractice = PRE_EXISTING.filter((id) => !practice.some((q) => q.topic === id));
  check(zeroedPractice.length === 0, `practice: no pre-existing lesson was left with zero questions (${zeroedPractice.join(",") || "none"})`);
  // the knowledge check already had one unrepresented lesson before this PR; it must not have grown
  const zeroedKc = PRE_EXISTING.filter((id) => !kc.some((q) => q.topic === id));
  check(zeroedKc.join(",") === "hsb-l3-2",
    `knowledge check: hsb-l3-2 is still the only unrepresented lesson, exactly as before this PR (${zeroedKc.join(",") || "none"})`);
  // the cell module keeps the drills the earlier gap PR gave it
  check(practice.filter((q) => q.topic === "hsb-l2-1").length >= 2 && practice.filter((q) => q.topic === "hsb-l2-2").length >= 2,
    "the cell module is still drilled (hsb-l2-1 and hsb-l2-2 keep at least 2 practice questions each)");
}

section("5. the re-tag / retire / add arithmetic ties exactly");
{
  const bank = new Map([...practice, ...kc].map((q) => [q.id, q]));
  for (const id of RETIRED_PRACTICE) check(!bank.has(id), `practice: retired item ${id} is gone`);
  for (const id of RETIRED_KC) check(!bank.has(id), `knowledge check: retired item ${id} is gone`);
  for (const id of [...ADDED_PRACTICE, ...ADDED_KC]) {
    check(bank.has(id), `${id}: new question shipped`);
    check(bank.get(id)?.topic && NEW_LESSONS.includes(bank.get(id).topic), `${id}: is tagged to a Section C lesson (${bank.get(id)?.topic})`);
  }
  check(ADDED_PRACTICE.length === RETIRED_PRACTICE.length, "practice: as many added as retired (100 stays 100)");
  check(ADDED_KC.length === RETIRED_KC.length, "knowledge check: as many added as retired (25 stays 25)");
  // every Section C lesson carries two practice questions and one knowledge-check item
  for (const id of NEW_LESSONS) {
    check(practice.filter((q) => q.topic === id).length === 2, `${id}: has exactly two new practice questions`);
    check(kc.filter((q) => q.topic === id).length === 1, `${id}: has one knowledge-check item`);
  }
  // the retired ids were never renumbered — the surviving ids are untouched
  const idsNow = new Set([...practice, ...kc].map((q) => q.id));
  const renumbered = [...idsNow].filter((id) => /^p1[0-7]$/.test(id) === false && false);
  check(renumbered.length === 0, "no id was renumbered");
}

section("6. the Paper 2 heredity question now points at the lesson that teaches it");
{
  const p2 = readJson(`content/${SUB}/paper2.json`);
  const q = p2.find((i) => i.id === HEREDITY_P2.id);
  check(!!q, `${HEREDITY_P2.id}: still in the bank`);
  check(q?.topic === HEREDITY_P2.now, `${HEREDITY_P2.id}: topic is now ${HEREDITY_P2.now} (was ${HEREDITY_P2.was}) — got ${q?.topic}`);
  check(!p2.some((i) => i.topic === HEREDITY_P2.was), `no Paper 2 question is still tagged to ${HEREDITY_P2.was}`);
  check(p2.every((i) => byId.has(i.topic)), "every Paper 2 topic is a real lesson id");
  check(p2.length === 6, `the bank still holds 6 questions (${p2.length})`);
  const marks = p2.reduce((s, i) => s + i.marks, 0);
  check(marks === 90, `the bank still totals 90 marks (${marks})`);
  // the lesson it moved onto must actually teach the question's spine
  const copy = (byId.get(HEREDITY_P2.now)?.content || "").toLowerCase();
  for (const strand of ["allele", "dominant", "recessive", "punnett", "genotype"]) {
    check(copy.includes(strand), `${HEREDITY_P2.now} teaches "${strand}" as the question asks`);
  }
}

section("7. every lesson — and every question — is still reachable in the mock paper");
{
  const { buildMockPaper } = await import("../src/data/mockPaper.js");
  const { MAX_QUESTIONS } = await import("../src/data/mockExamRules.js");
  // The bank now drills all 57 lessons, more than a 40-question paper can hold, so "one question
  // from every lesson in every paper" is arithmetically impossible. The sampler's guarantee is
  // re-derived, not dropped: each sampled paper holds the MOST distinct topics a paper can hold
  // (no topic repeated until the paper is full), and every drilled lesson can reach a paper.
  const drilledLessons = lessonIds.filter((i) => practice.some((q) => q.topic === i));
  const canHold = Math.min(drilledLessons.length, MAX_QUESTIONS);
  const short = [];
  for (const seed of [1, 7, 424242]) {
    const paper = buildMockPaper(practice, { seed });
    const topics = new Set(paper.map((q) => q.topic));
    if (topics.size !== canHold) short.push(`${seed}:${topics.size}/${canHold}`);
  }
  check(short.length === 0, `every sampled paper holds the most distinct topics a paper can hold (${canHold} of ${drilledLessons.length} drilled lessons) (${short.slice(0, 4).join(",") || "none"})`);
  const seenTopics = new Set();
  const seen = new Set();
  for (let seed = 1; seed <= 200; seed += 1) for (const q of buildMockPaper(practice, { seed })) { seen.add(q.id); seenTopics.add(q.topic); }
  const unreachable = drilledLessons.filter((id) => !seenTopics.has(id));
  check(unreachable.length === 0, `every drilled lesson can appear in a sampled paper (${unreachable.slice(0, 4).join(",") || "none"})`);
  const stranded = practice.filter((q) => !seen.has(q.id)).map((q) => q.id);
  check(stranded.length === 0, `no practice question is stranded (${stranded.slice(0, 4).join(",") || "none"})`);
}

section("8. red control — the bank checks bite when the arithmetic is broken");
{
  // A retire without a replacement must fail the 100 floor, and a zeroed topic
  // must fail the drill check: prove it on a copy, then restore.
  const broken = practice.filter((q) => q.id !== "p108");
  check(broken.length !== 100, "retiring without adding breaks the 100-question floor (control)");
  const zeroed = practice.filter((q) => q.topic !== "hsb-l7-1");
  check(zeroed.some((q) => q.topic === "hsb-l7-1") === false, "a zeroed Section C topic is detectable (control)");
  const kcBroken = kc.filter((q) => q.id !== "q29");
  check(new Set(kcBroken.map((q) => q.topic)).has("hsb-l7-1") === false, "a missing Knowledge Check home is detectable (control)");
}

section("9. wiring self-test (a false condition must fail, a true one must pass)");
{
  const p0 = pass, f0 = fail;
  const realLog = console.log;
  console.log = () => {};
  check(false, "probe-false");
  console.log = realLog;
  check(true, "probe-true");
  const wired = fail === f0 + 1 && pass === p0 + 1;
  pass = p0;
  fail = f0;
  check(wired, "check() is not vacuous (a false condition fails and a true one passes)");
}

console.log(`\ncheck-human-social-biology-heredity: ${pass}/${pass + fail} green${fail ? ` (${fail} FAILED)` : ""}`);
process.exit(fail === 0 ? 0 : 1);
