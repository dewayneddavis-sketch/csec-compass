#!/usr/bin/env node
// Harness: English A coverage — every owner topic is TAUGHT AND FINDABLE BY NAME in a lesson
// title, in a MODULE title, or is DECLARED PENDING with the slice that will teach it.
//
// Authority: /home/team/shared/english-a-target.md (the owner's own topic list, given in chat
// 2026-11-27) and /home/team/shared/english-a-audit.md §3 (the 8-row verdict table). The topic
// strings below are the OWNER'S EXACT WORDS, capitalisation included — never a paraphrase, and
// never an invented topic. Where the owner's list repeats a topic (Expository Writing and
// Language Use And Context appear in §3 and §5), it is ONE topic taught once, per the owner's
// 2026-11-27 ruling, so it appears once here.
//
// What it pins
//   1. the owner's list is exactly the 8 topics the audit judged, and every one of them is
//      accounted for EXACTLY ONCE: in TAUGHT, in TAUGHT_BY_MODULE, or in PENDING. A topic that
//      is dropped, invented, or declared two ways goes red. This is the check that makes the
//      list a list.
//   2. every TAUGHT topic is carried BY NAME in the title of the lesson named for it, in the
//      module named for it. "By name" = every significant word of the owner's topic appears in
//      that one lesson title, allowing a plural "s" and a shared six-letter stem, so the owner's
//      noun and the lesson's verb form of the same word count ("Identification"/"Identifying")
//      while a vague resemblance does not. A retitle that drops the owner's name goes red.
//   3. every PENDING topic is GENUINELY untaught today — no lesson title carries it — and names
//      the slice that will teach it. This is what keeps the list honest rather than decorative:
//      the day a slice teaches one, this goes red until the entry moves out of PENDING.
//      **The list is EMPTY as of slice 4 (2026-12-04)**: all eight of the owner's topics are now
//      taught. The checks stay in place because the class can come back (a ninth owner topic, or
//      Section 6's topics once the owner names them), and the two red controls that exist for
//      this class SYNTHESISE a pending entry in memory, because a control aimed at an empty list
//      proves nothing.
//   4. TAUGHT_BY_MODULE — the lead's ruling of 2026-12-04, replacing the single "module-title
//      exception". Two of the owner's topics cannot honestly live in ONE lesson title: the owner
//      phrases them as a pair of halves ("Narrative And Descriptive Writing", "Grammar, Mechanics
//      and Language Use"), and a lesson printing the whole phrase would promise what its body
//      does not give. For each entry the harness asserts that
//        (a) the module's title is the owner's topic VERBATIM;
//        (b) the module holds at least two lessons, and EVERY lesson in it is named as a carrier;
//        (c) NO lesson title in that module claims the topic by name — the moment one does, the
//            entry must stop being module-carried and become a lesson entry (this is asserted,
//            not assumed, so the day it happens this harness goes red);
//        (d) both halves of the owner's phrase are present, each named with the owner's OWN
//            words, each holding at least one lesson, and together the halves account for the
//            module's lessons exactly — no lesson left unnamed, none claimed twice.
//      The reason is recorded per entry and its length asserted: a bare exception is a free pass.
//   5. the owner's six sections, and the module that carries each. Section 6 (Listening and
//      Speaking) has no module and no topic list: the owner has ruled HOW it is taught (printed
//      transcripts, 2026-12-04) but has not supplied its topics, so §6 asserts the section is
//      declared and asserts that its topic list is EMPTY. Never invent a topic name.
//   6. the two team-added modules (`vocabulary`, `functional-writing`) are declared as team
//      additions OUTSIDE the owner's list, and carry none of the owner's topics. They are ours,
//      not the owner's, and the harness says so rather than pretending otherwise.
//
// Usage
//   node tools/check-english-a-coverage.mjs                       # the real check AND every red control
//   node tools/check-english-a-coverage.mjs --red-control <name>  # one red control, on its own
//   node tools/check-english-a-coverage.mjs --no-red-control      # the real check only (the one opt-out)
//
// A red control mutates the loaded state in memory and MUST make the check fail, and must be
// caught BY the assertion it is aimed at — RED_EXPECT pins the message, because a control that
// synthesises state trips more than one assertion and "something failed" proves nothing about
// the branch the control exists for. The controls run BY DEFAULT, because the suite
// (tools/check-all.sh) passes no arguments: a guard that only runs behind a flag is not a guard.
// Nothing is written to disk, so the tree is byte-identical after a run with the controls on.
// One exit code covers both halves. A mutation that does not apply reports BROKEN.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const SUBJECT = "english-a";
const MODULES = `content/${SUBJECT}/modules.json`;

// ---------------------------------------------------------------------------------------------
// The owner's 8 topics, VERBATIM from /home/team/shared/english-a-target.md.
export const OWNER_TOPICS = [
  "Main Points Identification",
  "Condensing And Paraphrasing",
  "Summary Structure And Cohesion",
  "Argumentative And Persuasive Writing",
  "Expository Writing",
  "Language Use And Context",
  "Narrative And Descriptive Writing",
  "Grammar, Mechanics and Language Use",
];

// Taught by name in ONE lesson title. `module` is where the lesson must live.
export const TAUGHT = [
  { topic: "Main Points Identification", lesson: "identifying-main-points", module: "summary-writing" },
  { topic: "Condensing And Paraphrasing", lesson: "condensing-and-paraphrasing", module: "summary-writing" },
  { topic: "Summary Structure And Cohesion", lesson: "summary-structure-and-cohesion", module: "summary-writing" },
  // slice 3 (2026-12-04): the new expository-writing lesson, and the retitled argument-structure
  // (id untouched) — the owner's own phrase printed in the title, so both are findable by name.
  { topic: "Argumentative And Persuasive Writing", lesson: "argument-structure", module: "essay-writing" },
  { topic: "Expository Writing", lesson: "expository-writing", module: "essay-writing" },
  // slice 4 (2026-12-04): the new language-use-and-context lesson, which carries both senses the
  // owner's list gives this topic (rhetorical: register/tone/audience/purpose; usage: standard
  // English, colloquial vs formal, jargon, slang, confusable words).
  { topic: "Language Use And Context", lesson: "language-use-and-context", module: "grammar-mechanics" },
];

// Not taught by name. EMPTY since slice 4 — all eight owner topics are now taught, six by a
// lesson title and two by a module title. Every entry names the slice that will teach it and
// what is missing today.
export const PENDING = [];

// The lead's ruling of 2026-12-04: a topic the owner phrases as a PAIR OF HALVES, carried by a
// module title with both halves present as lessons. `halves` is what makes the entry honest —
// it names which lesson carries which half, and every lesson in the module must appear in one.
export const TAUGHT_BY_MODULE = [
  {
    topic: "Narrative And Descriptive Writing",
    module: "narrative-descriptive-writing",
    reason: "The owner's phrase names both halves of the module, and neither `plot-structure` nor "
      + "`narrative-writing` (narrative) nor `descriptive-writing` (description) can honestly print the whole "
      + "phrase as a lesson title — a lesson titled '…and Descriptive Writing' would promise what its body "
      + "does not give. Lead's ruling, 2026-12-04.",
    halves: [
      { label: "Narrative", lessons: ["plot-structure", "narrative-writing"] },
      { label: "Descriptive", lessons: ["descriptive-writing"] },
    ],
  },
  {
    topic: "Grammar, Mechanics and Language Use",
    module: "grammar-mechanics",
    reason: "The owner's phrase names three things and no single lesson carries all three: the mechanics are "
      + "three lessons of their own (agreement, punctuation, syntax) and language use is a fourth. The module "
      + "title prints the owner's phrase and the four lessons carry the halves. Lead's ruling, 2026-12-04.",
    halves: [
      { label: "Grammar Mechanics", lessons: ["subject-verb-agreement", "punctuation-mastery", "syntax-and-sentence-structure"] },
      { label: "Language Use", lessons: ["language-use-and-context"] },
    ],
  },
];

// The owner's six sections (chat, 2026-11-30) and the module that carries each today.
// Section 1 is the team's: the owner's list had no Section 1 and left the decision to the team,
// so Comprehension is the team's Section 1 and the harness says so rather than claiming it.
export const SECTIONS = [
  { section: "Reading and Comprehension", module: "comprehension-analysis", title: "Comprehension & Analysis", teamAddition: true },
  { section: "Summary Writing", module: "summary-writing", title: "Summary Writing", teamAddition: false },
  { section: "Expository and Argumentative Writing", module: "essay-writing", title: "Expository and Argumentative Writing", teamAddition: false },
  { section: "Narrative and Descriptive Writing", module: "narrative-descriptive-writing", title: "Narrative and Descriptive Writing", teamAddition: false },
  { section: "Grammar, Mechanics and Language Use", module: "grammar-mechanics", title: "Grammar, Mechanics and Language Use", teamAddition: false },
  { section: "Listening and Speaking", module: null, title: null, teamAddition: false },
];

// Section 6 is pending at SECTION level only: the owner ruled HOW (printed transcripts) but has
// not supplied its topics, so no topic name is invented for it.
export const SECTION_PENDING = {
  section: "Listening and Speaking",
  slice: 6,
  ownerRule: "printed transcripts",
  topics: [],
};

// The two modules the owner's list does not name. Ours, not the owner's.
export const TEAM_ADDITIONS = [
  { module: "vocabulary", why: "the owner's list does not name a vocabulary section; Paper 01 tests it, so the team keeps two lessons." },
  { module: "functional-writing", why: "Paper 02 Section B functional writing is a real exam job the owner's list does not name; the team added it." },
];

// ---------------------------------------------------------------------------------------------
// Folding and the by-name test.
const STOP = new Set(["and", "the", "of", "with", "a", "an", "in", "to", "on", "its", "for", "by"]);

export const fold = (s) => String(s == null ? "" : s).toLowerCase()
  .replace(/[\u2018\u2019]/g, "'").replace(/[\u2014\u2013\u2212]/g, "-")
  .replace(/\s+/g, " ").trim();

/** The significant words of a topic or a title: length >= 3, stopwords dropped. */
export const wordsOf = (name) => fold(name).split(/[^a-z']+/).filter((w) => w.length >= 3 && !STOP.has(w));

/** A trailing plural "s" is the same word ("points"/"point"); "ss" is left alone ("class"). */
const base = (w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

const sharedPrefix = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };

/** Same word, or the same six-letter stem (the owner's noun vs the lesson's verb form). */
export const wordMatch = (a, b) => { const x = base(a), y = base(b); return x === y || sharedPrefix(x, y) >= 6; };

/** True when EVERY significant word of the topic is in this ONE title. */
export const titleCarries = (title, topic) => {
  const tw = wordsOf(title);
  return wordsOf(topic).every((w) => tw.some((t) => wordMatch(w, t)));
};

// ---------------------------------------------------------------------------------------------
function loadState() {
  const modules = JSON.parse(read(MODULES));
  const lessons = modules.flatMap((m) => (m.lessons || []).map((l) => ({ ...l, module: m.id })));
  return JSON.parse(JSON.stringify({
    topics: OWNER_TOPICS,
    taught: TAUGHT,
    pending: PENDING,
    byModule: TAUGHT_BY_MODULE,
    sections: SECTIONS,
    sectionPending: SECTION_PENDING,
    teamAdditions: TEAM_ADDITIONS,
    modules,
    lessons,
  }));
}

// ---------------------------------------------------------------------------------------------
export function runChecks(st) {
  let pass = 0;
  const failures = [];
  const check = (cond, msg) => { if (cond) pass++; else failures.push(msg); };
  const section = (t) => failures.push(`\u0000== ${t}`);

  const byId = Object.fromEntries(st.lessons.map((l) => [l.id, l]));
  const moduleById = Object.fromEntries(st.modules.map((m) => [m.id, m]));
  const moduleLessons = (id) => st.lessons.filter((l) => l.module === id).map((l) => l.id);
  const taughtTopics = st.taught.map((t) => t.topic);
  const pendingTopics = st.pending.map((p) => p.topic);
  const moduleTopics = st.byModule.map((e) => e.topic);

  // ---------------------------------------------------------------- 1. the list is the owner's
  section("1. the owner's 8 topics are all accounted for, exactly once each");
  check(st.topics.length === 8, `the owner's list holds 8 topics (found ${st.topics.length})`);
  for (const t of st.topics)
    check(taughtTopics.includes(t) || pendingTopics.includes(t) || moduleTopics.includes(t),
      `owner topic "${t}" is declared TAUGHT, TAUGHT_BY_MODULE or PENDING — an owner topic cannot be unaccounted for`);
  for (const t of [...taughtTopics, ...pendingTopics, ...moduleTopics])
    check(st.topics.includes(t),
      `"${t}" is one of the owner's own topics (never an invented or paraphrased topic name)`);
  // three ways to be taught, and a topic may take exactly one of them
  for (const t of taughtTopics)
    check(!pendingTopics.includes(t) && !moduleTopics.includes(t),
      `"${t}" is declared both TAUGHT and PENDING/module-carried — it must be one or the other`);
  for (const t of pendingTopics)
    check(!moduleTopics.includes(t),
      `"${t}" is declared both PENDING and module-carried — a module title that carries a topic is TAUGHT`);
  check(new Set(st.topics).size === st.topics.length, "no owner topic is listed twice");
  check(new Set(taughtTopics).size === taughtTopics.length, "no topic is declared TAUGHT twice");
  check(new Set(pendingTopics).size === pendingTopics.length, "no topic is declared PENDING twice");
  check(new Set(moduleTopics).size === moduleTopics.length, "no topic is declared module-carried twice");

  // ---------------------------------------------------------------- 2. TAUGHT: the name is there
  section("2. every TAUGHT topic is findable by name in its lesson's title, in its module");
  for (const t of st.taught) {
    const l = byId[t.lesson];
    check(!!l, `${t.lesson} is a real lesson id in modules.json (for "${t.topic}")`);
    if (!l) continue;
    check(l.module === t.module, `${t.lesson} sits in module ${t.module} (found ${l.module})`);
    check(titleCarries(l.title, t.topic),
      `"${t.topic}" is taught by name in the title of ${t.lesson} (its title is "${l.title}")`);
  }

  // ---------------------------------------------------------------- 3. PENDING: still untaught
  section("3. every PENDING topic is genuinely untaught today and names its slice");
  for (const p of st.pending) {
    check(st.topics.includes(p.topic), `pending "${p.topic}" is one of the owner's topics`);
    check(Number.isInteger(p.slice) && p.slice >= 1 && p.slice <= 6,
      `pending "${p.topic}" names the slice that will teach it (found ${JSON.stringify(p.slice)})`);
    check(typeof p.why === "string" && p.why.trim().length >= 40,
      `pending "${p.topic}" records what is missing today, not just a name`);
    const carriers = st.lessons.filter((l) => titleCarries(l.title, p.topic)).map((l) => l.id);
    check(carriers.length === 0,
      `"${p.topic}" is still untaught by name, so it stays PENDING (now carried by: ${carriers.join(", ") || "none"})`);
  }

  // ---------------------------------------------------------------- 4. taught by a module title
  section("4. every module-carried topic is carried by its module title, with both halves present");
  for (const e of st.byModule) {
    const where = `"${e.topic}"`;
    check(st.topics.includes(e.topic), `module-carried ${where} is one of the owner's topics`);
    check(typeof e.reason === "string" && e.reason.trim().length >= 80,
      `module-carried ${where} records why it is carried by the module title (a bare exception is a free pass)`);
    const m = moduleById[e.module];
    check(!!m, `the module ${e.module} carrying ${where} exists in modules.json`);
    if (!m) continue;
    check(fold(m.title) === fold(e.topic),
      `the module title ${e.module} is the owner's ${where} (found "${m.title}")`);
    const inModule = moduleLessons(e.module);
    check(inModule.length >= 2,
      `the module ${e.module} holds at least two lessons, so it is a module and not one lesson (has ${inModule.length})`);
    const carriers = st.lessons.filter((l) => l.module === e.module && titleCarries(l.title, e.topic)).map((l) => l.id);
    check(carriers.length === 0,
      `no lesson title in ${e.module} claims ${where} by name — the topic stays module-carried`
      + ` (now carried by: ${carriers.join(", ") || "none"})`);

    // (d) both halves, in the owner's own words, holding the module's lessons exactly
    const halves = Array.isArray(e.halves) ? e.halves : [];
    check(halves.length >= 2,
      `${where} is carried in at least two halves, because the owner's phrase names two (found ${halves.length})`);
    const topicWords = wordsOf(e.topic);
    for (const h of halves) {
      const label = h && h.label;
      check(typeof label === "string" && label.trim().length > 0,
        `every half of ${where} is labelled`);
      const lw = wordsOf(label);
      check(lw.length > 0 && lw.every((w) => topicWords.includes(w)),
        `half "${label}" of ${where} is named with the owner's own words (${lw.join(", ") || "none"})`);
      const named = Array.isArray(h.lessons) ? h.lessons : [];
      check(named.length >= 1, `the "${label}" half of ${where} names at least one lesson`);
      for (const id of named) {
        const l = byId[id];
        check(!!l, `the "${label}" half of ${where} names ${id}, a real lesson id`);
        if (l) check(l.module === e.module, `the "${label}" half of ${where} names ${id}, which lives in ${e.module} (found ${l.module})`);
      }
    }
    const named = halves.flatMap((h) => (Array.isArray(h.lessons) ? h.lessons : []));
    check(new Set(named).size === named.length,
      `no lesson is claimed by two halves of ${where} (claimed: ${named.join(", ") || "none"})`);
    const missing = inModule.filter((id) => !named.includes(id));
    check(missing.length === 0,
      `every lesson in ${e.module} is named as a carrier of ${where} (unnamed: ${missing.join(", ") || "none"})`);
    const extra = named.filter((id) => !inModule.includes(id));
    check(extra.length === 0,
      `no half of ${where} names a lesson outside ${e.module} (found: ${extra.join(", ") || "none"})`);
  }

  // ---------------------------------------------------------------- 5. the owner's six sections
  section("5. the owner's six sections each name the module that carries them");
  check(st.sections.length === 6, `six owner sections are declared (found ${st.sections.length})`);
  for (const s of st.sections) {
    if (s.module === null) {
      check(s.section === st.sectionPending.section,
        `the one section with no module is the pending one (${s.section})`);
      continue;
    }
    const m = moduleById[s.module];
    check(!!m, `section "${s.section}" names a real module (${s.module})`);
    check(!!m && fold(m.title) === fold(s.title),
      `module ${s.module} is titled "${s.title}" (found "${m && m.title}")`);
  }
  const named = st.sections.filter((s) => s.module !== null).map((s) => s.module);
  check(new Set(named).size === named.length, "no two owner sections claim the same module");

  // ---------------------------------------------------------------- 6. section 6, no invention
  section("6. section 6 is pending at section level only — its topics are never invented");
  const sp = st.sectionPending;
  check(sp.section === "Listening and Speaking", `section 6 is "${sp.section}"`);
  check(Number.isInteger(sp.slice) && sp.slice === 6, `section 6 is pending for slice ${sp.slice}`);
  check(fold(sp.ownerRule).includes("transcript"),
    `section 6 records the owner's ruling that it is taught from printed transcripts (found "${sp.ownerRule}")`);
  check(Array.isArray(sp.topics) && sp.topics.length === 0,
    `section 6's topic list is empty — the owner has not supplied its topics, so none is invented (found ${JSON.stringify(sp.topics)})`);

  // ---------------------------------------------------------------- 7. team additions declared
  section("7. the team-added modules are declared as ours and carry none of the owner's topics");
  for (const a of st.teamAdditions) {
    const m = moduleById[a.module];
    check(!!m, `team-added module ${a.module} exists in modules.json`);
    check(typeof a.why === "string" && a.why.trim().length >= 40, `team-added module ${a.module} records why we keep it`);
    check(!st.topics.some((t) => fold(t) === fold(m && m.title)),
      `team-added module ${a.module} is not pretending to be an owner section (its title is "${m && m.title}")`);
    // Read the lessons from the same list every other section reads (st.lessons), so a control that
    // retitles a lesson is seen here too: the copy inside st.modules is only used for module titles.
    const claimed = st.lessons.filter((l) => l.module === a.module)
      .filter((l) => st.topics.some((t) => titleCarries(l.title, t))).map((l) => l.id);
    check(claimed.length === 0,
      `no lesson in the team-added module ${a.module} carries an owner topic (found: ${claimed.join(", ") || "none"})`);
  }

  return { pass, failures };
}

// ---------------------------------------------------------------------------------------------
// red controls: each mutates the loaded state and MUST be caught by a pinned assertion
const lessonIn = (st, id) => st.lessons.find((l) => l.id === id) || null;
const moveLesson = (st, id, toModule) => {
  for (const m of st.modules) m.lessons = (m.lessons || []).filter((l) => l.id !== id);
  const target = st.modules.find((m) => m.id === toModule);
  if (!target) throw new Error(`no module ${toModule}`);
  const lesson = lessonIn(st, id);
  if (!lesson) throw new Error(`no lesson ${id}`);
  target.lessons.push(lesson);
  lessonIn(st, id).module = toModule;
};

// The PENDING class is EMPTY after slice 4, and a control aimed at an empty list proves nothing.
// These two SYNTHESISE it in memory: an owner topic is moved out of TAUGHT and declared PENDING
// while its lesson keeps the owner's name — exactly the state §3's live half exists to reject.
// Nothing is written to disk; the mutation is thrown away with the state copy.
const synthesisePending = (st, topic, slice) => {
  const before = st.taught.length;
  st.taught = st.taught.filter((x) => x.topic !== topic);
  if (st.taught.length !== before - 1) throw new Error(`"${topic}" is not in TAUGHT — the control has gone stale`);
  st.pending.push({ topic, slice, why: "synthesised by the red control: the pending class is empty once slice 4 ships" });
};

export const RED_CONTROLS = {
  "condensing-title-renamed": (st) => { lessonIn(st, "condensing-and-paraphrasing").title = "Paraphrasing Skills"; },
  "condensing-lesson-removed": (st) => {
    for (const m of st.modules) m.lessons = (m.lessons || []).filter((l) => l.id !== "condensing-and-paraphrasing");
    st.lessons = st.lessons.filter((l) => l.id !== "condensing-and-paraphrasing");
  },
  "condensing-moved-module": (st) => { moveLesson(st, "condensing-and-paraphrasing", "essay-writing"); },
  // §3's live half, synthesised (the list is empty today).
  "pending-topic-now-taught": (st) => { synthesisePending(st, "Expository Writing", 5); },
  "owner-topic-lost": (st) => { st.topics = st.topics.filter((t) => t !== "Expository Writing"); },
  "topic-double-counted": (st) => { st.pending.push({ topic: "Condensing And Paraphrasing", slice: 3, why: "x".repeat(60) }); },
  "pending-without-slice": (st) => { synthesisePending(st, "Expository Writing", 0); },
  "narrative-module-retitled": (st) => {
    const m = st.modules.find((x) => x.id === "narrative-descriptive-writing");
    if (!m) throw new Error("no narrative-descriptive-writing module");
    m.title = "Narrative Writing";
  },
  "narrative-lesson-carries-it": (st) => { lessonIn(st, "descriptive-writing").title = "Narrative and Descriptive Writing"; },
  // §4(d) — one control per module-carried entry, each aimed at its own assertion.
  "module-topic-half-emptied": (st) => {
    const e = st.byModule.find((x) => x.module === "narrative-descriptive-writing");
    if (!e) throw new Error("no module-carried entry for narrative-descriptive-writing");
    const h = e.halves.find((x) => x.label === "Descriptive");
    if (!h) throw new Error("no Descriptive half — the control has gone stale");
    h.lessons = [];
  },
  "module-topic-carrier-dropped": (st) => {
    const e = st.byModule.find((x) => x.module === "grammar-mechanics");
    if (!e) throw new Error("no module-carried entry for grammar-mechanics");
    const h = e.halves.find((x) => Array.isArray(x.lessons) && x.lessons.includes("punctuation-mastery"));
    if (!h) throw new Error("punctuation-mastery is not named as a carrier — the control has gone stale");
    h.lessons = h.lessons.filter((id) => id !== "punctuation-mastery");
  },
  "main-points-wrong-host": (st) => { st.taught.find((t) => t.topic === "Main Points Identification").lesson = "drafting-summary"; },
  "section6-invents-topic": (st) => { st.sectionPending.topics.push("Listening for Gist"); },
  "team-module-claims-owner-topic": (st) => { lessonIn(st, "synonyms-antonyms").title = "Language Use And Context"; },
  "section-module-title-drifts": (st) => {
    const m = st.modules.find((x) => x.id === "essay-writing");
    if (!m) throw new Error("no essay-writing module");
    m.title = "Essay Writing";
  },
};

// What each control must be caught BY — one ARRAY per control, every control pinned. A control
// that synthesises state trips more than one assertion at once, so "some failure appeared" is not
// proof that the assertion the control is FOR still checks anything.
export const RED_EXPECT = {
  // §2's by-name test — the lesson still exists and still sits in its module, so only the name fails.
  "condensing-title-renamed": ['"Condensing And Paraphrasing" is taught by name in the title of condensing-and-paraphrasing'],
  "condensing-lesson-removed": ["condensing-and-paraphrasing is a real lesson id in modules.json"],
  // §2's module-membership assertion — the name is intact, so only the module fails.
  "condensing-moved-module": ["condensing-and-paraphrasing sits in module summary-writing (found essay-writing)"],
  // §3's live half: a pending topic that becomes taught must move out of PENDING.
  "pending-topic-now-taught": ['"Expository Writing" is still untaught by name, so it stays PENDING'],
  "owner-topic-lost": ["the owner's list holds 8 topics (found 7)"],
  "topic-double-counted": ['"Condensing And Paraphrasing" is declared both TAUGHT and PENDING'],
  "pending-without-slice": ['pending "Expository Writing" names the slice that will teach it (found 0)'],
  // §4(a) the module-title assertion: the entry rests on that exact title.
  "narrative-module-retitled": ['the module title narrative-descriptive-writing is the owner\'s "Narrative And Descriptive Writing"'],
  // §4(c) the day a lesson carries the phrase, it must stop being module-carried.
  "narrative-lesson-carries-it": ['no lesson title in narrative-descriptive-writing claims "Narrative And Descriptive Writing" by name'],
  // §4(d) entry 1: both halves of the owner's phrase must be present.
  "module-topic-half-emptied": ['the "Descriptive" half of "Narrative And Descriptive Writing" names at least one lesson'],
  // §4(d) entry 2: every lesson in the module must be named as a carrier.
  "module-topic-carrier-dropped": ['every lesson in grammar-mechanics is named as a carrier of "Grammar, Mechanics and Language Use" (unnamed: punctuation-mastery)'],
  // §2's by-name test against a host that does not name the topic.
  "main-points-wrong-host": ['"Main Points Identification" is taught by name in the title of drafting-summary'],
  "section6-invents-topic": ["section 6's topic list is empty"],
  // §7's "a team module carries no owner topic" — the topic is invented into OUR module.
  "team-module-claims-owner-topic": ["no lesson in the team-added module vocabulary carries an owner topic"],
  "section-module-title-drifts": ['module essay-writing is titled "Expository and Argumentative Writing"'],
};

// ---------------------------------------------------------------------------------------------
/** Run one control against a fresh load. ok = caught, and caught by the assertion it names. */
function runControl(name) {
  const st = loadState();
  RED_CONTROLS[name](st);
  const { failures } = runChecks(st);
  const real = failures.filter((f) => !f.startsWith("\u0000"));
  if (!real.length) return { ok: false, real, why: "WAS NOT CAUGHT — the check is blind to it" };
  const expect = RED_EXPECT[name] || [];
  if (!expect.length) return { ok: false, real, why: "NO PINNED EXPECTATION — this control is not aimed at any assertion" };
  const missing = expect.filter((e) => !real.some((f) => f.includes(e)));
  if (missing.length)
    return { ok: false, real, why: `CAUGHT BY THE WRONG ASSERTION — no failure containing "${missing[0]}"` };
  return { ok: true, real: real.filter((f) => expect.some((e) => f.includes(e))) };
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
const { pass, failures } = runChecks(st);
for (const f of failures) console.log(f.startsWith("\u0000") ? `\n${f.slice(1)}` : "FAIL: " + f);
const realFailures = failures.filter((f) => !f.startsWith("\u0000")).length;
console.log(`\ncheck-english-a-coverage: ${pass} checks passed, ${realFailures} failed`
  + ` · ${TAUGHT.length} taught by name, ${TAUGHT_BY_MODULE.length} by module title,`
  + ` ${PENDING.length} pending (${PENDING.map((p) => `slice ${p.slice}`).join(", ") || "none"})`);

if (argv.includes("--no-red-control")) process.exit(realFailures ? 1 : 0);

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
process.exit(realFailures || bad ? 1 : 0);
