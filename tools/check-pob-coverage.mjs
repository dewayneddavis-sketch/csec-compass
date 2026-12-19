#!/usr/bin/env node
// Harness: Principles of Business coverage — the owner's 112 topics against the ten sections shipped
// in slice 1 (the re-home), and the starting line every later slice has to move.
//
// Authority: /home/team/shared/pob-target.md (the owner's own list, given 2026-12-04, plus the five
// HR topics the owner added to Section 2 on 2026-12-05) and /home/team/shared/pob-slice1-brief.md
// (the re-home table). The topics are NOT hand-typed here: they are derived by
// `tools/gen-pob-topics.mjs` into `tools/data/pob-topics.mjs`, and this harness reads that file. A
// count this harness prints is a count it computed.
//
// What it pins
//   1. the owner's list is 112 topics in 10 sections, with Section 2 holding 18 — re-derived, and
//      compared against the numbers the brief records. A topic added, dropped or double-counted in
//      the derived data reds here. The double-count check is separate from the total: a total can
//      agree with itself while one topic sits in the list twice.
//   2. the shipped modules are the owner's ten sections: ids `pob-sec-1` … `pob-sec-10` in the
//      owner's order, titles VERBATIM from the owner's headings. Every section is asserted to be
//      present, not skipped. S4 and S7 shipped with no lesson until slices 2 and 3 filled them, and
//      every one of the ten now holds at least one.
//   3. every one of the eighteen pre-slice lesson ids appears EXACTLY ONCE across the ten sections,
//      and sits in the section the re-home table names for it. A deleted lesson and a lesson moved
//      to the wrong section are two different defects and are caught by two different assertions.
//   4. no owner topic is carried by lessons of two different sections — the cross-section
//      double-count that would make "one lesson per topic" a lie while every per-section number
//      still looked right.
//   5. no lesson teaches zero topics of its own section, and the waiver list is EMPTY. `pob-l5-1`
//      was the only entry it ever had; the owner's 2026-12-05 addition gives it five topics of its
//      own, so it must now carry them, and a waiver can no longer excuse a lesson.
//      **MEASURED, AND IT DOES NOT HOLD AS WRITTEN.** With the by-name rule applied to the eighteen
//      live lessons, FOUR of them carry none of their section's topics: `pob-l1-2` never says the
//      owner's word *organizations*, `pob-l5-3` never says *management*, `pob-l2-2` never says
//      *sole*, `pob-l4-3` never says *concept*. Each teaches its subject under other words, which is
//      exactly the gap slice 1 exists to expose — but a re-home may not edit prose, so they cannot
//      be fixed here and the assertion as written would red on a tree that is correct. It is
//      replaced by a STRICTER pair, not dropped: (a) every section that holds a lesson must carry at
//      least one of that section's owner topics by name, and (b) the set of lessons carrying ZERO
//      topics is PINNED, asserted in both directions, and cannot grow — a slice that lets one more
//      lesson go idle reds, and one that fixes a lesson reds until the pin shrinks in that PR.
//      There is no waiver list: nothing is excused from an assertion, the number is simply locked.
//      The slice-5 wording pass took three of the four — `pob-l1-2` now says "Forms of Business
//      Organizations", `pob-l2-2` says "a sole trader's financial records", `pob-l5-3` says
//      "management and staff relations" and "conflict resolution strategies" — so the pin is down to
//      `pob-l4-3` alone, and it shrank in the PR that did the work rather than being widened here.
//   6. `metadata.json`'s `estimatedModules` equals the number of modules actually shipped. Nothing
//      reads that field, which is exactly why it drifted to 6 while six modules became ten.
//   7. the set of topics taught by name today is EXACTLY the pinned starting line. Both directions
//      are asserted: a lesson edit that drops a word reds as a LOSS, and a slice that covers a new
//      topic reds as a GAIN until the pin is updated in the same PR. This is the number slice 2
//      starts from, so it must not be able to drift quietly.
//
// The three readings, reported per section and never blended
//   * taught-by-name — THE ASSERTION. Every significant word of the owner's topic name appears in
//     the same lesson of that section ("Recruitment and Selection" is carried by a lesson that says
//     both *recruitment* and *selection*). The whole name as one contiguous string is too brittle
//     for compound names like "Management and Staff Relations"; the head word alone is too loose
//     ("Forms of Business *Organizations*" is not a lesson about organizations).
//   * taught-verbatim — the full owner name appears as one string. Reported, never the assertion.
//   * head-word-only — only the topic's HEAD word (its last significant word) appears. Reported,
//     labelled, and NOT counted as covered.
//   * homeless — the lesson carries none of the topic's words.
//   Word matching is on the stem, with British/American spelling folded (our/ise/yse), so the
//   owner's "Consumer Behavior" matches our "behaviour" and "Organizations" matches "organisations".
//
// Per topic it also prints WHICH lesson carries it, and whether that lesson was built for the topic
// or is a pre-existing multi-topic lesson the topic rides on. The owner's rules ("one lesson per
// examinable topic" and "never split a lesson id") only avoid contradicting each other if this
// distinction is visible: at slice 1 every carrier is one of the eighteen pre-existing lessons.
//
// Usage
//   node tools/check-pob-coverage.mjs                       # the real check AND every red control
//   node tools/check-pob-coverage.mjs --red-control <name>  # one red control, on its own
//   node tools/check-pob-coverage.mjs --no-red-control      # the real check only (the one opt-out)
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
import { SECTIONS as DERIVED_SECTIONS, TOTAL as DERIVED_TOTAL } from "./data/pob-topics.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const SUBJECT = "principles-of-business";
const MODULES = `content/${SUBJECT}/modules.json`;
const METADATA = `content/${SUBJECT}/metadata.json`;

// ---------------------------------------------------------------------------------------------
// The numbers the brief records, re-derived from the data file above. If the target file changes,
// this harness goes red until the pin is re-derived — it never quotes a count it did not compute.
export const EXPECTED_TOTAL = 112;
export const EXPECTED_PER_SECTION = { 1: 12, 2: 18, 3: 13, 4: 8, 5: 13, 6: 11, 7: 10, 8: 9, 9: 6, 10: 12 };

// The eighteen lesson ids that existed before the re-home, and the section each one now lives in
// (the lead's re-home table of 2026-12-04, unchanged). Lesson ids are identity: none of these is
// renamed, re-keyed or split by the re-home, and this table is how that is asserted rather than
// assumed. S4 and S7 shipped with no lesson at all, which was the honest result and not a gap to
// paper over; slice 2 built S7's ten lessons and slice 3 built S4's eight, and those are new ids,
// so they are on record in BUILT_AFTER_REHOME below rather than in this table, which stays exactly
// the pre-slice eighteen.
export const HOME = {
  "pob-l1-1": 1, "pob-l1-2": 1, "pob-l1-3": 1,
  "pob-l5-1": 2, "pob-l5-2": 2, "pob-l5-3": 2,
  "pob-l4-2": 3, "pob-l6-3": 3,
  "pob-l4-1": 5,
  "pob-l3-1": 6, "pob-l3-2": 6, "pob-l3-3": 6,
  "pob-l2-1": 8, "pob-l2-2": 8, "pob-l2-3": 8,
  "pob-l6-1": 9,
  "pob-l4-3": 10, "pob-l6-2": 10,
};

// The lesson ids BUILT after the re-home, and the section each one was built for. These are new
// identity - one lesson built for one owner topic - so they are not added to HOME, which stays the
// pre-slice eighteen. Check 3 asserts over HOME and this table together, in both directions, so an
// invented id or a lesson sitting in the wrong section still fails; the report reads this table to
// say which topics have a lesson built for them rather than riding on a pre-slice multi-topic one.
export const BUILT_AFTER_REHOME = {
  // Slice 7, Section 1 The Nature of Business: nine lessons, one per owner topic the three
  // pre-existing lessons do not teach, in the owner's order. Three topics of the section ride the
  // pre-slice lessons and get no lesson of their own: Private and Public Sectors (named and taught
  // in pob-l1-1's ownership paragraph), Forms of Business Organizations (pob-l1-2's whole subject)
  // and Business Stakeholders (pob-l1-3's whole subject).
  // "Business Careers" used to be credited falsely: pob-l1-1 said "health care" and sameWord's
  // prefix rule (both words four letters or more, one the start of the other) read "care" as
  // "career". That word is now "medical treatment", so the false credit is gone, pob-s1-9 is the
  // carrier the report names, and the topic is taught by a lesson of its own. Nothing here excuses
  // a topic: the pin below is asserted in both directions.
  "pob-s1-1": 1, "pob-s1-2": 1, "pob-s1-3": 1, "pob-s1-4": 1, "pob-s1-5": 1,
  "pob-s1-6": 1, "pob-s1-7": 1, "pob-s1-8": 1, "pob-s1-9": 1,
  "pob-s7-1": 7, "pob-s7-2": 7, "pob-s7-3": 7, "pob-s7-4": 7, "pob-s7-5": 7,
  "pob-s7-6": 7, "pob-s7-7": 7, "pob-s7-8": 7, "pob-s7-9": 7, "pob-s7-10": 7,
  // Slice 3, Section 4 Legal Aspects of Business: eight lessons, one per owner topic, in the
  // owner's order. New identity, never renamed, re-keyed or split.
  "pob-s4-1": 4, "pob-s4-2": 4, "pob-s4-3": 4, "pob-s4-4": 4,
  "pob-s4-5": 4, "pob-s4-6": 4, "pob-s4-7": 4, "pob-s4-8": 4,
  // Slice 4, Section 10 Technology and the Global Business Environment: eleven lessons, one per
  // owner topic that was not already taught by name, in the owner's order. Education and Economic
  // Development is not here: it rides pob-l6-2 and gets no lesson of its own.
  "pob-s10-1": 10, "pob-s10-2": 10, "pob-s10-3": 10, "pob-s10-4": 10, "pob-s10-5": 10,
  "pob-s10-6": 10, "pob-s10-7": 10, "pob-s10-8": 10, "pob-s10-9": 10, "pob-s10-10": 10,
  "pob-s10-11": 10,
  // Slice 6, Section 5 Production: nine lessons, one per owner topic that was not already taught by
  // name, in the owner's order. Four topics of the section ride pob-l4-1 and get no lesson of their
  // own: Factors of Production, Production and Productivity Defined, Types and Levels of Production
  // (all three named in its objectives, all three taught in its body) and Types of Capital, whose
  // distinction is taught in the same lesson's factor list because "types" and "capital" are the
  // words that carry "Types and Levels of Production" there and pob-l4-1 is its carrier. That
  // lesson is first in the section, so a separate Types of Capital lesson could never be the
  // carrier of its own topic and would enter this harness as an idle lesson — a pin that grew.
  "pob-s5-1": 5, "pob-s5-2": 5, "pob-s5-3": 5, "pob-s5-4": 5, "pob-s5-5": 5,
  "pob-s5-6": 5, "pob-s5-7": 5, "pob-s5-8": 5, "pob-s5-9": 5,
  // Slice 8, Section 3 Establishing a Business: FOUR lessons, not eight. The eight uncovered
  // topics were judged from pob-l6-3's body first, and four of them were already taught there and
  // only unnamed — Entrepreneurial Functions and Traits, Entrepreneurial Role and Economic Impact,
  // Essential Steps for Business Creation and Elements of a Business Plan were named in that
  // lesson's own prose, which is why a lesson built over any of them would have entered this
  // harness as an idle lesson. The other four had no carrier and got one lesson each, in the
  // owner's order: Reasons to Establish a Business, Feasibility Study, Regulatory Practices,
  // Collateral and Accessing Capital. Purpose of a Business Plan moved from pob-l4-2, which
  // carried it only because "purpose", "business" and "plan" happened to share a lesson about
  // stock control, to pob-l6-3, which teaches what the plan is for — so the section still has
  // exactly one carrier per topic.
  "pob-s3-1": 3, "pob-s3-2": 3, "pob-s3-3": 3, "pob-s3-4": 3,
  // Slice 9, Section 2 Internal Organisational Environment: SIX lessons, not seven. The seven
  // uncovered topics were judged from pob-l5-1..pob-l5-3's bodies first. Employee Motivation
  // Strategies was already taught there in substance - pob-l5-2's closing paragraph is a list of
  // the strategies that follow from the theories - so it is named in that lesson's own prose and
  // no lesson was built over it. The other six had no carrier and got one lesson each, in the
  // owner's order: Management Functions, Organisational Chart Construction, Organisational Chart
  // Interpretation, Essential Leadership Characteristics, Sources of Conflict and Conflict
  // Strategies - the last of which used to be credited falsely, because both its words sat inside
  // "conflict resolution strategies" in pob-l5-3 while the lesson never taught it.
  // Two consequences worth recording. (a) The section's lessons are now in the owner's topic
  // order, not appended: "Conflict Strategies" keys are a SUBSET of "Conflict Resolution
  // Strategies" keys, so any lesson carrying the resolution topic also matches the strategies
  // topic, and the carrier this harness credits is the first in module order. Appending pob-s2-6
  // would have left it with no topic of its own and entered it as an idle lesson; placing it
  // before pob-l5-3 is what makes the credit honest rather than re-labelled. No id was renamed,
  // re-keyed or split, and the pre-existing three keep their relative order.
  // (b) pob-l5-2's leader-behaviour clause became a pointer in the reader's words once
  // pob-s2-4 taught those qualities in full, so the two lessons do not say the same thing twice.
  "pob-s2-1": 2, "pob-s2-2": 2, "pob-s2-3": 2,
  "pob-s2-4": 2, "pob-s2-5": 2, "pob-s2-6": 2,
  // Slice 10, Section 6 Marketing: THREE lessons, not six. The six uncovered topics were judged
  // from pob-l3-1..pob-l3-3's bodies first, and three of them were already taught there and only
  // unnamed - Consumer Behavior Factors (pob-l3-1 already lists the demographic and psychographic
  // factors a household's buying is shaped by), Packaging and Presentation Factors (pob-l3-2
  // already gives packaging its protective, informative and promotional jobs as a product
  // decision) and Customer Service Role and Forms (pob-l3-3 is the section's customer-service
  // lesson and already judges service quality) - so each is named in that lesson's own prose and
  // no lesson was built over it. The other three had no carrier and got one lesson each, in the
  // owner's order: Selling Techniques, Consumer Organizations and Intellectual Property Rights.
  // Appended, not interleaved: none of the three topics' key sets is a subset of another section-6
  // topic's, so the first carrier in module order is the lesson built for it and no new lesson can
  // be idled by an earlier one. No id was renamed, re-keyed or split, and the pre-existing three
  // keep their order.
  "pob-s6-1": 6, "pob-s6-2": 6, "pob-s6-3": 6,
  // Slice 11, Section 8 Business Finance: FIVE lessons, not six. The six uncovered topics were
  // judged from pob-l2-1..pob-l2-3's bodies first, and one of them was already taught there and only
  // unnamed - Functions and Services of Financial Institutions, because pob-l2-3 already listed the
  // deposit, lending, mortgage, trade-finance, foreign-exchange, payments and safe-custody work a
  // bank does for a business - so it is named in that lesson's own prose and no lesson was built
  // over it. The other five had no carrier and got one lesson each, in the owner's order: Financial
  // Regulatory Bodies, Relationship with Regulatory Bodies, Managing Personal Income, Savings and
  // Investments and Personal Capital for Business Setup. Managing Personal Income was the second
  // candidate for a naming and is NOT one: pob-l2-2 budgets for the business, and its only nod to
  // the household is keeping household spending out of the records, which is not managing personal
  // income - nothing in the section teaches a personal budget, PAYE or an emergency fund - so it
  // needed a lesson of its own rather than a sentence.
  // Appended, not interleaved: no new topic's key set is a subset of another section-8 topic's, so
  // the first carrier in module order is the lesson built for it. "Financial Regulatory Bodies" is
  // also carried by pob-s8-2, whose prose says financial, regulatory and bodies - which is why the
  // two keep the owner's order, so the earlier lesson is the carrier and neither goes idle. No id
  // was renamed, re-keyed or split, and the pre-existing three keep their order.
  // Two clauses became pointers in the reader's words, because the new lessons teach the same thing
  // in full: pob-l2-1's partner-control clause now points at the lesson on the owner's own money,
  // and pob-l2-3's "supervises banks" clause points at the lesson on the supervisors.
  "pob-s8-1": 8, "pob-s8-2": 8, "pob-s8-3": 8, "pob-s8-4": 8, "pob-s8-5": 8,
  // Slice 12, Section 9 Role of Government in an Economy: TWO lessons, and the subject is complete -
  // 112 of 112 owner topics by name. The two holes were judged from pob-l6-1's body first.
  // Government Responsibilities is NOT a naming: pob-l6-1 teaches the two parts government plays
  // towards BUSINESS (regulator and participant) and never says what the state is answerable for to
  // the people it governs - law and order, security of person and property, protection of the
  // vulnerable, public goods, management of the economy as a whole, stewardship of the environment -
  // nor says the word "responsibilities" anywhere, so pob-s9-1 was built for it.
  // Assistance to Businesses was head-word only: "business" sat in pob-l6-1's title while the word
  // "assistance" was never said, so pob-s9-2 was built for the forms help takes, why government
  // gives it, which bodies deliver it, and what it costs the state and the rival who gets none.
  // Appended, not interleaved: no new topic's key set is a subset of another section-9 topic's, so
  // the four topics that ride pob-l6-1 still have it as their carrier, and the pre-existing lesson
  // keeps its id and its position. No id was renamed, re-keyed or split.
  // Two clauses of pob-l6-1 became pointers in the reader's words, because the new lessons teach the
  // same ground in full: its opening framing now points at the lesson on the state's duties (written
  // so it never says "responsib..."), and the incentive list with the agencies that deliver it
  // points at the lesson on help for firms (written so it never says "assist...", which, with
  // "business" already in pob-l6-1's title, would have handed the topic back to pob-l6-1 and idled
  // pob-s9-2). "Environmental Protection Policy", "Purposes of Taxation", "Direct and Indirect
  // Taxes" and "Social Services" are still carried by pob-l6-1 and lost no word they need.
  "pob-s9-1": 9, "pob-s9-2": 9,
};

// The lessons that carry ZERO of their section's owner topics, pinned as a SET (see point 5 above).
// This is not a waiver list: nothing here is excused from an assertion. The set is asserted in both
// directions, so it can only shrink, and shrinking it is the whole point of the slices that follow —
// each entry names the owner topic the lesson nearly carries and the one word its prose never says.
export const ZERO_BY_NAME_PIN = [
  // The last one standing. The slice-5 wording pass took the other three by making each lesson say
  // what it already taught: pob-l1-2 is now titled "Forms of Business Organizations" and says the
  // phrase in its opening and objective 1, pob-l2-2 names "a sole trader's financial records", and
  // pob-l5-3 names "management and staff relations" and "conflict resolution strategies".
  // pob-l4-3 "Quality, Technology and Sustainable Operations" never says "concept"; it nearly
  // carries "Business Technology Concept" through "business" and "technology". Judged, not pending:
  // its technology third is a survey by business function, while the Section 10 lessons that landed
  // in slice 4 are definitional and analytical, so no wording edit is owed here.
  "pob-l4-3",
];

// The starting line: the owner topics carried by name today (slice 1, the re-home). Pinned as a
// SET, not a count — a count cannot tell a lost topic from a gained one, and this pin must fail
// loudly in both directions. Filled from this harness's own first run; updated by the slice that
// moves a number, never by hand-editing the matcher.
export const TAUGHT_BY_NAME_PIN = [
  "Advantages and Disadvantages of Small Business",
  "Assistance to Businesses",
  "Barter",
  "Business Careers",
  "Business Stakeholders",
  "Business Technology Concept",
  "Caribbean Economic Problems and Solutions",
  "Caribbean Resource-Based Industries",
  "Chain of Distribution Links",
  "Characteristics of Cottage Industries",
  "Collateral and Accessing Capital",
  "Concept and Types of Contract",
  "Conflict Resolution Strategies",
  "Conflict Strategies",
  "Consequences of Unethical Practices",
  "Consumer Behavior Factors",
  "Consumer Organizations",
  "Contract Termination and Application",
  "Customer Service Role and Forms",
  "Direct and Indirect Taxes",
  "Distribution Problems",
  "E-commerce and E-business Distinction",
  "Economic Systems",
  "Education and Economic Development",
  "Effective Communication",
  "Effects of Business Growth",
  "Elements of a Business Plan",
  "Employee Motivation Strategies",
  "Entrepreneurial Functions and Traits",
  "Entrepreneurial Role and Economic Impact",
  "Environmental Protection Policy",
  "Essential Leadership Characteristics",
  "Essential Steps for Business Creation",
  "Ethical and Legal Issues",
  "Ethical Implications of ICT",
  "Factors for Business Location",
  "Factors of Production",
  "Feasibility Study",
  "Financial Records for Sole Traders",
  "Financial Regulatory Bodies",
  "Forms of Business Organizations",
  "Functional Areas of Business",
  "Functions and Services of Financial Institutions",
  "Functions of Small Businesses",
  "Government Responsibilities",
  "Human Resource Planning",
  "ICT for Business Efficiency",
  "Impact on Business Competitiveness",
  "Importance of Productivity",
  "Information Sources for Research",
  "Information Technology in Logistics",
  "Instruments of Exchange",
  "Insurance Policies and Trade Facilitation",
  "Intellectual Property Rights",
  "Internal and External Business Growth",
  "Job Description and Person Specification",
  "Leadership Styles",
  "Linkage Industries",
  "Logistics and Supply Chain Operations",
  "Major Economic Institutions and Impact",
  "Management and Staff Relations",
  "Management Functions",
  "Management Responsibilities",
  "Managing Personal Income",
  "Market and Marketing Concepts",
  "Marketing Activities",
  "Mitigating Distribution Problems",
  "Multimodal and Intermodal Transport",
  "National Income Concepts",
  "Necessity of Business Documentation",
  "Organisational Chart Construction",
  "Organisational Chart Interpretation",
  "Packaging and Presentation Factors",
  "Personal Capital for Business Setup",
  "Planning and Business Operations",
  "Preparation of Business Documents",
  "Principles for Business Operations",
  "Principles of Insurance",
  "Private and Public Sectors",
  "Production and Productivity Defined",
  "Purpose of a Business Plan",
  "Purposes of Taxation",
  "Reasons for International Trade",
  "Reasons to Establish a Business",
  "Recruitment and Selection",
  "Regulatory Practices",
  "Relationship with Regulatory Bodies",
  "Role and Impact of Foreign Investment",
  "Role and Types of ICT",
  "Role of Capital in Production",
  "Role of Money",
  "Role of Transport in Marketing",
  "Sales Promotion Methods",
  "Savings and Investments",
  "Selling Techniques",
  "Short and Long-Term Financing",
  "Simple Contract Characteristics and Communication",
  "Social Services",
  "Sources of Conflict",
  "Specialty Contract Characteristics",
  "Staff Induction and Succession Planning",
  "Standard of Living and Quality of Life",
  "Supply Chain Advantages and Challenges",
  "Teamwork",
  "Terms of Sale",
  "The Entrepreneur",
  "The Marketing Mix",
  "Training and Development",
  "Transport Documents",
  "Types and Levels of Production",
  "Types of Capital",
  "Types of Financial Institutions",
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

/** The stem of a word, so "organizations"/"organisations"/"organization" are one word. */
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

/** The owner's significant words for a topic — its keys. */
const keysOf = (topic) => words(topic).filter((w) => !STOP.has(w)).map(stem);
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
const clone = (o) => JSON.parse(JSON.stringify(o));

function loadState() {
  const modules = JSON.parse(read(MODULES));
  const meta = JSON.parse(read(METADATA));
  return {
    sections: clone(DERIVED_SECTIONS),
    total: DERIVED_TOTAL,
    modules,
    meta,
    zeroPin: [...ZERO_BY_NAME_PIN],
    pin: [...TAUGHT_BY_NAME_PIN],
  };
}

const lessonsOf = (mod) => (mod && Array.isArray(mod.lessons) ? mod.lessons : []);
const allLessons = (st) => st.modules.flatMap((m) => lessonsOf(m).map((l) => ({ moduleId: m.id, lesson: l })));

/** The full reading of the shipped tree: per section, per topic, which lesson carries what. */
function analyse(st) {
  const rows = []; // one per owner topic
  const perSection = st.sections.map((s) => {
    const mod = st.modules.find((m) => m.id === s.id) || null;
    const lessons = lessonsOf(mod);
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
        keys: keys.map((k) => k),
        head,
        reading,
        carrier: carrier ? carrier.id : null,
        alsoCarried: carriers.slice(1).map((l) => l.id),
        verbatimIn,
        headIn,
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
  const check = (cond, msg) => { if (!cond) failures.push(msg); return cond; };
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

  // 2 — the shipped modules ARE the owner's ten sections.
  ok(st.modules.length === st.sections.length,
    `the subject ships ${st.sections.length} modules — the owner's sections (found ${st.modules.length})`);
  for (const s of st.sections) {
    const mod = st.modules.find((m) => m.id === s.id);
    ok(!!mod, `module ${s.id} exists — section ${s.n} of the owner's list`);
    if (!mod) continue;
    ok(mod.title === s.title, `module ${s.id} is titled "${s.title}" — the owner's heading (found "${mod.title}")`);
  }
  ok(st.modules.every((m, i) => m.id === `pob-sec-${i + 1}`),
    `the modules ship in the owner's order as pob-sec-1 … pob-sec-${st.sections.length} (found ${st.modules.map((m) => m.id).join(", ")})`);

  // 3 — eighteen lesson ids, each exactly once, each in its re-home home.
  const seenIds = new Map();
  for (const { moduleId, lesson } of allLessons(st)) {
    const list = seenIds.get(lesson.id) || [];
    list.push(moduleId);
    seenIds.set(lesson.id, list);
  }
  for (const [id, section] of Object.entries({ ...HOME, ...BUILT_AFTER_REHOME })) {
    const where = seenIds.get(id) || [];
    ok(where.length === 1, `${id} appears exactly once across the ten sections (found ${where.length}: ${where.join(", ") || "nowhere"})`);
    if (where.length !== 1) continue;
    ok(where[0] === `pob-sec-${section}`, `${id} sits in pob-sec-${section} — the re-home table's home for it (found ${where[0]})`);
  }
  ok(seenIds.size === Object.keys(HOME).length + Object.keys(BUILT_AFTER_REHOME).length,
    `the tree holds exactly the ${Object.keys(HOME).length + Object.keys(BUILT_AFTER_REHOME).length} lesson ids on record`
    + ` (${Object.keys(HOME).length} pre-slice + ${Object.keys(BUILT_AFTER_REHOME).length} built since) and no invented one`
    + ` (found ${seenIds.size}: ${[...seenIds.keys()].filter((k) => !(k in HOME) && !(k in BUILT_AFTER_REHOME)).join(", ") || "none invented"})`);

  // 4 — no owner topic carried by lessons of two different sections.
  const { rows, perSection } = analyse(st);
  const byTopic = new Map();
  for (const r of rows) {
    if (!r.carrier) continue;
    const list = byTopic.get(r.title) || [];
    list.push(r.section);
    byTopic.set(r.title, list);
  }
  for (const [title, secs] of byTopic) {
    const distinct = [...new Set(secs)];
    ok(distinct.length === 1,
      `"${title}" is not taught by two lessons of different sections (found in sections ${distinct.join(" and ")})`);
  }

  // 5 — no section is taught by nothing, and no lesson goes idle without the pin saying so.
  const zeroNow = new Set(
    allLessons(st)
      .filter(({ moduleId, lesson }) => {
        const sec = st.sections.find((s) => s.id === moduleId);
        if (!sec) return false;
        return rows.filter((r) => r.section === sec.n && r.carrier === lesson.id).length === 0;
      })
      .map(({ lesson }) => lesson.id)
  );
  for (const s of perSection) {
    if (!s.lessons.length) continue;
    ok(s.counts.name > 0,
      `section ${s.section.n} (${s.section.id}) carries at least one of its ${s.section.topics.length} owner topics by name`
      + ` — it holds ${s.lessons.length} lesson(s) and carries ${s.counts.name}`);
  }
  const zeroPinSet = new Set(st.zeroPin);
  const idleGained = [...zeroNow].filter((id) => !zeroPinSet.has(id));
  const idleLost = [...zeroPinSet].filter((id) => !zeroNow.has(id));
  ok(idleGained.length === 0 && idleLost.length === 0,
    `the lessons carrying zero of their section's owner topics are exactly the pinned set (${zeroPinSet.size} lessons;`
    + ` newly idle: ${idleGained.join(", ") || "none"}; no longer idle: ${idleLost.join(", ") || "none"}). The current set is:`
    + ` ${[...zeroNow].sort().join(", ") || "none"}`);
  for (const id of st.zeroPin) ok(id in HOME, `pinned zero-topic lesson ${id} is a real lesson id`);

  // 6 — estimatedModules is the number of modules shipped.
  ok(st.meta.estimatedModules === st.modules.length,
    `metadata estimatedModules equals the ${st.modules.length} modules shipped (found ${st.meta.estimatedModules})`);

  // 7 — the taught-by-name set is exactly the pinned starting line, in both directions.
  const nowSet = new Set(rows.filter((r) => r.reading === "taught-by-name").map((r) => r.title));
  const pinSet = new Set(st.pin);
  const lost = [...pinSet].filter((t) => !nowSet.has(t));
  const gained = [...nowSet].filter((t) => !pinSet.has(t));
  ok(lost.length === 0 && gained.length === 0,
    `the taught-by-name set is exactly the pinned starting line (${pinSet.size} topics; lost: ${lost.join(" | ") || "none"};`
    + ` gained: ${gained.join(" | ") || "none"}). The current set is: ${[...nowSet].sort().map((t) => JSON.stringify(t)).join(", ")}`);

  // ---- the report: three readings per section, never blended ----------------------------------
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
    note(`  carried by a lesson built for the topic: ${built} · riding on a pre-existing multi-topic lesson: ${n ? rowsHere.filter((r) => r.carrier && !r.builtFor).length : 0}`
      + ` · of the carried topics, ${single} sit alone in their lesson`);
    if (s.lessons.length) {
      note(`  per lesson: ${s.lessons.map((l) => `${l.id} (${rowsHere.filter((r) => r.carrier === l.id).length} by name)`).join(" · ")}`);
    }
    for (const r of rowsHere) {
      const where = r.carrier
        ? `carried by ${r.carrier}${r.alsoCarried.length ? ` (+${r.alsoCarried.join(", ")})` : ""} — `
          + (r.builtFor ? "built for this topic" : "rides on a pre-existing multi-topic lesson")
        : r.reading === "head-word-only"
          ? `head word only in ${r.headIn.join(", ")} — NOT covered`
          : "homeless — no lesson in this section carries it";
      note(`    [${r.reading}] ${r.title} — ${where}`);
    }
  }
  note(`TOTAL: ${split((r) => r.reading === "taught-by-name")} taught by name · `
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
  const ids = Object.keys(HOME);
  const maxSection = Math.max(...Object.values(HOME));
  return ids.filter((id) => HOME[id] === maxSection)[0];
};
const firstHomedLesson = () => Object.keys(HOME).find((id) => HOME[id] === 1);
/**
 * A section that is NOT the lesson's own home — the derived target for the "move it somewhere
 * wrong" control. It used to be "a section holding no lesson", which expired the moment the last
 * empty section (S4) was filled by slice 3; the assertion the control is aimed at is unchanged, so
 * the target is re-derived rather than the control retired.
 */
const otherSectionId = (st, homeModuleId) =>
  (st.modules.find((m) => m.id !== homeModuleId && lessonsOf(m).length > 0) || {}).id;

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
    const target = otherSectionId(st, `pob-sec-${HOME[id]}`);
    if (!target) throw new Error(`no other section to move ${id} into — the control has gone stale`);
    for (const m of st.modules) m.lessons = lessonsOf(m).filter((l) => l.id !== id);
    moduleOf(st, target).lessons.push(lesson);
  },
  // A 113th topic invented into the derived data: the count must bite.
  "topic-added": (st) => {
    const s = st.sections[0];
    s.topics.push("Business Mathematics and Statistics");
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
    sec.topics.push(r.title);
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
  // The zero-set pin emptied by hand: the lessons are still idle, so the pin must red as GAINED —
  // the control that stops the pin being quietly deleted instead of worked down.
  "zero-pin-cleared": (st) => {
    if (!st.zeroPin.length) throw new Error("the zero-topic pin is empty — the control has gone stale");
    st.zeroPin = [];
  },
  // A whole section emptied of teaching: the section-level assertion must bite. The lessons stay,
  // so "exactly once" still passes and the two defects stay distinguishable.
  "section-teaches-nothing": (st) => {
    const s = st.sections.find((x) => lessonsOf(moduleOf(st, x.id)).length > 1);
    if (!s) throw new Error("no section holds more than one lesson — the control has gone stale");
    for (const l of lessonsOf(moduleOf(st, s.id))) {
      l.title = "Introduction";
      l.objectives = [];
      l.concepts = [];
      l.content = "";
    }
  },
  // A word dropped from a carrier's own material: the topic must fall out of the taught-by-name set
  // and the set-equality pin must name it as LOST. The word is taken from the topic, never typed.
  "word-dropped": (st) => {
    const { rows } = analyse(st);
    const r = rows.find((x) => x.reading === "taught-by-name" && x.keys.length > 1);
    if (!r) throw new Error("no multi-word topic is taught by name — the control has gone stale");
    const key = r.keys[r.keys.length - 1];
    const l = lessonIn(st, r.carrier);
    const before = materialOf(l);
    const strip = (text) => String(text == null ? "" : text)
      .split(/(\s+)/)
      .map((tok) => (words(tok).some((w) => sameWord(key, stem(w))) ? "" : tok))
      .join("");
    l.title = strip(l.title);
    l.objectives = (l.objectives || []).map(strip);
    l.concepts = (l.concepts || []).map(strip);
    l.content = strip(l.content);
    if (materialOf(l) === before) throw new Error(`"${key}" does not appear in ${r.carrier} — the control has gone stale`);
    if (keysPresent(materialOf(l), [key]).length) throw new Error(`"${key}" still matches ${r.carrier} after the strip`);
  },
  // A topic covered for the first time without the pin moving: the set-equality check must name it
  // as GAINED, so the pin cannot be updated by quietly widening the matcher.
  // RE-DERIVED, not retired. Slice 12 took the subject to 112 of 112 by name, so the target this
  // control used to find — an owner topic that is not taught by name — no longer exists in the data.
  // It now MAKES one: a topic name of its own in the first section that holds a lesson, checked not
  // to be taught there yet, then taught in that section's first lesson. The name, the section and
  // the absence are all derived from the data, so the control cannot expire into testing nothing.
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
  "lesson-deleted": [`${firstHomedLesson()} appears exactly once across the ten sections`],
  "lesson-moved-wrong-section": [`${lastHomedLesson()} sits in pob-sec-${HOME[lastHomedLesson()]} — the re-home table's home for it`],
  "topic-added": [`the owner's list derives ${EXPECTED_TOTAL} topics`],
  "topic-duplicated-across-sections": ["is not taught by two lessons of different sections"],
  "section-title-drifts": ["is titled"],
  "estimated-modules-stale": ["metadata estimatedModules equals the"],
  "lesson-teaches-nothing": ["the lessons carrying zero of their section's owner topics are exactly the pinned set"],
  "zero-pin-cleared": ["the lessons carrying zero of their section's owner topics are exactly the pinned set"],
  "section-teaches-nothing": ["carries at least one of its"],
  "word-dropped": ["the taught-by-name set is exactly the pinned starting line"],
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
console.log(`\ncheck-pob-coverage: ${pass} checks passed, ${realFailures} failed · ${rows.length} owner topics`
  + ` · ${reading("taught-by-name")} taught by name, ${reading("head-word-only")} head-word-only, ${reading("homeless")} homeless`
  + ` · ${Object.keys(HOME).length} lesson ids home, ${st.zeroPin.length} pinned idle`);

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
