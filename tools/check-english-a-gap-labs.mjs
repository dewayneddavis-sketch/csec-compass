#!/usr/bin/env node
// Harness: every English A lesson's Play tab is a lab built for that lesson.
//
// English A used to route labs by experiment type (englishSets[type] in DragDropLabel),
// which is why 15 of 17 lessons told a student one thing and gave them another: the
// diction lesson showed a definition deck, the punctuation lesson tested neither a
// semicolon nor a colon, the summary lesson had no transition words. Every English A
// lesson now carries a per-lesson set in lessonSets["english-a"] and the english-a
// branch of ExperimentSandbox resolves it by lessonId BEFORE the type library.
//
// What it pins
//   1. every lesson in modules.json has exactly one lessonSets["english-a"] entry and
//      there are no stray keys. The count is DERIVED from modules.json, never a
//      literal: the old pin was "lesson count minus the 10 older lessons", and a
//      literal expires the moment the data changes. Derived, it is also stricter — a
//      lesson added tomorrow with no lab set goes red here, not just a count.
//   2. every set is well formed and matched to its lesson (match: >=4 unique labels AND
//      unique targets; sort: 4-8 items, every category used).
//   3. no lesson falls through to the shared type library, AND the library that the
//      subject-page Play tab still renders is intact: every experiment type a lesson
//      stores still has its deck in DragDropLabel's englishSets, and the subject-page
//      branch that renders it is still there. This replaced an absence pin ("the 10
//      older lessons have no set of their own") which this slice made false; the pin
//      moved into a stricter one rather than disappearing.
//   4. routing: lessonId resolves before the experiment-type library.
//   5. every lesson's experiment type is one ENG_DRAG_TYPES still routes to
//      DragDropLabel, so a lesson cannot land on the diction flashcard deck by accident.
//   6. the diction flashcard deck carries only words the diction-context lesson says.
//      Slice 4 flagged two cards ("Figurative", "Precise") the lesson body never uses;
//      this pin is what stops a card drifting back in.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lessonSets } from "../src/components/lessonSets.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
let pass = 0, fail = 0;
const check = (cond, msg) => { if (cond) pass++; else { fail++; console.log("FAIL: " + msg); } };
const section = (t) => console.log(`\n== ${t}`);

// The 7 syllabus-gap lessons the first English A build authored labs for. Kept only as
// an identity check (they must still be real lesson ids) — the coverage pin no longer
// depends on this list.
const GAP_LESSONS = [
    "visual-text-literacy", "expository-and-poetic-comprehension", "syntax-and-sentence-structure",
    "descriptive-writing", "persuasive-techniques", "functional-writing", "functional-text-formats",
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

// ---- the shared type-level decks, extracted from DragDropLabel.jsx -------------------------
const ddl = read("src/components/DragDropLabel.jsx");
function objectKeys(src, header) {
    const at = src.indexOf(header);
    if (at < 0) return null;
    const start = src.indexOf("{", at + header.length - 1);
    if (start < 0) return null;
    let depth = 0, end = -1;
    for (let i = start; i < src.length; i++) {
        if (src[i] === "{") depth++;
        else if (src[i] === "}") { depth--; if (depth === 0) { end = i; break; } }
    }
    if (end < 0) return null;
    const body = src.slice(start + 1, end);
    return new Set([...body.matchAll(/^ {2}"([a-z0-9-]+)":\s*\{/gm)].map((m) => m[1]));
}
const ENGLISH_SETS = objectKeys(ddl, "const englishSets = {");

section("1. every English A lesson has exactly one lab set of its own");
check(!!ENG_DRAG_TYPES && ENG_DRAG_TYPES.size > 0, "ENG_DRAG_TYPES was extracted from ExperimentSandbox.jsx");
check(!!ENG_DICTION_TYPES && ENG_DICTION_TYPES.size > 0, "ENG_DICTION_TYPES was extracted from ExperimentSandbox.jsx");
const lessonList = lessons.map((l) => l.id);
check(Object.keys(sets).length === lessonList.length,
    `exactly one set per lesson: ${Object.keys(sets).length} lessonSets["english-a"] keys for the`
    + ` ${lessonList.length} lessons in modules.json (derived from the file, never a literal)`);
for (const id of lessonList) check(!!sets[id], `${id}: has a lessonSets["english-a"] entry`);
for (const id of Object.keys(sets)) check(lessonIds.has(id), `${id}: the set's key is a real lesson id in modules.json`);
for (const id of GAP_LESSONS) check(lessonIds.has(id), `${id}: is a real lesson id in modules.json`);
{
    const titles = Object.values(sets).map((s) => s.title);
    check(new Set(titles).size === titles.length, "no two English A sets share a title");
}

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

section("3. no lesson falls through to the type library, and that library is intact for the subject page");
check(!!ENGLISH_SETS && ENGLISH_SETS.size > 0, "englishSets was extracted from DragDropLabel.jsx");
for (const l of lessons) {
    // The per-lesson branch in ExperimentSandbox is guarded by `lessonId && lessonSets[...]`,
    // so a lesson with a set never reaches the type library. Without one it would.
    check(!!sets[l.id], `${l.id}: resolves its own set, so it cannot fall through to englishSets[type]`);
}
for (const t of [...(ENG_DRAG_TYPES || [])].sort()) {
    check(!!ENGLISH_SETS && ENGLISH_SETS.has(t),
        `englishSets["${t}"] still exists in DragDropLabel: the subject-page Play tab (no lessonId)`
        + ` still renders the type library, and this slice does not touch it`);
}
check(/if \(ENG_DRAG_TYPES\.has\(t\)\) return <DragDropLabel subjectId="english-a" experimentType=\{t\} \/>/.test(sandbox),
    "the subject-page branch (ENG_DRAG_TYPES -> DragDropLabel with no lessonId) is still in ExperimentSandbox");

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

section("5. every lesson uses a lab type English A routes to DragDropLabel");
for (const l of lessons) {
    const t = typeOf(l);
    check(!!t && ENG_DRAG_TYPES.has(t), `${l.id}: experiment type "${t}" is one English A routes to DragDropLabel`
        + ` (${[...ENG_DRAG_TYPES].join(", ")})`);
    check(!t || !(ENG_DICTION_TYPES || new Set()).has(t),
        `${l.id}: does not use a flashcard type ("${t}") now that it has its own drag set`);
}

section("6. the diction deck carries only words the diction-context lesson says");
const flash = read("src/components/FlashcardSystem.jsx");
const deckAt = flash.indexOf('"english-diction": {');
check(deckAt !== -1, "the english-diction deck still exists in FlashcardSystem.jsx");
{
    const deckEnd = flash.indexOf("]}", deckAt);
    const deckBody = deckAt === -1 ? "" : flash.slice(deckAt, deckEnd);
    const cards = [...deckBody.matchAll(/front:\s*"([^"]+)"/g)].map((m) => m[1]);
    check(cards.length >= 4, `the diction deck has cards (${cards.length})`);
    const diction = lessonOf("diction-context");
    if (!diction) {
        check(false, "diction-context exists in modules.json");
    } else {
        const taught = [diction.content, ...(diction.concepts || []), ...(diction.objectives || [])]
            .join(" ").toLowerCase();
        for (const card of cards) {
            check(taught.includes(card.toLowerCase()),
                `deck card "${card}" is a word the diction-context lesson actually says`);
        }
        for (const gone of ["Figurative", "Precise"]) {
            check(!cards.includes(gone), `deck card "${gone}" is gone: the lesson body never says it`);
        }
    }
}

console.log(`\ncheck-english-a-gap-labs: ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
