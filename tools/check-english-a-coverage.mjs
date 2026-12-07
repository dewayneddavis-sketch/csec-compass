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
//   1. the owner's list is exactly the 18 topics the audit judged and the owner authorised, and
//      every one of them is accounted for EXACTLY ONCE: in TAUGHT, in TAUGHT_BY_MODULE, in
//      TAUGHT_BY_BODY, or in PENDING. A topic that is dropped, invented, or declared two ways
//      goes red. This is the check that makes the list a list.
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
//   5. the owner's six sections, and the module that carries each. Every one of the six now has a
//      module of its own: Section 6 (Listening and Speaking) was the last to get one, in slice 9.
//   6. Section 6 is asserted as a section with a module, a VERBATIM title and its own five topics,
//      each carried inside that module and nowhere else. Before slice 9 this check asserted the
//      opposite — that the section had no module and no topics — so it is not weaker now that the
//      data exists to satisfy it: it asserts the module title, the lesson count, the one-lesson-per-
//      topic mapping and the absence of any carrier outside the module.
//   8. TAUGHT_BY_BODY — Section 1's five topics (owner-authorised 2026-12-05) and Section 6's five
//      (owner-authorised 2026-12-05, built in slice 9). Two of Section 1's five
//      cannot honestly be a lesson title: `writer-purpose-and-audience` and
//      `comparing-two-texts` already carry their own titles and their bodies do not change, and
//      the first and last of the five are titled with the head of the topic rather than the whole
//      phrase. For each entry the harness asserts that
//        (a) the named lesson exists, sits in the named module, and is ONE lesson;
//        (b) EVERY key — derived from the topic's own name, matched on the word stem, a key of
//            more than one word matched as a phrase — appears in that ONE lesson's own material
//            (title + objectives + concepts + content). A key buried in a lab item does not count;
//        (c) the topic's HEAD WORD appears in the lesson's title or its first paragraph, so the
//            topic is findable where a reader looks first.
//      The class reports three readings SEPARATELY and never blends them into the assertion:
//      taught-verbatim (the title carries every significant word of the topic), head-plus-keys
//      (the head is in the title or first paragraph and the body carries the rest, which COUNTS as
//      covered here) and homeless (no lesson carries the topic at all). Which rule is applied is
//      printed with them. The middle reading is deliberately NOT called "head word only": in the
//      Principles of Business harness "head-word-only" means the opposite — NOT covered — and two
//      harnesses using one phrase for two verdicts is how a reader stops trusting either.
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
  // Section 1 — Reading and Comprehension. Named by the lead and AUTHORISED BY THE OWNER on
  // 2026-12-05, each derived from a syllabus line (CXC 01/G/SYLL 25); recorded verbatim with its
  // syllabus line in /home/team/shared/english-a-target.md under "SECTION 1 TOPICS".
  "Fact, Opinion and Bias in a Passage",
  "Purpose and Audience: Informing, Persuading or Entertaining?",
  "Text Structures: Cause and Effect, Compare and Contrast, Problem and Solution",
  "Comparing Two Accounts of the Same Event",
  "Judging a Source: Credibility, Currency and Relevance",
  // Section 6 — Listening and Speaking. Named by the lead and AUTHORISED BY THE OWNER on
  // 2026-12-05, each derived from a syllabus line (CXC 01/G/SYLL 25) and recorded verbatim with
  // that line in /home/team/shared/english-a-target.md under "SECTION 6 TOPICS". Built in slice 9.
  "Listening Comprehension: Finding the Salient Points",
  "Note-Taking from What You Hear",
  "Tone, Register and Pausing in a Transcript",
  "Planning a Three-to-Five-Minute Oral Presentation",
  "The Oral Presentation Mark Scheme",
];

// The owner's list has 18 topics. Stated once, as a number, so that a topic silently dropped from
// OWNER_TOPICS above cannot pass by making the count agree with itself.
export const OWNER_TOPIC_COUNT = 18;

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

// Section 1's five topics, carried by ONE lesson's own material rather than by its title. `keys`
// is derived from the topic's own name (never invented), `head` is the noun the topic is named
// for. See check 8 for the rule these are held to and the three readings it reports.
export const TAUGHT_BY_BODY = [
  {
    topic: "Fact, Opinion and Bias in a Passage",
    lesson: "fact-and-opinion",
    module: "comprehension-analysis",
    head: "bias",
    keys: ["fact", "opinion", "bias"],
  },
  {
    topic: "Purpose and Audience: Informing, Persuading or Entertaining?",
    lesson: "writer-purpose-and-audience",
    module: "comprehension-analysis",
    head: "purpose",
    keys: ["purpose", "audience", "inform", "persuad", "entertain"],
  },
  {
    topic: "Text Structures: Cause and Effect, Compare and Contrast, Problem and Solution",
    lesson: "text-structures",
    module: "comprehension-analysis",
    head: "structure",
    keys: ["text structure", "cause", "effect", "compare", "contrast", "problem", "solution"],
  },
  {
    topic: "Comparing Two Accounts of the Same Event",
    lesson: "comparing-two-texts",
    module: "comprehension-analysis",
    head: "account",
    keys: ["compare", "account", "event"],
  },
  {
    topic: "Judging a Source: Credibility, Currency and Relevance",
    lesson: "judging-sources",
    module: "comprehension-analysis",
    head: "source",
    keys: ["source", "credibility", "currency", "relevance"],
  },
  // Section 6's five (slice 9). Each lesson's title IS the owner's topic name verbatim, so each of
  // these reads as "taught verbatim in a lesson title" — the keys and the head word are asserted
  // all the same, because a title alone is not a treatment and the next retitle must red.
  {
    topic: "Listening Comprehension: Finding the Salient Points",
    lesson: "listening-salient-points",
    module: "listening-speaking",
    head: "salient",
    keys: ["listening", "comprehension", "salient", "point"],
  },
  {
    topic: "Note-Taking from What You Hear",
    lesson: "note-taking-from-transcripts",
    module: "listening-speaking",
    head: "note",
    keys: ["note", "taking", "hear"],
  },
  {
    topic: "Tone, Register and Pausing in a Transcript",
    lesson: "tone-register-and-pausing",
    module: "listening-speaking",
    head: "tone",
    keys: ["tone", "register", "pausing", "transcript"],
  },
  {
    topic: "Planning a Three-to-Five-Minute Oral Presentation",
    lesson: "planning-an-oral-presentation",
    module: "listening-speaking",
    head: "planning",
    keys: ["planning", "three", "five", "minute", "oral", "presentation"],
  },
  {
    topic: "The Oral Presentation Mark Scheme",
    lesson: "oral-presentation-mark-scheme",
    module: "listening-speaking",
    head: "scheme",
    keys: ["oral", "presentation", "mark", "scheme"],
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
  { section: "Listening and Speaking", module: "listening-speaking", title: "Listening and Speaking", teamAddition: false },
];

// Section 6, declared once so that check 6 and the controls read the same five names. The topics
// are the owner's, verbatim; the module and its title are asserted, not assumed.
export const SECTION6 = {
  section: "Listening and Speaking",
  module: "listening-speaking",
  title: "Listening and Speaking",
  topics: [
    "Listening Comprehension: Finding the Salient Points",
    "Note-Taking from What You Hear",
    "Tone, Register and Pausing in a Transcript",
    "Planning a Three-to-Five-Minute Oral Presentation",
    "The Oral Presentation Mark Scheme",
  ],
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

/** A lesson's own material: what the lesson says, not what its lab renders. */
export const materialOf = (l) => [l.title, ...(l.objectives || []), ...(l.concepts || []), l.content || ""].join("\n");

/** The lesson's first paragraph — the second place a reader looks for the topic's head word. */
export const firstParagraphOf = (l) => String(l.content || "").split("\n\n")[0];

/** A key of more than one word is matched as a whole phrase in the folded material. */
export const phraseIn = (material, phrase) => fold(material).includes(fold(phrase));

/** True when this key is ABSENT from the lesson's own material. A phrase key is matched as a
 *  phrase; a single word on the word stem, exactly as titleCarries matches a title. */
export const keyMissing = (l, key) => {
  const material = materialOf(l);
  if (/\s/.test(key)) return !phraseIn(material, key);
  return !wordsOf(material).some((w) => wordMatch(key, w));
};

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
    byBody: TAUGHT_BY_BODY,
    sections: SECTIONS,
    section6: SECTION6,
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

  const note = (msg) => failures.push(String.fromCharCode(0) + msg); // printed, never counted as a failure
  const byId = Object.fromEntries(st.lessons.map((l) => [l.id, l]));
  const moduleById = Object.fromEntries(st.modules.map((m) => [m.id, m]));
  const moduleLessons = (id) => st.lessons.filter((l) => l.module === id).map((l) => l.id);
  const taughtTopics = st.taught.map((t) => t.topic);
  const pendingTopics = st.pending.map((p) => p.topic);
  const moduleTopics = st.byModule.map((e) => e.topic);
  const bodyTopics = st.byBody.map((e) => e.topic);

  // ---------------------------------------------------------------- 1. the list is the owner's
  section("1. the owner's 18 topics are all accounted for, exactly once each");
  check(st.topics.length === OWNER_TOPIC_COUNT,
    `the owner's list holds ${OWNER_TOPIC_COUNT} topics (found ${st.topics.length})`);
  for (const t of st.topics)
    check(taughtTopics.includes(t) || pendingTopics.includes(t) || moduleTopics.includes(t) || bodyTopics.includes(t),
      `owner topic "${t}" is declared TAUGHT, TAUGHT_BY_MODULE, TAUGHT_BY_BODY or PENDING — an owner topic cannot be unaccounted for`);
  for (const t of [...taughtTopics, ...pendingTopics, ...moduleTopics, ...bodyTopics])
    check(st.topics.includes(t),
      `"${t}" is one of the owner's own topics (never an invented or paraphrased topic name)`);
  // four ways to be taught, and a topic may take exactly one of them
  for (const t of taughtTopics)
    check(!pendingTopics.includes(t) && !moduleTopics.includes(t) && !bodyTopics.includes(t),
      `"${t}" is declared both TAUGHT and PENDING/module-carried/body-carried — it must be one or the other`);
  for (const t of pendingTopics)
    check(!moduleTopics.includes(t) && !bodyTopics.includes(t),
      `"${t}" is declared both PENDING and carried — a topic a lesson or a module carries is TAUGHT`);
  for (const t of moduleTopics)
    check(!bodyTopics.includes(t),
      `"${t}" is declared both module-carried and body-carried — it must be one or the other`);
  check(new Set(st.topics).size === st.topics.length, "no owner topic is listed twice");
  check(new Set(taughtTopics).size === taughtTopics.length, "no topic is declared TAUGHT twice");
  check(new Set(pendingTopics).size === pendingTopics.length, "no topic is declared PENDING twice");
  check(new Set(moduleTopics).size === moduleTopics.length, "no topic is declared module-carried twice");
  check(new Set(bodyTopics).size === bodyTopics.length, "no topic is declared body-carried twice");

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
    // Every one of the six now has a module. The old branch that excused a module-less section is
    // gone with Section 6's build, and its absence is asserted rather than left to silence.
    check(s.module !== null, `section "${s.section}" names the module that carries it (found none)`);
    if (s.module === null) continue;
    const m = moduleById[s.module];
    check(!!m, `section "${s.section}" names a real module (${s.module})`);
    check(!!m && fold(m.title) === fold(s.title),
      `module ${s.module} is titled "${s.title}" (found "${m && m.title}")`);
  }
  const named = st.sections.filter((s) => s.module !== null).map((s) => s.module);
  check(new Set(named).size === named.length, "no two owner sections claim the same module");

  // ---------------------------------------------------------------- 6. section 6 is its own module
  section("6. section 6 names its module and carries its five topics inside it, one per lesson");
  const s6 = st.section6;
  check(fold(s6.section) === "listening and speaking", `section 6 is "${s6.section}"`);
  check(Array.isArray(s6.topics) && s6.topics.length === 5,
    `section 6 has its five topics (found ${Array.isArray(s6.topics) ? s6.topics.length : "none"})`);
  for (const t of s6.topics)
    check(st.topics.includes(t),
      `section 6's topic "${t}" is one of the owner's ${OWNER_TOPIC_COUNT} topics (never an invented name)`);
  const m6 = moduleById[s6.module];
  check(!!m6, `section 6 names a real module (${s6.module})`);
  if (m6) {
    check(fold(m6.title) === fold(s6.title),
      `the Section 6 module ${s6.module} is titled "${s6.title}" (found "${m6.title}")`);
    const inModule6 = moduleLessons(s6.module);
    check(inModule6.length === s6.topics.length,
      `the Section 6 module holds one lesson per topic, ${s6.topics.length} (found ${inModule6.length})`);
    // one lesson per topic: every lesson in the module carries exactly one Section 6 topic...
    const carriers6 = st.byBody.filter((e) => e.module === s6.module).map((e) => e.lesson);
    check(new Set(carriers6).size === carriers6.length,
      `no lesson in ${s6.module} carries two of Section 6's topics (claimed: ${carriers6.join(", ") || "none"})`);
    const uncarried = inModule6.filter((id) => !carriers6.includes(id));
    check(uncarried.length === 0,
      `every lesson in ${s6.module} carries one of Section 6's topics (uncarried: ${uncarried.join(", ") || "none"})`);
    // ...and no lesson anywhere else carries one of them
    const outside = st.byBody.filter((e) => s6.topics.includes(e.topic) && e.module !== s6.module).map((e) => e.lesson);
    check(outside.length === 0,
      `no lesson outside ${s6.module} carries a Section 6 topic (found: ${outside.join(", ") || "none"})`);
  }
  // every Section 6 topic is carried by a lesson's own material, not merely listed as a topic
  const bodyCarried = s6.topics.filter((t) => bodyTopics.includes(t));
  check(bodyCarried.length === s6.topics.length,
    `every Section 6 topic is declared TAUGHT_BY_BODY (missing: ${s6.topics.filter((t) => !bodyTopics.includes(t)).join(", ") || "none"})`);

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

  // ---------------------------------------------------------------- 8. carried by a lesson's body
  section("8. every TAUGHT_BY_BODY topic is carried by ONE lesson's own material — its keys and its head word");
  const verbatim = [], headPlusKeys = [], homeless = [];
  for (const e of st.byBody) {
    const where = `"${e.topic}"`;
    check(st.topics.includes(e.topic), `body-carried ${where} is one of the owner's topics`);
    check(Array.isArray(e.keys) && e.keys.length >= 2,
      `body-carried ${where} lists the keys it is carried by (found ${JSON.stringify(e.keys)})`);
    const l = byId[e.lesson];
    check(!!l, `${e.lesson} is a real lesson id in modules.json (for ${where})`);
    if (!l) { homeless.push(e.topic); continue; }
    check(l.module === e.module, `${e.lesson} sits in module ${e.module} (found ${l.module})`);
    // (b) every key is in this ONE lesson's own material
    const missing = (e.keys || []).filter((k) => keyMissing(l, k));
    check(missing.length === 0,
      `every key of ${where} appears in the own material of ${e.lesson} (missing: ${missing.join(", ") || "none"})`);
    // (c) the head word is where a reader looks first
    const headHere = wordsOf(l.title + " " + firstParagraphOf(l)).some((w) => wordMatch(e.head, w));
    check(headHere,
      `the head word "${e.head}" of ${where} appears in the title or first paragraph of ${e.lesson}`);
    // the three readings, reported separately — never folded into the assertion above
    if (titleCarries(l.title, e.topic)) verbatim.push(e.topic);
    else if (headHere) headPlusKeys.push(e.topic);
    else homeless.push(e.topic);
  }
  check(verbatim.length + headPlusKeys.length + homeless.length === st.byBody.length,
    `the three readings partition the body-carried class — no topic is reported twice or dropped (found ${verbatim.length} + ${headPlusKeys.length} + ${homeless.length} for ${st.byBody.length})`);
  note(`TAUGHT_BY_BODY — the rule applied: every key appears in the ONE named lesson's own material`
    + ` (title + objectives + concepts + content), and the topic's head word appears in that lesson's`
    + ` title or first paragraph. The three readings below are reported SEPARATELY and are not the assertion.`);
  note(`  taught verbatim in a lesson title (${verbatim.length}): ${verbatim.join(" | ") || "none"}`);
  note(`  head word in the title or first paragraph, remaining keys in the body — COUNTS as covered`
    + ` (${headPlusKeys.length}): ${headPlusKeys.join(" | ") || "none"}`);
  note(`  homeless — no lesson carries the topic (${homeless.length}): ${homeless.join(" | ") || "none"}`);

  return { pass, failures };
}

// ---------------------------------------------------------------------------------------------
// red controls: each mutates the loaded state and MUST be caught by a pinned assertion
const lessonIn = (st, id) => st.lessons.find((l) => l.id === id) || null;
/** The last lesson Section 6's body-carried entries name — derived, so the control cannot expire. */
const section6LastLesson = () => {
  const entries = TAUGHT_BY_BODY.filter((e) => e.module === SECTION6.module);
  return entries.length ? entries[entries.length - 1].lesson : null;
};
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

/** Remove every word matching `key` from a piece of text (a phrase key is removed as a phrase). */
const stripWords = (text, key) => {
  const s = String(text == null ? "" : text);
  if (/\s/.test(key)) {
    const pattern = fold(key).replace(/[.*+?^${}()|[\]\\]/g, "\\export const RED_CONTROLS = {").replace(/ /g, "\\s+");
    return s.replace(new RegExp(pattern, "gi"), "");
  }
  return s.split(/(\s+)/).map((tok) => (wordsOf(tok).some((w) => wordMatch(key, w)) ? "" : tok)).join("");
};

/** Delete one key from a lesson's own material, in memory, and prove it is gone. */
const stripKey = (st, lessonId, key) => {
  const l = lessonIn(st, lessonId);
  if (!l) throw new Error(`no lesson ${lessonId}`);
  const before = materialOf(l);
  l.title = stripWords(l.title, key);
  l.objectives = (l.objectives || []).map((o) => stripWords(o, key));
  l.concepts = (l.concepts || []).map((c) => stripWords(c, key));
  l.content = stripWords(l.content, key);
  if (materialOf(l) === before) throw new Error(`"${key}" does not appear in ${lessonId} — the control has gone stale`);
  if (!keyMissing(l, key)) throw new Error(`"${key}" still matches ${lessonId} after the strip — the control proves nothing`);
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
  // §6 — an invented sixth topic for Section 6. It is not one of the owner's 18, so the entry that
  // says "never an invented name" must be the one that bites.
  "section6-invents-topic": (st) => { st.section6.topics.push("Listening for Gist"); },
  // §6 — the module title is the section's name verbatim; drift it and the title assertion bites.
  "section6-module-retitled": (st) => {
    const m = st.modules.find((x) => x.id === SECTION6.module);
    if (!m) throw new Error(`no ${SECTION6.module} module`);
    m.title = "Listening";
  },
  // §6 — one lesson per topic, and every lesson inside the module. Move one out and the
  // module-membership assertion in §8 must catch it.
  "section6-lesson-moved-out": (st) => {
    const last = section6LastLesson();
    if (!last) throw new Error("no Section 6 lesson to move — the control has gone stale");
    moveLesson(st, last, "grammar-mechanics");
  },
  "team-module-claims-owner-topic": (st) => { lessonIn(st, "synonyms-antonyms").title = "Language Use And Context"; },
  "section-module-title-drifts": (st) => {
    const m = st.modules.find((x) => x.id === "essay-writing");
    if (!m) throw new Error("no essay-writing module");
    m.title = "Essay Writing";
  },
  // §8 — one control per body-carried entry, each deleting ONE key from the lesson's own material
  // in memory. The control strips every occurrence of that key from the title, objectives,
  // concepts and content, then proves the key is gone: a strip that did not apply is BROKEN.
  "bias-key-dropped": (st) => stripKey(st, "fact-and-opinion", "bias"),
  "entertain-key-dropped": (st) => stripKey(st, "writer-purpose-and-audience", "entertain"),
  "text-structure-key-dropped": (st) => stripKey(st, "text-structures", "text structure"),
  "account-key-dropped": (st) => stripKey(st, "comparing-two-texts", "account"),
  "currency-key-dropped": (st) => stripKey(st, "judging-sources", "currency"),
  // §8(b) — one per Section 6 entry, each deleting ONE key from the lesson's own material.
  "salient-key-dropped": (st) => stripKey(st, "listening-salient-points", "salient"),
  "note-key-dropped": (st) => stripKey(st, "note-taking-from-transcripts", "note"),
  "register-key-dropped": (st) => stripKey(st, "tone-register-and-pausing", "register"),
  "presentation-key-dropped": (st) => stripKey(st, "planning-an-oral-presentation", "presentation"),
  "scheme-key-dropped": (st) => stripKey(st, "oral-presentation-mark-scheme", "scheme"),
  // §8(c) on its own: the head word removed from the title AND the first paragraph, while the
  // keys survive in the later paragraphs — so only the head assertion can catch it.
  "head-word-dropped": (st) => {
    const l = lessonIn(st, "judging-sources");
    if (!l) throw new Error("no judging-sources lesson");
    const head = (TAUGHT_BY_BODY.find((e) => e.lesson === "judging-sources") || {}).head;
    if (!head) throw new Error("no head word for judging-sources — the control has gone stale");
    const paras = String(l.content || "").split("\n\n");
    const title = stripWords(l.title, head);
    const first = stripWords(paras[0], head);
    if (title === l.title || first === paras[0]) throw new Error(`"${head}" is not in the title and first paragraph — the control has gone stale`);
    l.title = title;
    paras[0] = first;
    l.content = paras.join("\n\n");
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
  "owner-topic-lost": [`the owner's list holds ${OWNER_TOPIC_COUNT} topics (found ${OWNER_TOPIC_COUNT - 1})`],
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
  "section6-invents-topic": [`section 6's topic "Listening for Gist" is one of the owner's ${OWNER_TOPIC_COUNT} topics`],
  "section6-module-retitled": [`the Section 6 module ${SECTION6.module} is titled "${SECTION6.title}"`],
  "section6-lesson-moved-out": [`${section6LastLesson()} sits in module ${SECTION6.module} (found grammar-mechanics)`],
  // §7's "a team module carries no owner topic" — the topic is invented into OUR module.
  "team-module-claims-owner-topic": ["no lesson in the team-added module vocabulary carries an owner topic"],
  "section-module-title-drifts": ['module essay-writing is titled "Expository and Argumentative Writing"'],
  // §8(b) — one pin per entry, each naming the ONE key its control deletes.
  "bias-key-dropped": ['every key of "Fact, Opinion and Bias in a Passage" appears in the own material of fact-and-opinion (missing: bias)'],
  "entertain-key-dropped": ['every key of "Purpose and Audience: Informing, Persuading or Entertaining?" appears in the own material of writer-purpose-and-audience (missing: entertain)'],
  "text-structure-key-dropped": ['every key of "Text Structures: Cause and Effect, Compare and Contrast, Problem and Solution" appears in the own material of text-structures (missing: text structure)'],
  "account-key-dropped": ['every key of "Comparing Two Accounts of the Same Event" appears in the own material of comparing-two-texts (missing: account)'],
  "currency-key-dropped": ['every key of "Judging a Source: Credibility, Currency and Relevance" appears in the own material of judging-sources (missing: currency)'],
  // §8(b) — Section 6, one pin per entry. The strip removes every word on the key's stem, so the
  // pinned message names every key the strip took out, in the order the entry lists them.
  "salient-key-dropped": ['every key of "Listening Comprehension: Finding the Salient Points" appears in the own material of listening-salient-points (missing: salient)'],
  "note-key-dropped": ['every key of "Note-Taking from What You Hear" appears in the own material of note-taking-from-transcripts (missing: note, taking)'],
  "register-key-dropped": ['every key of "Tone, Register and Pausing in a Transcript" appears in the own material of tone-register-and-pausing (missing: register)'],
  "presentation-key-dropped": ['every key of "Planning a Three-to-Five-Minute Oral Presentation" appears in the own material of planning-an-oral-presentation (missing: presentation)'],
  "scheme-key-dropped": ['every key of "The Oral Presentation Mark Scheme" appears in the own material of oral-presentation-mark-scheme (missing: scheme)'],
  // §8(c) — the head word, and nothing else.
  "head-word-dropped": ['the head word "source" of "Judging a Source: Credibility, Currency and Relevance" appears in the title or first paragraph of judging-sources'],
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
console.log(`\ncheck-english-a-coverage: ${pass} checks passed, ${realFailures} failed · ${OWNER_TOPICS.length} owner topics`
  + ` · ${TAUGHT.length} taught by name, ${TAUGHT_BY_MODULE.length} by module title, ${TAUGHT_BY_BODY.length} by a lesson body,`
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
