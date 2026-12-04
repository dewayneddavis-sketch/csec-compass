#!/usr/bin/env node
// Harness: every English A lesson that needs its OWN Play-tab lab has one.
//
// English A routes labs by experiment type (englishSets[type]); lessons authored since
// the audit carry per-lesson sets in lessonSets["english-a"] and the english-a branch of
// ExperimentSandbox must resolve them by lessonId BEFORE the type library, otherwise a
// functional-writing lesson would show the punctuation deck that belongs to another lesson.
//
// What it pins
//   1. every lesson that is not one of the 10 OLDER_LESSONS has a lessonSets["english-a"]
//      entry, and there are no stray sets. The count is DERIVED from modules.json (the
//      subject's lesson count minus the 10 older lessons that still route by type) — it was
//      a literal 7, and a literal pin expires the moment the subject grows a lesson, which
//      is exactly what this slice did. Derived, it also makes the rule stricter than the
//      literal was: a lesson added tomorrow with no lab set goes red here, not just a count.
//   2. every set is well formed and matched to its lesson (match: >=4 unique labels AND
//      unique targets; sort: 4-8 items, every category used).
//   3. the 10 older lessons are untouched — no per-lesson set, so englishSets[type] still
//      applies — AND stricter than that: each one's experiment type is one the SHIPPED
//      router in ExperimentSandbox.jsx still serves (ENG_DRAG_TYPES -> DragDropLabel,
//      ENG_DICTION_TYPES -> the diction deck). The type sets are extracted from that file,
//      not quoted here, so this half cannot drift from the code it is about. It is aimed at
//      the older lessons, which this slice genuinely does not touch; the absence pin alone
//      would expire the day a later slice authors their sets, the routability pin does not.
//   4. routing: lessonId resolves before the experiment-type library.
//   5. every lesson with its own set uses an experiment type in ENG_DRAG_TYPES, so a new
//      lesson cannot land on the diction flashcard deck by accident.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lessonSets } from "../src/components/lessonSets.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
let pass = 0, fail = 0;
const check = (cond, msg) => { if (cond) pass++; else { fail++; console.log("FAIL: " + msg); } };
const section = (t) => console.log(`\n== ${t}`);

// The 7 syllabus-gap lessons the first English A build authored labs for.
const GAP_LESSONS = [
    "visual-text-literacy", "expository-and-poetic-comprehension", "syntax-and-sentence-structure",
    "descriptive-writing", "persuasive-techniques", "functional-writing", "functional-text-formats",
];
// The 10 lessons that predate the build and keep resolving through englishSets[type].
const OLDER_LESSONS = [
    "literal-meaning", "figurative-language", "identifying-main-points", "drafting-summary",
    "subject-verb-agreement", "punctuation-mastery", "synonyms-antonyms", "diction-context",
    "plot-structure", "argument-structure",
];

// ---- the shipped router's type families, extracted from the code, not quoted ---------------
const sandbox = read("src/components/ExperimentSandbox.jsx");
function typeSet(name) {
    const at = sandbox.indexOf(`const ${name} = new Set([`);
    if (at < 0) return null;
    const start = sandbox.indexOf("[", at);
    const end = sandbox.indexOf("]", start);
    if (start < 0 || end < 0) return null;
    return new Set([...sandbox.slice(start + 1, end).matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]));
}
const ENG_DRAG_TYPES = typeSet("ENG_DRAG_TYPES");
const ENG_DICTION_TYPES = typeSet("ENG_DICTION_TYPES");
const ROUTABLE = new Set([...(ENG_DRAG_TYPES || []), ...(ENG_DICTION_TYPES || [])]);

const sets = lessonSets["english-a"] || {};
const modules = JSON.parse(read("content/english-a/modules.json"));
const lessons = modules.flatMap((m) => (m.lessons || []).map((l) => ({ ...l, moduleId: m.id })));
const lessonIds = new Set(lessons.map((l) => l.id));
const lessonOf = (id) => lessons.find((l) => l.id === id) || null;
const typeOf = (l) => (typeof l.experiment === "string" ? l.experiment : (l.experiment || {}).type || null);

section("1. every lesson that needs its own lab set has one");
check(!!ENG_DRAG_TYPES && ENG_DRAG_TYPES.size > 0, "ENG_DRAG_TYPES was extracted from ExperimentSandbox.jsx");
check(!!ENG_DICTION_TYPES && ENG_DICTION_TYPES.size > 0, "ENG_DICTION_TYPES was extracted from ExperimentSandbox.jsx");
const needsOwnSet = [...lessonIds].filter((id) => !OLDER_LESSONS.includes(id));
for (const id of needsOwnSet) check(!!sets[id], `${id}: has a lessonSets["english-a"] entry`);
check(Object.keys(sets).length === needsOwnSet.length,
    `no stray english-a sets (${Object.keys(sets).length} keys for ${needsOwnSet.length} lessons that need one`
    + ` — derived from modules.json's ${lessonIds.size} lessons minus the ${OLDER_LESSONS.length} older ones)`);
for (const id of GAP_LESSONS) check(lessonIds.has(id), `${id}: is a real lesson id in modules.json`);
for (const id of OLDER_LESSONS) check(lessonIds.has(id), `${id}: the older lesson still exists`);

section("2. every set is well formed and matched to its lesson");
for (const [id, set] of Object.entries(sets)) {
    const where = `lessonSets["english-a"].${id}`;
    check(lessonIds.has(id), `${where}: the key is a real lesson id in modules.json`);
    check(typeof set.title === "string" && set.title.trim().length > 3, `${where}: has a title`);
    check(typeof set.subtitle === "string" && set.subtitle.trim().length > 3, `${where}: has a subtitle`);
    if (set.kind === "match") {
        const pairs = set.pairs || [];
        check(pairs.length >= 4, `${where}: at least 4 pairs (has ${pairs.length})`);
        check(pairs.every((p) => p.id && p.target && p.label), `${where}: every pair has id/target/label`);
        const ids = pairs.map((p) => p.id), targets = pairs.map((p) => p.target), labels = pairs.map((p) => p.label);
        check(new Set(ids).size === ids.length, `${where}: pair ids are unique`);
        check(new Set(targets).size === targets.length, `${where}: targets are unique (unambiguous drops)`);
        check(new Set(labels).size === labels.length, `${where}: labels are unique (no duplicate card)`);
    } else if (set.kind === "sort") {
        const cats = set.categories || [], items = set.items || [];
        check(cats.length >= 2, `${where}: at least 2 categories`);
        check(items.length >= 4 && items.length <= 8, `${where}: 4-8 items (has ${items.length})`);
        check(items.every((i) => i.id && i.label && cats.some((c) => c.id === i.category)),
            `${where}: every item id/label/known category`);
        check(new Set(cats.map((c) => c.id)).size === cats.length, `${where}: category ids are unique`);
        check(cats.every((c) => items.some((i) => i.category === c.id)), `${where}: every category is used`);
    } else {
        check(false, `${where}: kind must be match or sort (got ${set.kind})`);
    }
}

section("3. the older lessons are untouched and still reach a lab the shipped router serves");
for (const id of OLDER_LESSONS) {
    check(!sets[id], `${id}: untouched (no per-lesson set, so englishSets[type] still applies)`);
    const l = lessonOf(id);
    if (!l) { check(false, `${id}: exists in modules.json`); continue; }
    const t = typeOf(l);
    check(!!t && ROUTABLE.has(t),
        `${id}: experiment type "${t}" is one ExperimentSandbox still routes for English A`
        + ` (${[...ROUTABLE].join(", ")})`);
}

section("4. routing: lessonId resolves before the experiment-type library");
const branch = sandbox.slice(sandbox.indexOf('if (subjectId === "english-a")'));
const perLesson = branch.indexOf('lessonSets["english-a"] && lessonSets["english-a"][lessonId]');
const byType = branch.indexOf("ENG_DRAG_TYPES.has(t)");
check(perLesson !== -1, 'the english-a branch consults lessonSets["english-a"]');
check(byType !== -1, "the english-a branch still has its experiment-type library");
check(perLesson !== -1 && byType !== -1 && perLesson < byType,
    "the per-lesson set is checked BEFORE the experiment-type library");
check(/if \(lessonId && lessonSets\["english-a"\]/.test(branch),
    "the per-lesson branch is guarded by lessonId (subject-page labs keep their own deck)");
check(/lessonId=\{lessonId\}/.test(branch.slice(perLesson, perLesson + 240)),
    "the per-lesson branch passes lessonId through to DragDropLabel");

section("5. the lessons with their own set use a lab type English A already understands");
for (const id of needsOwnSet) {
    const l = lessonOf(id);
    if (!l) { check(false, `${id}: exists in modules.json`); continue; }
    const t = typeOf(l);
    check(!!t && ENG_DRAG_TYPES.has(t), `${id}: experiment type "${t}" is one English A routes to DragDropLabel`);
}

console.log(`\ncheck-english-a-gap-labs: ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
