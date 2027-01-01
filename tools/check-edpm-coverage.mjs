#!/usr/bin/env node
// Harness: EDPM coverage — the owner's 60 topics against the nine sections shipped in slice 1
// (the re-home), and the starting line every later slice has to move.
//
// Authority: /home/team/shared/edpm-target.md (the owner's own list, received 2026-12-19) and
// /home/team/shared/edpm-slice1-brief.md (the re-home table). The topics are NOT hand-typed here:
// they are derived by `tools/gen-edpm-topics.mjs` into `tools/data/edpm-topics.mjs`, and this
// harness reads that file. A count this harness prints is a count it computed.
//
// What it pins
//   1. the owner's list is 60 topics in 9 sections, with the owner's own per-section counts
//      (8·9·6·6·8·3·6·7·7) — re-derived, and compared against the numbers the brief records. A topic
//      added, dropped or double-counted in the derived data reds here. The double-count check is
//      separate from the total: a total can agree with itself while one topic sits in the list twice.
//   2. the shipped modules are the owner's nine sections: ids `edpm-sec-1` … `edpm-sec-9` in the
//      owner's order, titles title-cased from the owner's own Roman-numeral headings.
//   3. every one of the eighteen pre-slice lesson ids appears EXACTLY ONCE across the nine sections,
//      and sits in the section the re-home table names for it. A deleted lesson and a lesson moved
//      to the wrong section are two different defects and are caught by two different assertions.
//      The tree must hold exactly the ids on record (HOME + BUILT_AFTER_REHOME) and no invented one.
//   4. no owner topic is credited from a lesson of a section the owner's list does not put it in.
//      Every occurrence is read ONLY from the lessons of its own section — so "Presentation
//      Software", which the owner's list puts in BOTH Section III and Section IV, is credited in
//      Section 3 from edpm-l2-2 and in Section 4 from edpm-l5-2, never across. A title the owner's
//      list puts in one section may be credited in that section only.
//      **MEASURED, AND THE BRIEF'S LITERAL WORDING DOES NOT HOLD AS WRITTEN.** The brief says "no
//      topic credited to two lessons of different sections (so 'Presentation Software' in 3 and 4 is
//      never cross-credited)". At the base tree BOTH sections do carry that title from their own
//      lesson: edpm-l2-2 (section 3) says "presentation software for slides" and edpm-l5-2 (section
//      4) is the presentations lesson. The owner's own list puts the title in both sections, so
//      "never in two sections" cannot be the rule; the assertion is the honest one: a title is
//      credited in a section only where the owner's list puts it, and where it is listed in two
//      sections each section credits it from a lesson of its own.
//   5. the sections holding NO lesson are exactly the declared-empty set, asserted in both
//      directions. Section 6 (Specialised Document Preparation) shipped empty from the re-home
//      until slice 4 (2026-12-29) built its three lessons, and the pin is now EMPTY: all nine
//      sections hold lessons. The assertion still bites both ways — a section that goes empty
//      without being declared reds, and a declared-empty section that holds a lesson reds.
//   6. the set of lessons carrying ZERO of their section's owner topics is PINNED, asserted in both
//      directions, and cannot grow — a slice that lets one more lesson go idle reds, and one that
//      fixes a lesson reds until the pin shrinks in that PR. There is no waiver list: nothing is
//      excused from an assertion, the number is simply locked. For the same reason the set of
//      SECTIONS that hold lessons yet carry none of their own owner topics by name is pinned too
//      (sections 7 and 9 at the base: edpm-l5-3 and edpm-l1-1 are each their section's only lesson
//      and carry none by name). It is asserted in both directions and can only shrink. SLICE 4
//      (2026-12-29) taught Section 7's six topics from six new lessons, so the pin is edpm-sec-9
//      alone.
//   7. `metadata.json`'s `estimatedModules` equals the number of modules actually shipped. Nothing
//      reads that field, which is exactly why it drifted to 6 while six modules became nine.
//   8. the set of topics taught by name today is EXACTLY the pinned starting line. Both directions
//      are asserted: a lesson edit that drops a word reds as a LOSS, and a slice that covers a new
//      topic reds as a GAIN until the pin is updated in the same PR. This is the number slice 2
//      starts from, so it must not be able to drift quietly.
//   9. slice 2's own record: every lesson built after the re-home (BUILT_FOR_TOPIC) must be the
//      carrier of the ONE owner topic it was built for, and no built lesson may be the carrier of a
//      topic the table does not declare; every head-word-only topic slice 2 DEEPENED (DEEPENED_BY)
//      must still be credited to the pre-slice lesson named as its carrier. The taught-by-name pin
//      moving is not enough on its own — a topic could be gained by some other lesson while the one
//      built for it taught nothing.
//
// The readings, reported per section and never blended
//   * taught-by-name — THE ASSERTION. Every significant word of the owner's topic name appears in
//     the same lesson of that section ("Envelopes and Labels" is carried by a lesson that says
//     both *envelopes* and *labels*). The whole name as one contiguous string is too brittle for
//     compound names; the head word alone is too loose.
//   * taught-verbatim — the full owner name appears as one string. Reported, never the assertion.
//   * head-word-only — only the topic's HEAD word (its last significant word) appears. Reported,
//     labelled, and NOT counted as covered.
//   * homeless — the lesson carries none of the topic's words. For a homeless topic the report also
//     says when all its words appear in a lesson of ANOTHER section — never counted, because a
//     topic may be credited only from a lesson inside its own section, but named so the slice-2
//     worklist shows the cross-section cases instead of burying them.
//   Word matching is on the stem, with British/American spelling folded (our/ise/yse), so the
//   owner's "Specialized Document Formatting" matches our "specialised" and "Organization" matches
//   "organisation".
//
// Per topic it also prints WHICH lesson carries it, and whether that lesson was built for the topic
// or is a pre-existing multi-topic lesson the topic rides on. At slice 1 every carrier is one of the
// eighteen pre-existing lessons.
//
// Usage
//   node tools/check-edpm-coverage.mjs                       # the real check AND every red control
//   node tools/check-edpm-coverage.mjs --red-control <name>  # one red control, on its own
//   node tools/check-edpm-coverage.mjs --no-red-control      # the real check only (the one opt-out)
//
// Red controls run on the bare path, because the suite (tools/check-all.sh) passes no arguments and
// a guard that only runs behind a flag is not a guard. Each one mutates the loaded state in memory
// and must be caught BY the assertion it exists for: RED_EXPECT pins the message, because "something
// failed" proves nothing about the branch the control is aimed at. Every control derives the value
// it mutates from the data, so a control cannot expire into testing nothing; a mutation that does
// not apply reports BROKEN. Nothing is written to disk. One exit code covers both halves.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SECTIONS as DERIVED_SECTIONS, TOTAL as DERIVED_TOTAL } from "./data/edpm-topics.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const SUBJECT = "edpm";
const MODULES = `content/${SUBJECT}/modules.json`;
const METADATA = `content/${SUBJECT}/metadata.json`;

// ---------------------------------------------------------------------------------------------
// The numbers the brief records, re-derived from the data file above. If the target file changes,
// this harness goes red until the pin is re-derived — it never quotes a count it did not compute.
export const EXPECTED_TOTAL = 60;
export const EXPECTED_PER_SECTION = { 1: 8, 2: 9, 3: 6, 4: 6, 5: 8, 6: 3, 7: 6, 8: 7, 9: 7 };

// The eighteen lesson ids that existed before the re-home, and the section each one now lives in
// (the lead-adopted re-home table of 2026-12-28). Lesson ids are identity: none of these is renamed,
// re-keyed or split by the re-home, and this table is how that is asserted rather than assumed.
// Section 6 shipped with no lesson at all, which was the honest result and not a gap to paper over.
export const HOME = {
  "edpm-l2-1": 1, "edpm-l6-3": 1,
  "edpm-l2-3": 2,
  "edpm-l2-2": 3, "edpm-l4-1": 3,
  "edpm-l3-1": 4, "edpm-l3-3": 4, "edpm-l4-2": 4, "edpm-l4-3": 4, "edpm-l5-1": 4, "edpm-l5-2": 4,
  "edpm-l3-2": 5, "edpm-l6-1": 5, "edpm-l6-2": 5,
  "edpm-l5-3": 7,
  "edpm-l1-2": 8, "edpm-l1-3": 8,
  "edpm-l1-1": 9,
};

// The lesson ids BUILT after the re-home, and the section each one was built for. These are new
// identity — one lesson built for one owner topic — so they are not added to HOME, which stays the
// pre-slice eighteen. Check 3 asserts over HOME and this table together, in both directions, so an
// invented id or a lesson sitting in the wrong section still fails; the report reads this table to
// say which topics have a lesson built for them rather than riding on a pre-slice multi-topic one.
// Slice 2 (2026-12-28) built eight: three in Section 1 (edpm-s1-1 … edpm-s1-3) and five in
// Section 2 (edpm-s2-1 … edpm-s2-5). Each was appended at the END of its section's lessons array;
// none of the eighteen pre-slice ids was renamed, re-keyed or split.
// Slice 3 (2026-12-29) built nine more: three in Section 4 (edpm-s4-1 … edpm-s4-3) closing it at
// 6/6, and six in Section 5 (edpm-s5-1 … edpm-s5-6) closing it at 8/8. Same rule: each appended at
// the END of its section's lessons array, no existing id renamed, re-keyed or split.
// Slice 4 (2026-12-29) built nine more: three in Section 6 (edpm-s6-1 … edpm-s6-3), which held no
// lesson before and closes at 3/3, and six in Section 7 (edpm-s7-1 … edpm-s7-6), closing it at 6/6.
// Same rule: each appended at the END of its section's lessons array, no existing id renamed,
// re-keyed or split.
export const BUILT_AFTER_REHOME = {
  "edpm-s1-1": 1, "edpm-s1-2": 1, "edpm-s1-3": 1,
  "edpm-s2-1": 2, "edpm-s2-2": 2, "edpm-s2-3": 2, "edpm-s2-4": 2, "edpm-s2-5": 2,
  "edpm-s4-1": 4, "edpm-s4-2": 4, "edpm-s4-3": 4,
  "edpm-s5-1": 5, "edpm-s5-2": 5, "edpm-s5-3": 5, "edpm-s5-4": 5, "edpm-s5-5": 5, "edpm-s5-6": 5,
  "edpm-s6-1": 6, "edpm-s6-2": 6, "edpm-s6-3": 6,
  "edpm-s7-1": 7, "edpm-s7-2": 7, "edpm-s7-3": 7, "edpm-s7-4": 7, "edpm-s7-5": 7, "edpm-s7-6": 7,
};

// Slice 3's built lessons, pinned as their own list so the red controls that aim at THIS slice's
// work can derive their target and cannot drift onto slice 2's ids when slice 4 adds more.
export const SLICE3_BUILT = [
  "edpm-s4-1", "edpm-s4-2", "edpm-s4-3",
  "edpm-s5-1", "edpm-s5-2", "edpm-s5-3", "edpm-s5-4", "edpm-s5-5", "edpm-s5-6",
];

// Slice 4's built lessons, pinned as their own list so the red controls that aim at THIS slice's
// work derive their target from it and cannot drift onto an earlier slice's ids.
export const SLICE4_BUILT = [
  "edpm-s6-1", "edpm-s6-2", "edpm-s6-3",
  "edpm-s7-1", "edpm-s7-2", "edpm-s7-3", "edpm-s7-4", "edpm-s7-5", "edpm-s7-6",
];

// The ONE owner topic each built lesson was built for (owner ruling 2026-12-04: one lesson per
// examinable topic). Checked below in BOTH directions: the lesson must be the carrier of its topic,
// and no built lesson may be the carrier of a different owner topic instead. Without this a lesson
// could exist, sit in the right section, and teach something else while the taught-by-name pin was
// moved to cover a topic that rides on a pre-existing lesson.
export const BUILT_FOR_TOPIC = {
  "edpm-s1-1": "Computer Usage Advantages and Disadvantages",
  "edpm-s1-2": "Storage Media and Applications",
  "edpm-s1-3": "Computer Software",
  "edpm-s2-1": "Posture at the Computer",
  "edpm-s2-2": "Special Keys Mastery",
  "edpm-s2-3": "Manuscript Signs",
  "edpm-s2-4": "Typescript Preparation Rules",
  "edpm-s2-5": "Typing Proficiency",
  "edpm-s4-1": "Document Editing Techniques",
  "edpm-s4-2": "Document Tabulation and Data Functions",
  "edpm-s4-3": "Document Integration and Mail Merge",
  "edpm-s5-1": "Paper Sizes and Orientation",
  "edpm-s5-2": "Types and Selection of Stationery",
  "edpm-s5-3": "Letter Styles and Production",
  "edpm-s5-4": "Correspondence from Skeleton Notes",
  "edpm-s5-5": "Memoranda Styles and Production",
  "edpm-s5-6": "Graphic Integration",
  "edpm-s6-1": "Document Displays",
  "edpm-s6-2": "Specialized Document Formatting",
  "edpm-s6-3": "Document Templates",
  "edpm-s7-1": "Types of Electronic Communication",
  "edpm-s7-2": "E-mail Features",
  "edpm-s7-3": "Advantages and Disadvantages",
  "edpm-s7-4": "Emerging Communication Technologies",
  "edpm-s7-5": "E-mail File Organization",
  "edpm-s7-6": "Communication Media Selection Factors",
};

// Slice 3's two Section 2 deepenings: topics whose thin credit the gate found on slice 2, now
// taught in full in a passage added to the named lesson. This is NOT the DEEPENED_BY table, which
// pins the CARRIER of a topic; the carrier of both titles is still edpm-l2-3 by the harness's
// first-match rule, and this pins that the lesson the passage was added to really does carry the
// topic by name — so the passage cannot be deleted while the title stays taught from elsewhere.
export const SLICE3_DEEPENED = {
  "Types of Headings": "edpm-s2-4",
  "Spacing and Punctuation": "edpm-s2-4",
};

// The head-word-only topics of slice 1 that slice 2 DEEPENED rather than gave a second lesson to
// (the HSB ruling): the topic's missing substance was added to the body of the pre-slice lesson
// that already held its head word, so no new lesson id was created for it. Each entry is
// [topic, carrier lesson id]; the check asserts the named carrier is still the lesson the harness
// credits, so a deepening that drifts onto another lesson — or loses its words — reds.
export const DEEPENED_BY = {
  "Caring for Computers and Peripherals": "edpm-l2-1",
  "Health and Safety Factors": "edpm-l2-1",
  "Professional Language Skills": "edpm-l2-3",
};

// The sections that hold NO lesson, pinned as a SET and asserted in both directions (see point 5).
// Section 6 Specialised Document Preparation shipped empty from the re-home — its three owner
// topics were taught from Section 4 lessons, and a topic may be credited only from a lesson inside
// its own section — until SLICE 4 (2026-12-29) built its three lessons and closed it at 3/3. The
// pin is now EMPTY: all nine sections hold lessons, and the assertion still bites both ways.
export const EMPTY_SECTIONS_PIN = [];

// The lessons that carry ZERO of their section's owner topics, pinned as a SET (see point 6).
// This is not a waiver list: nothing here is excused from an assertion. The set is asserted in both
// directions, so it can only shrink, and shrinking it is the whole point of the slices that follow.
// MEASURED at the base (slice 1): eight of the eighteen lessons carry none by name. The brief
// expected edpm-l6-1 and edpm-l6-2 to be idle; measured, edpm-l6-2 is idle and edpm-l6-1 is NOT —
// it says "Labels, envelopes and address lists are prepared and printed for despatch", which is
// the owner's "Envelopes and Labels" taught by name, so the pin is exactly what the harness reports.
//
// SLICE 3 (2026-12-29): measured UNCHANGED at eight. Each of the nine new lessons is the carrier
// of its own topic, so none is idle; edpm-l3-3, edpm-l4-2 and edpm-l4-3 (Section 4) and edpm-l6-2
// (Section 5) still carry none of their section's owner topics by name — the brief allowed them to
// stay idle and the measurement agrees. The pin did not move, so no entry was removed.
//
// SLICE 4 (2026-12-29): measured UNCHANGED at eight. Each of the nine new lessons is the carrier of
// its own topic, so none is idle, and edpm-l5-3 stays idle: the head-word credits it held for three
// Section 7 topics are now carried by name from the lessons built for them, and the two trims (its
// email paragraph, edpm-l3-1's templates sentence) only took words away. No entry was removed.
export const ZERO_BY_NAME_PIN = [
  "edpm-l1-1", // The Office, its Functions and Organisation — section 9 Ethics, no owner topic named
  "edpm-l3-3", // Tables, Graphics and Presenting Information — section 4
  "edpm-l4-1", // Spreadsheet Fundamentals — section 3
  "edpm-l4-2", // Formulas, Functions and Charts — section 4
  "edpm-l4-3", // Spreadsheets in Business Documents — section 4
  "edpm-l5-3", // Electronic Communication, the Internet and Security — section 7, its only lesson
  "edpm-l6-2", // Mail Handling, Reception and Telephone Duties — section 5, no owner topic
  "edpm-l6-3", // Health, Safety, Security and the Environment in the Office — section 1
];

// The sections that HOLD lessons yet carry none of their own owner topics by name, pinned as a SET
// and asserted in both directions (see point 6). Sections 7 and 9 at the base: each holds one
// lesson (edpm-l5-3, edpm-l1-1) and neither carries a topic of its section by name. The slice that
// teaches them removes the entry in that PR.
// SLICE 3 (2026-12-29): measured UNCHANGED. Sections 4 and 5 were not silent before this slice
// (each already carried two topics by name) and both now carry every topic of their section; 7 and
// 9 are still the only silent sections, so the pin did not move.
//
// SLICE 4 (2026-12-29): Section 7 closed at 6/6 from six built lessons and is no longer silent, so
// the pin is edpm-sec-9 alone — its one lesson, edpm-l1-1, carries none of Section 9's owner topics
// by name. Section 6 holds lessons for the first time and carries all three of its topics.
export const ZERO_SECTION_PIN = ["edpm-sec-9"];

// The taught-by-name pin: the owner topics carried by name today. Pinned as a SET, not a count — a
// count cannot tell a lost topic from a gained one, and this pin must fail loudly in both
// directions. Filled from this harness's own first run; updated by the slice that moves a number,
// never by hand-editing the matcher.
//
// SLICE 1 (the re-home): 19 occurrences across the nine sections, 18 distinct titles —
// "Presentation Software" is listed in Sections III and IV and carried in both.
//
// SLICE 2 (2026-12-28): 30 occurrences, 29 distinct titles. Section 1 closed at 8/8 and Section 2
// at 9/9. Eleven titles were gained and none lost. Section 1: three from built lessons (Computer
// Usage Advantages and Disadvantages; Storage Media and Applications; Computer Software) and two
// from the deepened carrier edpm-l2-1 (Caring for Computers and Peripherals; Health and Safety
// Factors). Section 2: five from built lessons (Posture at the Computer; Special Keys Mastery;
// Manuscript Signs; Typescript Preparation Rules; Typing Proficiency) and one from the deepened
// carrier edpm-l2-3 (Professional Language Skills).
//
// SLICE 3 (2026-12-29): 39 occurrences, 38 distinct titles — nine titles gained, none lost.
// Section 4 closed at 6/6 (Document Editing Techniques; Document Tabulation and Data Functions;
// Document Integration and Mail Merge) and Section 5 at 8/8 (Paper Sizes and Orientation; Types and
// Selection of Stationery; Letter Styles and Production; Correspondence from Skeleton Notes;
// Memoranda Styles and Production; Graphic Integration), each from the lesson built for it. The
// occurrence count is one more than the distinct count because the owner's list puts "Presentation
// Software" in both Section III and Section IV and each section carries it from its own lesson.
//
// SLICE 4 (2026-12-29): 48 occurrences, 47 distinct titles — nine titles gained, none lost.
// Section 6 closed at 3/3 (Document Displays; Specialized Document Formatting; Document Templates)
// and Section 7 at 6/6 (Types of Electronic Communication; E-mail Features; Advantages and
// Disadvantages; Emerging Communication Technologies; E-mail File Organization; Communication Media
// Selection Factors), each from the lesson built for it. The occurrence count is one more than the
// distinct count for the same reason as before: "Presentation Software" is carried in two sections.
export const TAUGHT_BY_NAME_PIN = [
  "Advantages and Disadvantages",
  "Application Software Types",
  "Caring for Computers and Peripherals",
  "Communication Media Selection Factors",
  "Computer Software",
  "Computer Usage Advantages and Disadvantages",
  "Correspondence from Skeleton Notes",
  "Database Creation and Queries",
  "Database Management Systems",
  "Document Displays",
  "Document Editing Techniques",
  "Document Formatting Features",
  "Document Integration and Mail Merge",
  "Document Tabulation and Data Functions",
  "Document Templates",
  "E-mail Features",
  "E-mail File Organization",
  "Emerging Communication Technologies",
  "Envelopes and Labels",
  "File Security",
  "Filing Systems",
  "Graphic Integration",
  "Health and Safety Factors",
  "Input Devices",
  "Keyboarding Techniques",
  "Letter Styles and Production",
  "Manuscript Signs",
  "Meeting Document Preparation",
  "Memoranda Styles and Production",
  "Output Devices",
  "Paper Sizes and Orientation",
  "Posture at the Computer",
  "Presentation Software",
  "Professional Language Skills",
  "Software Selection",
  "Spacing and Punctuation",
  "Special Keys Mastery",
  "Specialized Document Formatting",
  "Spreadsheets",
  "Storage Media and Applications",
  "The Computer",
  "Types and Selection of Stationery",
  "Types of Electronic Communication",
  "Types of Headings",
  "Typescript Preparation Rules",
  "Typing Proficiency",
  "Word Processors",
];

// ---------------------------------------------------------------------------------------------
// word matching
const STOP = new Set(["and", "or", "of", "the", "in", "a", "an", "for", "to", "on", "at", "by", "with", "its"]);

/** Case, accent and British/American spelling folded, so one word cannot be two. */
const fold = (s) =>
  String(s == null ? "" : s)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/isation\b/g, "ization")
    .replace(/ising\b/g, "izing")
    .replace(/ised\b/g, "ized")
    .replace(/ise\b/g, "ize")
    .replace(/yse\b/g, "yze")
    .replace(/our\b/g, "or");

const words = (s) => fold(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1);

/** The stem of a word, so "templates"/"template" and "formatting"/"format" are one word. */
const stem = (w) => {
  let s = w;
  for (let i = 0; i < 3; i += 1) {
    if (s.length > 5 && s.endsWith("ies")) s = `${s.slice(0, -3)}y`;
    else if (s.length > 5 && s.endsWith("ing")) s = s.slice(0, -3);
    else if (s.length > 5 && s.endsWith("ion")) s = s.slice(0, -3);
    else if (s.length > 4 && s.endsWith("ed")) s = s.slice(0, -2);
    else if (s.length > 4 && s.endsWith("es")) s = s.slice(0, -2);
    else if (s.length > 3 && s.endsWith("s") && !s.endsWith("ss")) s = s.slice(0, -1);
    else break;
  }
  return s;
};

/** Two stems name the same word: equal, or one a prefix of the other with at least four letters. */
const sameWord = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a)));

/** The owner's significant words for a topic — its keys, deduplicated. */
const keysOf = (topic) => [...new Set(words(topic).filter((w) => !STOP.has(w)).map(stem))];
/** The head word: the topic's last significant word. */
const headOf = (topic) => keysOf(topic)[keysOf(topic).length - 1];

/** A lesson's own teaching material. The lab is NOT read: a word in an activity is not a lesson. */
const materialOf = (lesson) =>
  [lesson.title, ...(lesson.objectives || []), ...(lesson.concepts || []), lesson.content].join("\n");

/** Which of a topic's keys appear in a piece of text. */
const keysPresent = (text, keys) => {
  const toks = words(text).map(stem);
  return keys.filter((k) => toks.some((t) => sameWord(k, t)));
};

/** Verbatim: the owner's name appears as one contiguous string, whitespace-insensitive. */
const carriesVerbatim = (text, topic) => fold(text).replace(/\s+/g, " ").includes(fold(topic).replace(/\s+/g, " "));

// ---------------------------------------------------------------------------------------------
/** Where the OWNER'S OWN LIST puts each topic title — the authority for the cross-section rule.
 *  Built from the derived data file, never from the mutable state, so a red control that adds a
 *  topic to a section cannot also widen the rule it is being tested against. */
const OWNER_SECTIONS_BY_TITLE = (() => {
  const m = new Map();
  for (const s of DERIVED_SECTIONS) {
    for (const t of s.topics) {
      if (!m.has(t)) m.set(t, new Set());
      m.get(t).add(s.n);
    }
  }
  return m;
})();

const clone = (o) => JSON.parse(JSON.stringify(o));

function loadState() {
  const modules = JSON.parse(read(MODULES));
  const meta = JSON.parse(read(METADATA));
  return {
    sections: clone(DERIVED_SECTIONS),
    total: DERIVED_TOTAL,
    modules,
    meta,
    emptyPin: [...EMPTY_SECTIONS_PIN],
    zeroPin: [...ZERO_BY_NAME_PIN],
    zeroSectionPin: [...ZERO_SECTION_PIN],
    pin: [...TAUGHT_BY_NAME_PIN],
  };
}

const lessonsOf = (mod) => (mod && Array.isArray(mod.lessons) ? mod.lessons : []);
const allLessons = (st) => st.modules.flatMap((m) => lessonsOf(m).map((l) => ({ moduleId: m.id, lesson: l })));
const RECORD = { ...HOME, ...BUILT_AFTER_REHOME };

/** The full reading of the shipped tree: per section, per topic, which lesson carries what. */
function analyse(st) {
  const rows = []; // one per owner topic
  const perSection = st.sections.map((s) => {
    const mod = st.modules.find((m) => m.id === s.id) || null;
    const lessons = lessonsOf(mod);
    const others = st.sections.filter((x) => x.id !== s.id)
      .map((x) => ({ section: x, lessons: lessonsOf(st.modules.find((m) => m.id === x.id)) }));
    const section = { section: s, module: mod, lessons, counts: { name: 0, verbatim: 0, head: 0, homeless: 0 } };
    for (const title of s.topics) {
      const keys = keysOf(title);
      const head = headOf(title);
      const carriers = [];
      const verbatimIn = [];
      const headIn = [];
      for (const lesson of lessons) {
        const text = materialOf(lesson);
        const present = keysPresent(text, keys);
        if (present.length === keys.length) carriers.push(lesson);
        if (carriesVerbatim(text, title)) verbatimIn.push(lesson.id);
        if (keysPresent(text, [head]).length === 1) headIn.push(lesson.id);
      }
      const carrier = carriers[0] || null;
      // Taught elsewhere: credited by a lesson of ANOTHER section while nothing in its own does.
      // Reported only — never counted as coverage, because a topic may be credited only from a
      // lesson inside its own section.
      let elsewhere = null;
      if (!carrier) {
        for (const o of others) {
          for (const lesson of o.lessons) {
            if (keysPresent(materialOf(lesson), keys).length === keys.length) {
              elsewhere = { lessonId: lesson.id, sectionId: o.section.id, sectionN: o.section.n };
              break;
            }
          }
          if (elsewhere) break;
        }
      }
      const reading = carrier
        ? "taught-by-name"
        : headIn.length
          ? "head-word-only"
          : "homeless";
      if (reading === "taught-by-name") section.counts.name += 1;
      else if (reading === "head-word-only") section.counts.head += 1;
      else section.counts.homeless += 1;
      if (verbatimIn.length) section.counts.verbatim += 1;
      rows.push({
        section: s.n,
        sectionId: s.id,
        title,
        keys,
        head,
        reading,
        carrier: carrier ? carrier.id : null,
        alsoCarried: carriers.slice(1).map((l) => l.id),
        verbatimIn,
        headIn,
        elsewhere,
        ridesOn: carrier && HOME[carrier.id] != null ? carrier.id : null,
        builtFor: carrier ? HOME[carrier.id] == null : false,
      });
    }
    return section;
  });
  return { rows, perSection };
}

// ---------------------------------------------------------------------------------------------
function runChecks(st) {
  const failures = [];
  const note = (s) => failures.push(`\u0000${s}`);
  let pass = 0;
  const ok = (cond, msg) => { pass += 1; if (!cond) failures.push(msg); return cond; };

  // 1 — the owner's list, re-derived, and the double-count separated from the total.
  ok(st.total === EXPECTED_TOTAL, `the owner's list derives ${EXPECTED_TOTAL} topics (found ${st.total})`);
  const summed = st.sections.reduce((a, s) => a + s.topics.length, 0);
  ok(summed === st.total, `the sections account for every one of the ${st.total} topics exactly once (they sum to ${summed})`);
  const seen = new Map();
  let dupes = 0;
  for (const s of st.sections) {
    for (const t of s.topics) {
      const k = `${s.n}::${t}`;
      if (seen.has(k)) dupes += 1;
      seen.set(k, true);
    }
  }
  ok(dupes === 0, `no topic is listed twice inside one section (found ${dupes} duplicate entries)`);
  ok(st.sections.length === Object.keys(EXPECTED_PER_SECTION).length,
    `the owner's list has ${Object.keys(EXPECTED_PER_SECTION).length} sections (found ${st.sections.length})`);
  for (const s of st.sections) {
    ok(s.topics.length === EXPECTED_PER_SECTION[s.n],
      `section ${s.n} holds ${EXPECTED_PER_SECTION[s.n]} owner topics (found ${s.topics.length})`);
  }

  // 2 — the shipped modules ARE the owner's nine sections.
  ok(st.modules.length === st.sections.length,
    `the subject ships ${st.sections.length} modules — the owner's sections (found ${st.modules.length})`);
  for (const s of st.sections) {
    const mod = st.modules.find((m) => m.id === s.id);
    ok(!!mod, `module ${s.id} exists — section ${s.n} of the owner's list`);
    if (!mod) continue;
    ok(mod.title === s.title, `module ${s.id} is titled "${s.title}" — the owner's heading (found "${mod.title}")`);
  }
  ok(st.modules.every((m, i) => m.id === `edpm-sec-${i + 1}`),
    `the modules ship in the owner's order as edpm-sec-1 … edpm-sec-${st.sections.length} (found ${st.modules.map((m) => m.id).join(", ")})`);

  // 3 — eighteen lesson ids, each exactly once, each in its re-home home.
  const seenIds = new Map();
  for (const { moduleId, lesson } of allLessons(st)) {
    const list = seenIds.get(lesson.id) || [];
    list.push(moduleId);
    seenIds.set(lesson.id, list);
  }
  for (const [id, section] of Object.entries(RECORD)) {
    const where = seenIds.get(id) || [];
    ok(where.length === 1, `${id} appears exactly once across the nine sections (found ${where.length}: ${where.join(", ") || "nowhere"})`);
    if (where.length !== 1) continue;
    ok(where[0] === `edpm-sec-${section}`, `${id} sits in edpm-sec-${section} — ${id in HOME ? "the re-home table's home for it" : "the section it was built for"} (found ${where[0]})`);
  }
  ok(seenIds.size === Object.keys(RECORD).length,
    `the tree holds exactly the ${Object.keys(RECORD).length} lesson ids on record`
    + ` (${Object.keys(HOME).length} pre-slice + ${Object.keys(BUILT_AFTER_REHOME).length} built since) and no invented one`
    + ` (found ${seenIds.size}: ${[...seenIds.keys()].filter((k) => !(k in RECORD)).join(", ") || "none invented"})`);

  // 4 — no owner topic credited from a section the owner's list does not put it in. A title listed
  // in two sections ("Presentation Software" in III and IV) may be credited in both, each from a
  // lesson of its own section; a title listed in one section may be credited there only.
  const { rows, perSection } = analyse(st);
  const byTopic = new Map();
  for (const r of rows) {
    if (!r.carrier) continue;
    const list = byTopic.get(r.title) || [];
    list.push(r.section);
    byTopic.set(r.title, list);
  }
  for (const [title, secs] of byTopic) {
    const distinct = [...new Set(secs)].sort((a, b) => a - b);
    const owned = [...(OWNER_SECTIONS_BY_TITLE.get(title) || [])].sort((a, b) => a - b);
    const outside = distinct.filter((n) => !owned.includes(n));
    ok(outside.length === 0,
      `"${title}" is credited only in the section(s) the owner's list puts it in — credited in section(s) ${distinct.join(", ")};`
      + ` the owner's list puts it in ${owned.join(", ") || "none"}`);
  }

  // 4b — each lesson built after the re-home is the carrier of the ONE owner topic it was built
  // for, and each deepened carrier still carries the topic slice 2 added to its body. Asserted in
  // both directions: a built lesson must carry its declared topic, no built lesson may be the
  // carrier of an undeclared topic instead, and a deepened topic must still be credited to the
  // lesson named in DEEPENED_BY.
  ok(Object.keys(BUILT_FOR_TOPIC).length === Object.keys(BUILT_AFTER_REHOME).length
    && Object.keys(BUILT_FOR_TOPIC).every((id) => id in BUILT_AFTER_REHOME),
    `every built lesson is declared against the one owner topic it was built for`
    + ` (${Object.keys(BUILT_FOR_TOPIC).length} topics declared for ${Object.keys(BUILT_AFTER_REHOME).length} built lessons)`);
  for (const [id, topic] of Object.entries(BUILT_FOR_TOPIC)) {
    const r = rows.find((x) => x.title === topic);
    ok(!!r, `built lesson ${id} was built for owner topic "${topic}", which is in the owner's list`);
    if (!r) continue;
    ok(r.carrier === id, `built lesson ${id} is the carrier of "${topic}" (found ${r.carrier || "no carrier"})`);
    ok(r.sectionId === `edpm-sec-${BUILT_AFTER_REHOME[id]}`,
      `built lesson ${id} was built for section ${BUILT_AFTER_REHOME[id]} and "${topic}" is a topic of ${r.sectionId}`);
  }
  const undeclaredBuiltCarrier = rows.filter((r) => r.carrier && r.builtFor && !(r.carrier in BUILT_FOR_TOPIC));
  ok(undeclaredBuiltCarrier.length === 0,
    `no built lesson carries an owner topic BUILT_FOR_TOPIC does not declare`
    + ` (found: ${undeclaredBuiltCarrier.map((r) => `${r.carrier} → ${r.title}`).join("; ") || "none"})`);
  for (const [topic, carrierId] of Object.entries(DEEPENED_BY)) {
    const r = rows.find((x) => x.title === topic);
    ok(!!r, `deepened topic "${topic}" is in the owner's list`);
    if (!r) continue;
    ok(r.carrier === carrierId, `deepened topic "${topic}" is still carried by ${carrierId} (found ${r.carrier || "no carrier"})`);
  }

  // 4c — slice 3's two Section 2 deepenings: the lesson the passage was added to must carry the
  // topic by name (as carrier or as an additional carrier). A title can stay in the taught-by-name
  // set from another lesson while the new passage is deleted; this assertion is what stops that.
  for (const [topic, lessonId] of Object.entries(SLICE3_DEEPENED)) {
    const r = rows.find((x) => x.title === topic);
    ok(!!r, `deepened topic "${topic}" is in the owner's list`);
    if (!r) continue;
    const carriers = r.carrier ? [r.carrier, ...r.alsoCarried] : [];
    ok(carriers.includes(lessonId),
      `slice 3 deepened "${topic}" in ${lessonId}, which must carry it by name (found ${carriers.join(", ") || "no carrier"})`);
  }

  // 5 — the sections holding no lesson are exactly the declared-empty set, both directions.
  const emptyNow = new Set(st.modules.filter((m) => lessonsOf(m).length === 0).map((m) => m.id));
  const emptyPinSet = new Set(st.emptyPin);
  const newlyEmpty = [...emptyNow].filter((id) => !emptyPinSet.has(id));
  const noLongerEmpty = [...emptyPinSet].filter((id) => !emptyNow.has(id));
  ok(newlyEmpty.length === 0 && noLongerEmpty.length === 0,
    `the sections holding no lesson are exactly the declared-empty set (${emptyPinSet.size} declared;`
    + ` newly empty: ${newlyEmpty.sort().join(", ") || "none"}; no longer empty: ${noLongerEmpty.sort().join(", ") || "none"}).`
    + ` The current empty set is: ${[...emptyNow].sort().join(", ") || "none"}`);
  for (const id of st.emptyPin) ok(st.modules.some((m) => m.id === id), `declared-empty section ${id} is a real module id`);

  // 6 — no section that holds lessons is taught by nothing unless the pin says so, and no lesson
  // goes idle without the pin.
  const zeroNow = new Set(
    allLessons(st)
      .filter(({ moduleId, lesson }) => {
        const sec = st.sections.find((s) => s.id === moduleId);
        if (!sec) return false;
        return rows.filter((r) => r.section === sec.n && r.carrier === lesson.id).length === 0;
      })
      .map(({ lesson }) => lesson.id)
  );
  const zeroSectionsNow = new Set(
    perSection.filter((s) => s.lessons.length > 0 && s.counts.name === 0).map((s) => s.section.id)
  );
  const zeroSectionPinSet = new Set(st.zeroSectionPin);
  const silentGained = [...zeroSectionsNow].filter((id) => !zeroSectionPinSet.has(id));
  const silentLost = [...zeroSectionPinSet].filter((id) => !zeroSectionsNow.has(id));
  ok(silentGained.length === 0 && silentLost.length === 0,
    `the sections that hold lessons and carry none of their own owner topics by name are exactly the pinned set`
    + ` (${zeroSectionPinSet.size} sections; newly silent: ${silentGained.sort().join(", ") || "none"};`
    + ` no longer silent: ${silentLost.sort().join(", ") || "none"}). The current set is: ${[...zeroSectionsNow].sort().join(", ") || "none"}`);
  for (const id of st.zeroSectionPin) ok(st.modules.some((m) => m.id === id), `pinned zero-topic section ${id} is a real module id`);
  const zeroPinSet = new Set(st.zeroPin);
  const idleGained = [...zeroNow].filter((id) => !zeroPinSet.has(id));
  const idleLost = [...zeroPinSet].filter((id) => !zeroNow.has(id));
  ok(idleGained.length === 0 && idleLost.length === 0,
    `the lessons carrying zero of their section's owner topics are exactly the pinned set (${zeroPinSet.size} lessons;`
    + ` newly idle: ${idleGained.sort().join(", ") || "none"}; no longer idle: ${idleLost.sort().join(", ") || "none"}). The current set is:`
    + ` ${[...zeroNow].sort().join(", ") || "none"}`);
  for (const id of st.zeroPin) ok(id in RECORD, `pinned zero-topic lesson ${id} is a real lesson id`);

  // 7 — estimatedModules is the number of modules shipped.
  ok(st.meta.estimatedModules === st.modules.length,
    `metadata estimatedModules equals the ${st.modules.length} modules shipped (found ${st.meta.estimatedModules})`);

  // 8 — the taught-by-name set is exactly the pinned starting line, in both directions.
  const nowSet = new Set(rows.filter((r) => r.reading === "taught-by-name").map((r) => r.title));
  const pinSet = new Set(st.pin);
  const lost = [...pinSet].filter((t) => !nowSet.has(t));
  const gained = [...nowSet].filter((t) => !pinSet.has(t));
  ok(lost.length === 0 && gained.length === 0,
    `the taught-by-name set is exactly the pinned starting line (${pinSet.size} topics; lost: ${lost.join(" | ") || "none"};`
    + ` gained: ${gained.join(" | ") || "none"}). The current set is: ${[...nowSet].sort().map((t) => JSON.stringify(t)).join(", ")}`);

  // ---- the report: the readings per section, never blended -----------------------------------
  const split = (pred) => rows.filter(pred).length;
  note(`The rule applied for TAUGHT-BY-NAME: every significant word of the owner's topic name appears in`
    + ` the SAME lesson of that section, matched on the word stem with British/American spelling folded.`);
  for (const s of perSection) {
    const n = s.section.topics.length;
    const rowsHere = rows.filter((r) => r.section === s.section.n);
    const single = rowsHere.filter((r) => r.carrier && rowsHere.filter((x) => x.carrier === r.carrier).length === 1).length;
    const built = rowsHere.filter((r) => r.builtFor).length;
    note(`SECTION ${s.section.n} ${s.section.title} (${s.section.id}) — ${s.lessons.length} lesson(s), ${n} owner topics`);
    note(`  taught by name  ${s.counts.name}/${n}   ← THE ASSERTION`);
    note(`  taught verbatim ${s.counts.verbatim}/${n}   (reported, never the assertion)`);
    note(`  head word only  ${s.counts.head}/${n}   (NOT covered)`);
    note(`  homeless        ${s.counts.homeless}/${n}`);
    note(`  carried by a lesson built for the topic: ${built} · riding on a pre-existing multi-topic lesson: ${rowsHere.filter((r) => r.carrier && !r.builtFor).length}`
      + ` · of the carried topics, ${single} sit alone in their lesson`);
    if (s.lessons.length) {
      note(`  per lesson: ${s.lessons.map((l) => `${l.id} (${rowsHere.filter((r) => r.carrier === l.id).length} by name)`).join(" · ")}`);
    } else {
      note(`  no lesson: declared empty — its ${n} owner topics are the worklist for the next slice`);
    }
    for (const r of rowsHere) {
      const where = r.carrier
        ? `carried by ${r.carrier}${r.alsoCarried.length ? ` (+${r.alsoCarried.join(", ")})` : ""} — `
          + (r.builtFor ? "built for this topic" : "rides on a pre-existing multi-topic lesson")
        : r.reading === "head-word-only"
          ? `head word only in ${r.headIn.join(", ")} — NOT covered`
          : `homeless — no lesson in this section carries it`
            + (r.elsewhere ? ` (all its words appear in ${r.elsewhere.lessonId} of ${r.elsewhere.sectionId}, which cannot credit it)` : "");
      note(`    [${r.reading}] ${r.title} — ${where}`);
    }
  }
  note(`TOTAL: ${split((r) => r.reading === "taught-by-name")} taught by name · `
    + `${split((r) => r.verbatimIn.length > 0)} taught verbatim · `
    + `${split((r) => r.reading === "head-word-only")} head-word-only · ${split((r) => r.reading === "homeless")} homeless`
    + ` — of ${rows.length} owner topics in ${st.sections.length} sections`);

  return { pass, failures };
}

// ---------------------------------------------------------------------------------------------
// red controls: each mutates the loaded state and MUST be caught by a pinned assertion
const moduleOf = (st, id) => st.modules.find((m) => m.id === id) || null;
const lessonIn = (st, id) => st.modules.flatMap((m) => lessonsOf(m)).find((l) => l.id === id) || null;
/** The lesson the re-home table homes in the LAST section that holds one — derived, never typed. */
const lastHomedLesson = () => {
  const maxSection = Math.max(...Object.values(HOME));
  return Object.keys(HOME).filter((id) => HOME[id] === maxSection)[0];
};
const firstHomedLesson = () => Object.keys(HOME).find((id) => HOME[id] === 1);
/** A section that is NOT the lesson's own home — derived from the data, never typed. */
const otherSectionId = (st, homeModuleId) =>
  (st.modules.find((m) => m.id !== homeModuleId && lessonsOf(m).length > 0) || {}).id;
/** The section the re-home table homes the MOST lessons in — derived, never typed. */
const mostHomedSection = () => {
  const count = new Map();
  for (const n of Object.values(HOME)) count.set(n, (count.get(n) || 0) + 1);
  return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
};
/** The first lesson built after the re-home — derived from the record, never typed. */
const firstBuiltLesson = () => Object.keys(BUILT_AFTER_REHOME)[0];
/** Strip every token matching `key` from a lesson's own teaching material. True if anything went. */
const stripKey = (l, key) => {
  const before = materialOf(l);
  const strip = (text) => String(text == null ? "" : text)
    .split(/(\s+)/)
    .map((tok) => (words(tok).some((w) => sameWord(key, stem(w))) ? "" : tok))
    .join("");
  l.title = strip(l.title);
  l.objectives = (l.objectives || []).map(strip);
  l.concepts = (l.concepts || []).map(strip);
  l.content = strip(l.content);
  return materialOf(l) !== before;
};
/** The section holding the fewest lessons (>0) and the one holding the most — derived. */
const thinnestSection = (st) => st.modules.filter((m) => lessonsOf(m).length > 0).sort((a, b) => lessonsOf(a).length - lessonsOf(b).length)[0];
const fullestSection = (st) => st.modules.filter((m) => lessonsOf(m).length > 0).sort((a, b) => lessonsOf(b).length - lessonsOf(a).length)[0];

export const RED_CONTROLS = {
  // A lesson deleted: the "exactly once" assertion, and nothing else, must bite.
  "lesson-deleted": (st) => {
    const id = firstHomedLesson();
    let removed = false;
    for (const m of st.modules) {
      const before = lessonsOf(m).length;
      m.lessons = lessonsOf(m).filter((l) => l.id !== id);
      if (m.lessons.length !== before) removed = true;
    }
    if (!removed) throw new Error(`no lesson ${id} to delete — the control has gone stale`);
  },
  // A lesson moved to a section it does not belong to: the per-section assertion must bite while
  // "exactly once" still passes, so the two defects stay distinguishable.
  "lesson-moved-wrong-section": (st) => {
    const id = lastHomedLesson();
    const lesson = lessonIn(st, id);
    if (!lesson) throw new Error(`no lesson ${id} — the control has gone stale`);
    const target = otherSectionId(st, `edpm-sec-${HOME[id]}`);
    if (!target) throw new Error(`no other section to move ${id} into — the control has gone stale`);
    for (const m of st.modules) m.lessons = lessonsOf(m).filter((l) => l.id !== id);
    moduleOf(st, target).lessons.push(lesson);
  },
  // A 61st topic invented into the derived data: the count must bite.
  "topic-added": (st) => {
    const s = st.sections[0];
    s.topics.push("Office Ergonomics and Wellbeing");
    st.total = st.sections.reduce((a, x) => a + x.topics.length, 0);
  },
  // One owner topic put into a second section AND taught there: every per-section number can be
  // recomputed from the data and still look right, so only the cross-section assertion catches it.
  // Both halves are derived from the data — the topic is one already taught by name, the host is
  // the first other section that holds a lesson.
  "topic-duplicated-across-sections": (st) => {
    const { rows } = analyse(st);
    const r = rows.find((x) => x.reading === "taught-by-name" && x.keys.length >= 2);
    if (!r) throw new Error("no multi-word topic is taught by name — the control has gone stale");
    const other = st.modules.find((m) => m.id !== r.sectionId && lessonsOf(m).length > 0);
    if (!other) throw new Error("no other section holds a lesson — the control has gone stale");
    const host = lessonsOf(other)[0];
    host.content = `${host.content}\n\n${r.title}.`;
    const sec = st.sections.find((s) => s.id === other.id);
    if (!sec.topics.includes(r.title)) sec.topics.push(r.title);
    st.total = st.sections.reduce((a, x) => a + x.topics.length, 0);
    const after = analyse(st).rows.find((x) => x.sectionId === other.id && x.title === r.title);
    if (!after || after.reading !== "taught-by-name") throw new Error(`"${r.title}" is not taught in ${other.id} after the injection — the control has gone stale`);
  },
  // A section title drifting off the owner's heading.
  "section-title-drifts": (st) => {
    const m = st.modules.find((x) => lessonsOf(x).length > 0);
    if (!m) throw new Error("no non-empty module — the control has gone stale");
    m.title = `${m.title} (Draft)`;
  },
  // estimatedModules left stale — the number nothing reads, which is how it stayed at 6.
  "estimated-modules-stale": (st) => {
    if (st.meta.estimatedModules === st.modules.length) st.meta.estimatedModules = st.modules.length - 1;
    else st.meta.estimatedModules = st.modules.length + 1;
  },
  // A lesson that teaches nothing, excused by nothing: the pinned zero-set assertion must bite.
  "lesson-teaches-nothing": (st) => {
    const l = lessonIn(st, firstHomedLesson());
    if (!l) throw new Error("no lesson to empty — the control has gone stale");
    if (st.zeroPin.includes(l.id)) throw new Error(`${l.id} is already pinned as idle — the control would prove nothing`);
    l.title = "Introduction";
    l.objectives = [];
    l.concepts = [];
    l.content = "";
  },
  // The zero-set pin emptied by hand: the lessons are still idle, so the pin must red as NEWLY IDLE —
  // the control that stops the pin being quietly deleted instead of worked down.
  "zero-pin-cleared": (st) => {
    if (!st.zeroPin.length) throw new Error("the zero-topic pin is empty — the control has gone stale");
    st.zeroPin = [];
  },
  // A whole section emptied of teaching: the zero-section pin must bite as NEWLY SILENT. The
  // lessons stay, so "exactly once" still passes and the two defects stay distinguishable.
  "section-teaches-nothing": (st) => {
    const s = st.sections.find((x) => x.id === `edpm-sec-${mostHomedSection()}`);
    if (!s || lessonsOf(moduleOf(st, s.id)).length < 2) throw new Error(`section ${mostHomedSection()} does not hold several lessons — the control has gone stale`);
    if (st.zeroSectionPin.includes(s.id)) throw new Error(`${s.id} is already pinned as silent — the control would prove nothing`);
    for (const l of lessonsOf(moduleOf(st, s.id))) {
      l.title = "Introduction";
      l.objectives = [];
      l.concepts = [];
      l.content = "";
    }
  },
  // The zero-section pin emptied by hand: the silent sections are still silent, so the pin must red
  // as NEWLY SILENT — the control that stops the pin being quietly deleted instead of worked down.
  "zero-section-pin-cleared": (st) => {
    if (!st.zeroSectionPin.length) throw new Error("the zero-topic section pin is empty — the control has gone stale");
    st.zeroSectionPin = [];
  },
  // A declared-empty section that holds a lesson: the empty-section pin must bite as NO LONGER
  // EMPTY, so the declaration cannot be left stale by a slice that fills the section.
  // SLICE 4 (2026-12-29) RE-DERIVED THIS CONTROL, it did not retire it: EMPTY_SECTIONS_PIN is now
  // empty (Section 6 holds its three lessons), so the control SYNTHESISES the state it needs. It
  // empties the thinnest section that holds lessons, declares THAT section empty in the pin, then
  // moves one lesson back into it — the declaration is stale and the assertion must say NO LONGER
  // EMPTY.
  "empty-section-filled": (st) => {
    const thin = thinnestSection(st);
    const full = fullestSection(st);
    if (!thin || !full || thin.id === full.id) throw new Error("no two sections to move a lesson between — the control has gone stale");
    const id = thin.id;
    if (st.emptyPin.includes(id)) throw new Error(`${id} is already declared empty — the control would prove nothing`);
    full.lessons.push(...lessonsOf(thin));
    thin.lessons = [];
    if (lessonsOf(thin).length !== 0) throw new Error(`could not empty ${id} — the control has gone stale`);
    st.emptyPin = [id];
    if (lessonsOf(full).length < 1) throw new Error(`no lesson to move back into ${id} — the control has gone stale`);
    thin.lessons.push(lessonsOf(full).pop());
    if (lessonsOf(thin).length !== 1) throw new Error(`could not fill ${id} — the control has gone stale`);
  },
  // A section that held a lesson goes empty without the pin saying so: the same assertion must bite
  // in the other direction, as NEWLY EMPTY.
  "section-goes-empty-unpinned": (st) => {
    const thin = thinnestSection(st);
    const full = fullestSection(st);
    if (!thin || !full || thin.id === full.id) throw new Error("no two sections to move a lesson between — the control has gone stale");
    full.lessons.push(...lessonsOf(thin));
    thin.lessons = [];
  },
  // A word dropped from a carrier's own material: the topic must fall out of the taught-by-name set
  // and the set-equality pin must name it as LOST. The word is taken from the topic, never typed.
  "word-dropped": (st) => {
    const { rows } = analyse(st);
    const r = rows.find((x) => x.reading === "taught-by-name" && x.keys.length > 1);
    if (!r) throw new Error("no multi-word topic is taught by name — the control has gone stale");
    const key = r.keys[r.keys.length - 1];
    const l = lessonIn(st, r.carrier);
    if (!stripKey(l, key)) throw new Error(`"${key}" does not appear in ${r.carrier} — the control has gone stale`);
    if (keysPresent(materialOf(l), [key]).length) throw new Error(`"${key}" still matches ${r.carrier} after the strip`);
  },
  // A lesson BUILT after the re-home deleted: the "exactly once" assertion must bite, so a built
  // lesson cannot vanish while the record and the taught-by-name pin still name its topic.
  "built-lesson-deleted": (st) => {
    const id = firstBuiltLesson();
    let removed = false;
    for (const m of st.modules) {
      const before = lessonsOf(m).length;
      m.lessons = lessonsOf(m).filter((l) => l.id !== id);
      if (m.lessons.length !== before) removed = true;
    }
    if (!removed) throw new Error(`no built lesson ${id} to delete — the control has gone stale`);
  },
  // A built lesson moved to a section it was not built for: the per-section assertion must bite
  // while "exactly once" still passes, so a built lesson cannot silently change section.
  "built-lesson-wrong-section": (st) => {
    const id = firstBuiltLesson();
    const lesson = lessonIn(st, id);
    if (!lesson) throw new Error(`no built lesson ${id} — the control has gone stale`);
    const target = otherSectionId(st, `edpm-sec-${BUILT_AFTER_REHOME[id]}`);
    if (!target) throw new Error(`no other section to move ${id} into — the control has gone stale`);
    for (const m of st.modules) m.lessons = lessonsOf(m).filter((l) => l.id !== id);
    moduleOf(st, target).lessons.push(lesson);
  },
  // A DEEPENED carrier losing the words slice 2 added to its body: the topic must fall out of the
  // taught-by-name set and the set-equality pin must name it as LOST, so a deepening cannot be
  // quietly undone while the pin stays where the slice put it.
  "deepened-carrier-loses-topic": (st) => {
    const [topic, carrierId] = Object.entries(DEEPENED_BY)[0];
    const r = analyse(st).rows.find((x) => x.title === topic);
    if (!r || r.carrier !== carrierId) throw new Error(`"${topic}" is not carried by ${carrierId} — the control has gone stale`);
    const l = lessonIn(st, carrierId);
    if (!l) throw new Error(`no lesson ${carrierId} — the control has gone stale`);
    const key = r.keys[r.keys.length - 1];
    if (!stripKey(l, key)) throw new Error(`"${key}" does not appear in ${carrierId} — the control has gone stale`);
    if (keysPresent(materialOf(l), [key]).length) throw new Error(`"${key}" still matches ${carrierId} after the strip`);
  },
  // A slice-3 built lesson losing the words of the ONE topic it was built for: the taught-by-name
  // set-equality pin must name the topic as LOST, so a slice-3 lesson cannot quietly stop teaching
  // what it exists for while the pin stays where the slice put it.
  "slice3-lesson-loses-topic": (st) => {
    const id = SLICE3_BUILT[0];
    const topic = BUILT_FOR_TOPIC[id];
    if (!topic) throw new Error(`no declared topic for ${id} — the control has gone stale`);
    const r = analyse(st).rows.find((x) => x.title === topic);
    if (!r || r.carrier !== id) throw new Error(`"${topic}" is not carried by ${id} — the control has gone stale`);
    const l = lessonIn(st, id);
    if (!l) throw new Error(`no lesson ${id} — the control has gone stale`);
    const key = r.keys[r.keys.length - 1];
    if (!stripKey(l, key)) throw new Error(`"${key}" does not appear in ${id} — the control has gone stale`);
    if (keysPresent(materialOf(l), [key]).length) throw new Error(`"${key}" still matches ${id} after the strip`);
  },
  // A slice-3 built lesson moved to a section it was not built for: the per-section assertion must
  // bite while "exactly once" still passes, so the two defects stay distinguishable.
  "slice3-lesson-wrong-section": (st) => {
    const id = SLICE3_BUILT[0];
    const lesson = lessonIn(st, id);
    if (!lesson) throw new Error(`no lesson ${id} — the control has gone stale`);
    const target = otherSectionId(st, `edpm-sec-${BUILT_AFTER_REHOME[id]}`);
    if (!target) throw new Error(`no other section to move ${id} into — the control has gone stale`);
    for (const m of st.modules) m.lessons = lessonsOf(m).filter((l) => l.id !== id);
    moduleOf(st, target).lessons.push(lesson);
  },
  // Slice 3's Section 2 passage deleted while the title stays taught by name from another lesson:
  // the taught-by-name set does NOT change, so only the new deepening assertion can catch it.
  "section2-deepening-loses-topic": (st) => {
    const [topic, lessonId] = Object.entries(SLICE3_DEEPENED)[0];
    const r = analyse(st).rows.find((x) => x.title === topic);
    if (!r) throw new Error(`"${topic}" is not in the owner's list — the control has gone stale`);
    const l = lessonIn(st, lessonId);
    if (!l) throw new Error(`no lesson ${lessonId} — the control has gone stale`);
    const key = r.keys[r.keys.length - 1];
    if (!stripKey(l, key)) throw new Error(`"${key}" does not appear in ${lessonId} — the control has gone stale`);
    if (keysPresent(materialOf(l), [key]).length) throw new Error(`"${key}" still matches ${lessonId} after the strip`);
  },
  // A slice-4 built lesson losing the words of the ONE topic it was built for: the taught-by-name
  // set-equality pin must name the topic as LOST, so a lesson built in this slice cannot quietly
  // stop teaching what it exists for while the pin stays where the slice put it.
  "slice4-lesson-loses-topic": (st) => {
    const id = SLICE4_BUILT[0];
    const topic = BUILT_FOR_TOPIC[id];
    if (!topic) throw new Error(`no declared topic for ${id} — the control has gone stale`);
    const r = analyse(st).rows.find((x) => x.title === topic);
    if (!r || r.carrier !== id) throw new Error(`"${topic}" is not carried by ${id} — the control has gone stale`);
    const l = lessonIn(st, id);
    if (!l) throw new Error(`no lesson ${id} — the control has gone stale`);
    const key = r.keys[r.keys.length - 1];
    if (!stripKey(l, key)) throw new Error(`"${key}" does not appear in ${id} — the control has gone stale`);
    if (keysPresent(materialOf(l), [key]).length) throw new Error(`"${key}" still matches ${id} after the strip`);
  },
  // A slice-4 built lesson moved to a section it was not built for: the per-section assertion must
  // bite while "exactly once" still passes, so the two defects stay distinguishable.
  "slice4-lesson-wrong-section": (st) => {
    const id = SLICE4_BUILT[0];
    const lesson = lessonIn(st, id);
    if (!lesson) throw new Error(`no lesson ${id} — the control has gone stale`);
    const target = otherSectionId(st, `edpm-sec-${BUILT_AFTER_REHOME[id]}`);
    if (!target) throw new Error(`no other section to move ${id} into — the control has gone stale`);
    for (const m of st.modules) m.lessons = lessonsOf(m).filter((l) => l.id !== id);
    moduleOf(st, target).lessons.push(lesson);
  },
  // A topic covered for the first time without the pin moving: the set-equality check must name it
  // as GAINED, so the pin cannot be updated by quietly widening the matcher.
  "coverage-gained-unpinned": (st) => {
    const mod = st.modules.find((m) => lessonsOf(m).length > 0);
    if (!mod) throw new Error("no section holds a lesson — the control has gone stale");
    const sec = st.sections.find((s) => s.id === mod.id);
    if (!sec) throw new Error(`section ${mod.id} is not in the owner's list — the control has gone stale`);
    const taughtInSection = (title) =>
      lessonsOf(mod).some((x) => keysPresent(materialOf(x), keysOf(title)).length === keysOf(title).length);
    const title = ["Review", "Digest", "Primer", "Synopsis"]
      .map((suffix) => `${sec.title} ${suffix}`)
      .find((t) => !taughtInSection(t));
    if (!title) throw new Error("every candidate topic is already taught in the section — the control has gone stale");
    const l = lessonsOf(mod)[0];
    l.content = `${l.content}\n\n${title}.`;
    if (!taughtInSection(title)) throw new Error(`adding "${title}" did not teach it — the control has gone stale`);
    sec.topics.push(title);
    st.total = st.sections.reduce((a, x) => a + x.topics.length, 0);
  },
};

// What each control must be caught BY — one ARRAY per control, every control pinned.
export const RED_EXPECT = {
  "lesson-deleted": [`${firstHomedLesson()} appears exactly once across the nine sections`],
  "lesson-moved-wrong-section": [`${lastHomedLesson()} sits in edpm-sec-${HOME[lastHomedLesson()]} — the re-home table's home for it`],
  "topic-added": [`the owner's list derives ${EXPECTED_TOTAL} topics`],
  "topic-duplicated-across-sections": ["is credited only in the section(s) the owner's list puts it in"],
  "section-title-drifts": ["is titled"],
  "estimated-modules-stale": ["metadata estimatedModules equals the"],
  "lesson-teaches-nothing": ["the lessons carrying zero of their section's owner topics are exactly the pinned set"],
  "zero-pin-cleared": ["the lessons carrying zero of their section's owner topics are exactly the pinned set"],
  "section-teaches-nothing": [`newly silent: edpm-sec-${mostHomedSection()}`],
  "zero-section-pin-cleared": ["newly silent: edpm-sec-"],
  "empty-section-filled": ["no longer empty: edpm-sec-"],
  "section-goes-empty-unpinned": ["newly empty: "],
  "word-dropped": ["the taught-by-name set is exactly the pinned starting line"],
  "built-lesson-deleted": [`${firstBuiltLesson()} appears exactly once across the nine sections`],
  "built-lesson-wrong-section": [`${firstBuiltLesson()} sits in edpm-sec-${BUILT_AFTER_REHOME[firstBuiltLesson()]} — the section it was built for`],
  "deepened-carrier-loses-topic": ["the taught-by-name set is exactly the pinned starting line"],
  "slice3-lesson-loses-topic": ["the taught-by-name set is exactly the pinned starting line"],
  "slice3-lesson-wrong-section": [`${SLICE3_BUILT[0]} sits in edpm-sec-${BUILT_AFTER_REHOME[SLICE3_BUILT[0]]} — the section it was built for`],
  "section2-deepening-loses-topic": [`slice 3 deepened "${Object.keys(SLICE3_DEEPENED)[0]}" in ${Object.values(SLICE3_DEEPENED)[0]}`],
  "slice4-lesson-loses-topic": ["the taught-by-name set is exactly the pinned starting line"],
  "slice4-lesson-wrong-section": [`${SLICE4_BUILT[0]} sits in edpm-sec-${BUILT_AFTER_REHOME[SLICE4_BUILT[0]]} — the section it was built for`],
  "coverage-gained-unpinned": ["the taught-by-name set is exactly the pinned starting line"],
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
  if (missing.length) return { ok: false, real, why: `CAUGHT BY THE WRONG ASSERTION — no failure containing "${missing[0]}"` };
  return { ok: true, real: real.filter((f) => expect.some((e) => f.includes(e))) };
}

// ---------------------------------------------------------------------------------------------
const argv = process.argv.slice(2);
const only = argv.includes("--red-control") ? argv[argv.indexOf("--red-control") + 1] : null;

if (only) {
  if (!RED_CONTROLS[only]) { console.log(`unknown red control: ${only}`); process.exit(2); }
  let r;
  try { r = runControl(only); } catch (e) { console.log(`RED CONTROL "${only}" BROKE — ${e.message}`); process.exit(1); }
  if (!r.ok) { console.log(`RED CONTROL "${only}" ${r.why}`); r.real.slice(0, 3).forEach((f) => console.log(`   ${f}`)); process.exit(1); }
  console.log(`red control "${only}": caught — as expected`);
  r.real.slice(0, 3).forEach((f) => console.log(`   ${f}`));
  process.exit(0);
}

const st = loadState();
const { pass, failures } = runChecks(st);
for (const f of failures) console.log(f.startsWith("\u0000") ? `\n${f.slice(1)}` : `FAIL: ${f}`);
const realFailures = failures.filter((f) => !f.startsWith("\u0000")).length;
const { rows } = analyse(st);
const reading = (kind) => rows.filter((r) => r.reading === kind).length;
console.log(`\ncheck-edpm-coverage: ${pass} checks passed, ${realFailures} failed · ${rows.length} owner topics`
  + ` · ${reading("taught-by-name")} taught by name, ${reading("head-word-only")} head-word-only, ${reading("homeless")} homeless`
  + ` · ${Object.keys(HOME).length} pre-slice lesson ids home + ${Object.keys(BUILT_AFTER_REHOME).length} built since`
  + ` · ${st.zeroPin.length} pinned idle, ${st.zeroSectionPin.length} pinned silent, ${st.emptyPin.length} declared empty`);

if (argv.includes("--no-red-control")) process.exit(realFailures ? 1 : 0);

// Red controls run by DEFAULT — the suite passes no arguments, so this is the path it takes.
let bad = 0;
for (const name of Object.keys(RED_CONTROLS)) {
  let r;
  try { r = runControl(name); } catch (e) { bad += 1; console.log(`BROKEN: ${name} — ${e.message}`); continue; }
  if (!r.ok) { bad += 1; console.log(`${r.real.length ? "WRONG ASSERTION" : "NOT CAUGHT"}: ${name} — ${r.why}`); }
  else console.log(`caught (${r.real.length}): ${name} — ${r.real[0]}`);
}
console.log(`${Object.keys(RED_CONTROLS).length} red controls, ${bad} not caught`);
// ONE exit code for both halves: a failing real check and an uncaught control are both red.
process.exit(realFailures || bad ? 1 : 0);
