#!/usr/bin/env node
// Harness: Human and Social Biology coverage — the owner's 94 topics against the five sections
// shipped in slice 1 (the re-home), and the starting line every later slice has to move.
//
// Authority: /home/team/shared/hsb-target.md (the owner's own list, given 2026-12-04, 94 topics in
// five sections A–E) and /home/team/shared/hsb-slice1-brief.md (the re-home table and the lead's
// rulings). The topics are NOT hand-typed here: they are derived by `tools/gen-hsb-topics.mjs` into
// `tools/data/hsb-topics.mjs`, and this harness reads that file. A count this harness prints is a
// count it computed.
//
// What it pins
//   1. the owner's list is 94 topics in 5 sections (A 13 · B 32 · C 9 · D 22 · E 18) —
//      re-derived, and compared against the numbers the target file records. A topic added, dropped
//      or double-counted in the derived data reds here. The double-count check is separate from the
//      total: a total can agree with itself while one topic sits in the list twice.
//   2. the shipped modules ARE the owner's five sections: ids `hsb-sec-a` … `hsb-sec-e` in the
//      owner's order, titles VERBATIM from the owner's headings (the doubled-S heading in the
//      owner's message reads "Life Processes" in the product title). The GAP harness
//      (check-human-social-biology-gap.mjs) pins each lesson's Play-tab set and the HEREDITY
//      harness pins the four Section C lessons' own module; this harness owns the SHAPE.
//   3. every one of the 23 live lesson ids appears EXACTLY ONCE across the five sections, and sits
//      in the section the re-home table names for it. A deleted lesson and a lesson moved to the
//      wrong section are two different defects and are caught by two different assertions.
//      Lesson ids are identity: none is renamed, re-keyed or split by the re-home.
//   4. the cross-section rule (the one that keeps the count honest): a topic counts as covered only
//      by a lesson inside ITS OWN SECTION. A topic taught by name only in another section's lesson
//      is reported as TAUGHT-ELSEWHERE, named with the lesson that carries it, and is NOT counted
//      in its own section's taught number. The assertion: no owner topic is taught by name in two
//      different sections at once, so the two readings can never both claim a topic.
//      Three cases are decided by this rule today and the harness prints each by name:
//        * Carbon Cycle and Global Warming (Section A) is mentioned in `hsb-l5-1`, an E lesson. Slice
//          E1 deepened `hsb-l5-1` to name carbon dioxide beside global warming and the water cycle,
//          so all four of that topic's keys now appear there; its reading is unchanged — it is
//          taught by name in Section A by `hsb-s1-10`, and no Section E topic moves. A mention in
//          another section is reported, never credited;
//        * Sexually Transmitted Infections (Section D) was taught only in `hsb-l6-2`, a B lesson
//          (the lead's ruling 1: the section owning the lesson's stated subject wins) →
//          taught-elsewhere in B, NOT covered for D. Slice D2 built the lesson it needed,
//          `hsb-s4-2`, so the case now reads taught-by-name in D; the case stays named here so a
//          later edit cannot quietly hand the topic back to Section B;
//        * Representing Heredity Data (Section C, a topic in its own right — owner, 2026-12-04) →
//          it was NOT given a second lesson: a lesson built for it would re-teach monohybrid
//          diagrams. Its home is `hsb-l7-2`, which slice C1 (2026-12-22) deepened with a real
//          treatment of representing the results (tables, ratios and percentages, a written
//          statement of the cross). It is now taught by name in `hsb-l7-2` and pinned in
//          TAUGHT_BY_NAME_PIN.
//   5. no lesson teaches zero topics of its own section. MEASURED: some do, and a re-home may not
//      edit prose, so they cannot be fixed here. Replaced by a STRICTER pair, not dropped: (a) every
//      section that holds a lesson must carry at least one of that section's owner topics by name,
//      and (b) the set of lessons carrying ZERO topics is PINNED, asserted in both directions, and
//      cannot grow — a slice that lets one more lesson go idle reds, and one that fixes a lesson
//      reds until the pin shrinks in that PR. There is no waiver list: nothing is excused.
//   6. `metadata.json`'s `estimatedModules` equals the number of modules actually shipped (5).
//      Nothing reads that field, which is exactly why it must be asserted here.
//   7. the set of topics taught by name today is EXACTLY the pinned starting line. Both directions
//      are asserted: a lesson edit that drops a word reds as a LOSS, and a slice that covers a new
//      topic reds as a GAIN until the pin is updated in the same PR. This is the number slice 2
//      starts from, so it must not be able to drift quietly. The starting line the brief records
//      from an earlier, looser read (49 taught · 19 mention-only · 26 homeless) is NOT this rule's
//      output and is deliberately not reproduced — the rule was not tuned to hit it. Slice D1
//      deepened the three Section D carriers (`hsb-l4-1`, `hsb-l4-2`, `hsb-l6-1`) and named the 11
//      mention-only Section D topics: the pinned set moved 67 -> 78, Section D 5 -> 16 of 22, and
//      the zero-topic pin shrank 3 -> 1 (`hsb-l1-6` only). No lesson was built, no lab changed.
//      Slices D2 and D3 then built the remaining six Section D lessons (`hsb-s4-1` … `hsb-s4-6`):
//      the pinned set moved 78 -> 81 -> 84 and Section D closes at 22 of 22 taught by name.
//      Slice E1 deepened the two Section E carriers (`hsb-l5-1` Water Supply and Pollution,
//      `hsb-l5-2` Waste Management) so that the eight Section E topics they carry are really taught
//      rather than resting on one word. No lesson was built, no id, title or lab changed, and NO PIN
//      MOVED: the pinned set stays 84, Section E stays 8 of 18 taught by name, and the ten
//      mention-only Section E topics stay mention-only (0 taught-elsewhere, 0 homeless).
//      Slice E2 built the next four Section E lessons (`hsb-s5-1` Pollution Control Methods,
//      `hsb-s5-2` Domestic Water Purification, `hsb-s5-3` Water Testing for Bacteria,
//      `hsb-s5-4` Large-Scale Water Purification), appended after hsb-l5-2 in the owner's topic
//      order: the pinned set moved 84 -> 88, Section E rose 8 -> 12 of 18 taught by name, and the
//      six remaining Section E topics stay mention-only (0 taught-elsewhere, 0 homeless).
//      Slice E3 built the next three Section E lessons (`hsb-s5-5` Domestic Refuse Disposal,
//      `hsb-s5-6` Landfills: Types and Operations, `hsb-s5-7` Impact of Solid Waste), appended
//      after hsb-s5-4 in the owner's topic order: the pinned set moved 88 -> 91, Section E rose
//      12 -> 15 of 18 taught by name, and the three remaining Section E topics stay mention-only
//      (0 taught-elsewhere, 0 homeless).
//      Slice E4 built the last three Section E lessons (`hsb-s5-8` Controlling Solid Waste
//      Volume, `hsb-s5-9` Impact of Environmental Issues on Humans, `hsb-s5-10` Environmental Data
//      Representation), appended after hsb-s5-7 in the owner's topic order: the pinned set moved
//      91 -> 94, Section E rose 15 -> 18 of 18 taught by name, and HSB closes at 94 of 94 with
//      0 mention-only, 0 taught-elsewhere and 0 homeless (0 lessons added elsewhere).
//
// The four readings, reported per section and never blended
//   * taught-by-name — THE ASSERTION. Every significant word of the owner's topic name (stop-words
//     dropped) appears in the SAME lesson of that section ("Recruitment and Selection" is carried by
//     a lesson that says both *recruitment* and *selection*). Word matching is on the stem, with
//     British/American spelling folded (our/ise/yse), so "Specialised" matches the owner's noun
//     "Specialisation" — a NAMING GAP the harness prints rather than buries: `hsb-l2-1` says
//     "specialised cells" and "levels of organisation" but never the noun "specialisation", and
//     the topic is credited on the stem today. It is to be closed by deepening that lesson's prose,
//     never by a second lesson (which would re-teach Specialised Cells and Function).
//   * taught-elsewhere — taught by name in a lesson of ANOTHER section; NOT covered for its own.
//   * mention-only — at least one, but not all, of the topic's words appear in a lesson of its own
//     section. Reported with the words found in each, NOT covered.
//   * homeless — none of the topic's words appear in its own section (whatever another section says).
//   Two word rules are probes over the shipped prose, because a significant-word matcher can be
//   fooled by a word that means something else:
//     * `transport` is a FALSE FRIEND. `hsb-l2-1` says red blood cells "maximise oxygen transport"
//       — oxygen carriage, not movement across a membrane. The rule requires the DISCRIMINATING
//       words (passive / active beside transport), so that sentence alone never credits
//       "Passive and Active Transport". This is the PoB `care`/`career` defect class.
//     * cell theory is NOT the characteristics of life. "The cell is the basic unit of life. All
//       living organisms are made of one or more cells." earns two of three keys and must NOT credit
//       "Characteristics of Living Organisms" — the seven characteristics are never named.
//   Both probes are asserted inside the real check (not just reported) and the rule they depend on
//   is state, so a red control can loosen it to ONE word and prove both assertions bite.
//
// Per topic it also prints WHICH lesson carries it, and whether that lesson was built for the topic
// or is a pre-existing multi-topic lesson the topic rides on. The owner's rules ("one lesson per
// examinable topic" and "never split a lesson id") only avoid contradicting each other if this
// distinction is visible: at slice 1 every carrier is one of the 23 pre-existing lessons.
//
// Usage
//   node tools/check-hsb-coverage.mjs                       # the real check AND every red control
//   node tools/check-hsb-coverage.mjs --red-control <name>  # one red control, on its own
//   node tools/check-hsb-coverage.mjs --no-red-control      # the real check only (the one opt-out)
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
import { SECTIONS as DERIVED_SECTIONS, TOTAL as DERIVED_TOTAL } from "./data/hsb-topics.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const SUBJECT = "human-social-biology";
const MODULES = `content/${SUBJECT}/modules.json`;
const METADATA = `content/${SUBJECT}/metadata.json`;

// ---------------------------------------------------------------------------------------------
// The numbers the target file records, re-derived from the data file above. If the target file
// changes, this harness goes red until the pin is re-derived — it never quotes a count it did not
// compute.
export const EXPECTED_TOTAL = 94;
export const EXPECTED_PER_SECTION = { 1: 13, 2: 32, 3: 9, 4: 22, 5: 18 };

// The 23 live lesson ids and the section each one lives in (the lead's re-home table, 2026-12-19).
// Lesson ids are identity: none of these is renamed, re-keyed or split by the re-home, and this
// table is how that is asserted rather than assumed.
export const HOME = {
  // A — Living Organisms and the Environment (1)
  "hsb-l2-1": 1,
  // B — Life Processes (12)
  "hsb-l1-1": 2, "hsb-l1-2": 2, "hsb-l1-3": 2, "hsb-l1-4": 2, "hsb-l1-5": 2, "hsb-l1-6": 2,
  "hsb-l3-1": 2, "hsb-l3-2": 2, "hsb-l3-3": 2, "hsb-l3-4": 2, "hsb-l6-2": 2, "hsb-l6-3": 2,
  // C — Heredity and Variation (5)
  "hsb-l2-2": 3, "hsb-l7-1": 3, "hsb-l7-2": 3, "hsb-l7-3": 3, "hsb-l7-4": 3,
  // D — Disease and Their Impact on Humans (3)
  "hsb-l4-1": 4, "hsb-l4-2": 4, "hsb-l6-1": 4,
  // E — The Impact of Health Practices on the Environment (2)
  "hsb-l5-1": 5, "hsb-l5-2": 5,
};

// The lesson ids BUILT after the re-home, and the section each one was built for. EMPTY today: this
// slice is the re-home and nothing else. A later slice that builds a lesson for a homeless topic
// adds its new id here (never to HOME, which stays the pre-slice 23), and check 3 asserts over both
// tables in both directions so an invented id or a lesson in the wrong section still fails.
export const BUILT_AFTER_REHOME = {
  // built by slice A1 (hsb-slice-a1-brief.md): the first four Section A lessons, in the owner's
  // topic order, one lesson per examinable topic. Never added to HOME, which stays the pre-slice 23.
  "hsb-s1-1": 1, "hsb-s1-2": 1, "hsb-s1-3": 1, "hsb-s1-4": 1,
  // built by slice A2 (hsb-slice-a2-brief.md): Section A topics 8-10, Photosynthesis Process,
  // Starch Production Investigation and Organism Dependence on Plants, appended after hsb-s1-4.
  "hsb-s1-5": 1, "hsb-s1-6": 1, "hsb-s1-7": 1,
  // built by slice A3 (hsb-slice-a3-brief.md): Section A topics 11-13, Food Chains and Food Webs,
  // Constructing Food Chains and Webs and Carbon Cycle and Global Warming, appended after hsb-s1-7.
  // This closes Section A: 13 of 13 taught by name.
  "hsb-s1-8": 1, "hsb-s1-9": 1, "hsb-s1-10": 1,
  // built by slice B3 (hsb-slice-b3-brief.md): Section B topics 1-3, Nutritional Data Representation,
  // Respiratory Health and Data Analysis and Blood Groups and Clotting, appended after hsb-l6-3.
  "hsb-s2-1": 2, "hsb-s2-2": 2, "hsb-s2-3": 2,
  // built by slice B4 (hsb-slice-b4-brief.md): Section B topics 4-6, Heart Diseases and Lymphatic
  // System, Skeletal System Adverse Factors and Nervous System Fundamentals, appended after hsb-s2-3.
  "hsb-s2-4": 2, "hsb-s2-5": 2, "hsb-s2-6": 2,
  // built by slice B5 (hsb-slice-b5-brief.md): Section B topics 7-8, Reflex and Voluntary Actions
  // and Reproduction Types and Systems, appended after hsb-s2-6. This closes Section B:
  // 32 of 32 taught by name.
  "hsb-s2-7": 2, "hsb-s2-8": 2,
  // built by slice D2 (hsb-slice-d2-brief.md): Section D topics 4, 6 and 8, Respiratory Diseases,
  // Sexually Transmitted Infections and STIs and Pregnancy, appended after hsb-l6-1 in the owner's
  // topic order, one lesson per examinable topic.
  "hsb-s4-1": 4, "hsb-s4-2": 4, "hsb-s4-3": 4,
  // built by slice D3 (hsb-slice-d3-brief.md): Section D topics 11, 14 and 17, Disease Impact on
  // Population, Vector Control Methods and Antibiotics and Antifungal Agents, appended after
  // hsb-s4-3 in the owner's topic order, one lesson per examinable topic. This closes Section D:
  // 22 of 22 taught by name.
  "hsb-s4-4": 4, "hsb-s4-5": 4, "hsb-s4-6": 4,
  // built by slice E2 (hsb-slice-e2-brief.md): Section E topics 4, 6, 7 and 8, Pollution Control
  // Methods, Domestic Water Purification, Water Testing for Bacteria and Large-Scale Water
  // Purification, appended after hsb-l5-2 in the owner's topic order, one lesson per examinable
  // topic. Section E rises from 8 to 12 of 18 taught by name.
  "hsb-s5-1": 5, "hsb-s5-2": 5, "hsb-s5-3": 5, "hsb-s5-4": 5,
  // built by slice E3 (hsb-slice-e3-brief.md): Section E topics 12, 13 and 14, Domestic Refuse
  // Disposal, Landfills: Types and Operations and Impact of Solid Waste, appended after hsb-s5-4
  // in the owner's topic order, one lesson per examinable topic. Section E rises from 12 to 15 of
  // 18 taught by name.
  "hsb-s5-5": 5, "hsb-s5-6": 5, "hsb-s5-7": 5,
  // built by slice E4 (hsb-slice-e4-brief.md): Section E topics 15, 17 and 18, Controlling Solid
  // Waste Volume, Impact of Environmental Issues on Humans and Environmental Data Representation,
  // appended after hsb-s5-7 in the owner's topic order, one lesson per examinable topic. This
  // closes Section E: 18 of 18 taught by name, and HSB at 94 of 94.
  "hsb-s5-8": 5, "hsb-s5-9": 5, "hsb-s5-10": 5,
};

// The lessons that carry ZERO of their section's owner topics, pinned as a SET (see point 5 above).
// Not a waiver list: nothing here is excused from an assertion. The set is asserted in both
// directions, so it can only shrink, and shrinking it is the whole point of the slices that follow.
// Filled from this harness's own first run. Slice B1 deepened hsb-l3-4 to name Deficiency Diseases
// and Food Tests, so it has left this set (6 -> 5). Slice B2 deepened hsb-l1-1 to name Skeletal
// System Structure and Function, Connective Tissues and Joints and Muscular System and Locomotion,
// so it has left this set too (5 -> 4). Slice B3 built three new Section B lessons (hsb-s2-1,
// hsb-s2-2, hsb-s2-3), each carrying its own topic by name, so none of them joins this set and the
// pinned set stays the same four. Slice B4 built hsb-s2-4, hsb-s2-5 and hsb-s2-6, each carrying its
// own topic by name, so none of them joins this set either and the pinned set is still the same four.
// Slice B5 built hsb-s2-7 and hsb-s2-8, each carrying its own topic by name, so neither joins this
// set and the pinned set is still the same four. Slice C1 deepened hsb-l7-3 to name Sex Inheritance
// and Sex-Linked Traits by name, so it has left this set too (4 -> 3); no lesson was added.
// Slice D1 deepened hsb-l4-2 (Microorganism Control, Immunity and Immunisation) and hsb-l6-1
// (Drug Use and Misuse, Societal Effects of Drug Misuse), so both have left this set too (3 -> 1);
// only hsb-l1-6 stays pinned, and no lesson was added.
export const ZERO_BY_NAME_PIN = [
  "hsb-l1-6",
];

// The starting line: the owner topics carried by name today (slice 1, the re-home). Pinned as a
// SET, not a count — a count cannot tell a lost topic from a gained one, and this pin must fail
// loudly in both directions. Filled from this harness's own first run; updated by the slice that
// moves a number, never by hand-editing the matcher. Slice B1 deepened four Section B carriers
// (hsb-l3-1, hsb-l3-2, hsb-l3-3, hsb-l3-4) and named six more topics: 46 -> 52. Slice B2 deepened
// three carriers (hsb-l1-1, hsb-l1-2, hsb-l6-2) and named the last five Section B naming gaps:
// 52 -> 57. Slice B3 built hsb-s2-1, hsb-s2-2 and hsb-s2-3 for three of the eight remaining Section B
// topics (Nutritional Data Representation, Respiratory Health and Data Analysis, Blood Groups and
// Clotting): 57 -> 60. Slice B4 built hsb-s2-4, hsb-s2-5 and hsb-s2-6 for the next three Section B
// topics (Heart Diseases and Lymphatic System, Skeletal System Adverse Factors, Nervous System
// Fundamentals): 60 -> 63. Slice B5 built hsb-s2-7 and hsb-s2-8 for the last two Section B topics
// (Reflex and Voluntary Actions, Reproduction Types and Systems): 63 -> 65, and Section B closes at
// 32 of 32. Slice C1 deepened two Section C carriers (hsb-l7-3, hsb-l7-2) and named the last two
// Section C topics (Sex Inheritance and Sex-Linked Traits, Representing Heredity Data): 65 -> 67, and
// Section C closes at 9 of 9. No lesson was built. Slice D1 deepened three Section D carriers
// (hsb-l4-1, hsb-l4-2, hsb-l6-1) and named the 11 mention-only Section D topics: 67 -> 78, and
// Section D rises from 5 to 16 of 22 taught by name (0 mention-only). No lesson was built. Slice D2
// built three Section D lessons — hsb-s4-1 (Respiratory Diseases), hsb-s4-2 (Sexually Transmitted
// Infections) and hsb-s4-3 (STIs and Pregnancy) — for the three topics that were taught-elsewhere
// in Section B: 78 -> 81, Section D 16 -> 19 of 22. Slice D3 built the last three Section D lessons
// — hsb-s4-4 (Disease Impact on Population), hsb-s4-5 (Vector Control Methods) and hsb-s4-6
// (Antibiotics and Antifungal Agents) — for the two topics that were taught-elsewhere in Section E
// and the one that was mention-only: 81 -> 84, and Section D closes at 22 of 22 taught by name
// (0 mention-only, 0 taught-elsewhere). Slice E2 built four Section E lessons — hsb-s5-1
// (Pollution Control Methods), hsb-s5-2 (Domestic Water Purification), hsb-s5-3 (Water Testing
// for Bacteria) and hsb-s5-4 (Large-Scale Water Purification) — for four of the ten mention-only
// Section E topics: 84 -> 88, Section E 8 -> 12 of 18 taught by name, and the six remaining
// Section E topics stay mention-only. Slice E3 built three more Section E lessons — hsb-s5-5
// (Domestic Refuse Disposal), hsb-s5-6 (Landfills: Types and Operations) and hsb-s5-7 (Impact of
// Solid Waste) — for three of those mention-only topics: 88 -> 91, Section E 12 -> 15 of 18 taught
// by name, and the three remaining Section E topics stay mention-only. Slice E4 built the last three
// Section E lessons — hsb-s5-8 (Controlling Solid Waste Volume), hsb-s5-9 (Impact of Environmental
// Issues on Humans) and hsb-s5-10 (Environmental Data Representation) — for the last three
// mention-only topics: 91 -> 94, and Section E closes at 18 of 18 taught by name (0 mention-only,
// 0 taught-elsewhere, 0 homeless).
export const TAUGHT_BY_NAME_PIN = [
  "Antibiotics and Antifungal Agents",
  "Balanced Diet, Malnutrition, and BMI",
  "Biodegradable and Non-Biodegradable",
  "Blood Groups and Clotting",
  "Cancers",
  "Carbon Cycle and Global Warming",
  "Causes of Pollution",
  "Cell Specialisation and Organisation",
  "Characteristics of Living Organisms",
  "Cell Structures and Organelles",
  "Chronic and Lifestyle Diseases",
  "Circulatory Structures and Blood Pressure",
  "Connective Tissues and Joints",
  "Constructing Food Chains and Webs",
  "Controlling Solid Waste Volume",
  "DNA, Chromosomes, Genes and Alleles",
  "Deficiency Diseases and Food Tests",
  "Digestion, Absorption, and Assimilation",
  "Digestive Enzymes",
  "Digestive System Structures and Functions",
  "Disease Classification",
  "Disease Data Analysis",
  "Disease Impact on Population",
  "Domestic Refuse Disposal",
  "Domestic Water Purification",
  "Drug Use and Misuse",
  "Effects of Pollutants",
  "Egestion and Excretion",
  "Endocrine System and Hormones",
  "Environmental Data Representation",
  "Environmental Pollutants",
  "Excretion and Excretory Organs",
  "Food Chains and Food Webs",
  "Gastrointestinal Diseases",
  "Gaseous Exchange and Cellular Respiration",
  "Genetic Engineering",
  "Genetic and Environmental Variation",
  "HIV/AIDS",
  "Health and Disease Definitions",
  "Heart Diseases and Lymphatic System",
  "Homeostasis and Regulation",
  "Immunity and Immunisation",
  "Impact of Environmental Issues on Humans",
  "Impact of Solid Waste",
  "Impact on Water Supplies",
  "Landfills: Types and Operations",
  "Large-Scale Water Purification",
  "Macronutrients and Micronutrients",
  "Meiosis",
  "Menstrual Cycle and Birth Process",
  "Microorganism Control",
  "Mitosis",
  "Monohybrid Inheritance",
  "Mosquito and Housefly Life Cycles",
  "Mosquito-Borne Diseases",
  "Muscular System and Locomotion",
  "Natural Selection",
  "Nervous System Fundamentals",
  "Nutritional Data Representation",
  "Organism Dependence on Plants",
  "Osmosis and Diffusion Investigations",
  "Parental Care and Birth Control",
  "Passive and Active Transport",
  "Personal Hygiene",
  "Photosynthesis Process",
  "Pollution Control Methods",
  "Reflex and Voluntary Actions",
  "Representing Heredity Data",
  "Reproduction Types and Systems",
  "Reproductive Health and Family Planning",
  "Respiratory Diseases",
  "Respiratory Health and Data Analysis",
  "Respiratory System and Breathing Mechanism",
  "Sense Organs and Eye Function",
  "Sewage Disposal Practices",
  "Sewage Treatment Methods",
  "Sex Inheritance and Sex-Linked Traits",
  "Sexually Transmitted Infections",
  "Signs and Symptoms",
  "Skeletal System Adverse Factors",
  "Skeletal System Structure and Function",
  "Societal Effects of Drug Misuse",
  "Specialised Cells and Function",
  "Starch Production Investigation",
  "STIs and Pregnancy",
  "Teeth Structure and Function",
  "The Water Cycle",
  "Tooth Decay and Oral Hygiene",
  "Transport System and Blood Components",
  "Unspecialised Cells and Microbes",
  "Vector Control Methods",
  "Vectors and Health",
  "Water and Dietary Fibre",
  "Water Testing for Bacteria",
];

// The one Section C topic the lead ruled was to get no second lesson, recorded so a later slice
// cannot quietly drop it or build a second lesson over it (see the header, point 4). Taught by name
// in hsb-l7-2 since slice C1.
export const REPRESENTING_HEREDITY_DATA = "Representing Heredity Data";

// The three cross-section cases the brief names. Each is printed by name in the report, in whatever
// bucket the rule puts it, with the lesson that mentions or teaches it elsewhere; and each is
// asserted to still be a topic of the section named here (a rename in the target file reds).
export const NAMED_CROSS_SECTION_CASES = [
  { title: "Carbon Cycle and Global Warming", sectionId: "hsb-sec-a" },
  { title: "Sexually Transmitted Infections", sectionId: "hsb-sec-d" },
  { title: REPRESENTING_HEREDITY_DATA, sectionId: "hsb-sec-c" },
];

// The two false-friend probes (see the header). Each names the topic, the section to probe in, and
// the words that identify the sentence actually shipped — the sentence itself is DERIVED from the
// loaded corpus, never typed, so if the prose changes the probe follows it (and if the sentence is
// gone the harness reds asking for the probe to be re-derived).
export const PROBES = [
  {
    name: "false friend",
    topic: "Passive and Active Transport",
    sectionId: "hsb-sec-a",
    needles: ["oxygen", "transport"],
    why: "oxygen carriage (red blood cells), not movement across a membrane",
  },
  {
    name: "cell theory",
    topic: "Characteristics of Living Organisms",
    sectionId: "hsb-sec-a",
    needles: ["basic unit of life", "living organisms"],
    why: "the cell is the basic unit of life — the seven characteristics are never named",
  },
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

/** The stem of a word, so "organisms"/"organism" and "specialised"/"specialisation" are one word. */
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

/** The owner's significant words for a topic — its keys, deduplicated ("Sex Inheritance and
 *  Sex-Linked Traits" names "sex" twice; it is one word, not a requirement met twice). */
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

/** The sentences of a piece of prose (used to lift the probe sentence out of the corpus). */
const sentencesOf = (text) => String(text || "").split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);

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
    // the counting rule, as state so a red control can loosen it to ONE word and prove the two
    // word-rule probes bite (rule.need = "all" is the shipped rule: every keyword).
    rule: { need: "all" },
    zeroPin: [...ZERO_BY_NAME_PIN],
    pin: [...TAUGHT_BY_NAME_PIN],
  };
}

const lessonsOf = (mod) => (mod && Array.isArray(mod.lessons) ? mod.lessons : []);
const allLessons = (st) => st.modules.flatMap((m) => lessonsOf(m).map((l) => ({ moduleId: m.id, lesson: l })));

/** Does a lesson credit a topic under the state's rule? "all" = every key, "any" = one key. */
const credits = (text, keys, rule) => {
  const present = keysPresent(text, keys);
  return rule.need === "all" ? present.length === keys.length : present.length >= 1;
};

/** The full reading of the shipped tree: per section, per topic, which lesson carries what. */
function analyse(st) {
  const rows = []; // one per owner topic
  const perSection = st.sections.map((s) => {
    const mod = st.modules.find((m) => m.id === s.id) || null;
    const lessons = lessonsOf(mod);
    const others = st.sections.filter((x) => x.id !== s.id)
      .map((x) => ({ section: x, lessons: lessonsOf(st.modules.find((m) => m.id === x.id)) }));
    const section = { section: s, module: mod, lessons, counts: { name: 0, elsewhere: 0, mention: 0, homeless: 0 } };
    for (const title of s.topics) {
      const keys = keysOf(title);
      const head = headOf(title);
      const carriers = [];
      const verbatimIn = [];
      const headIn = [];
      const mentionIn = [];
      let presentOwn = [];
      for (const lesson of lessons) {
        const text = materialOf(lesson);
        const present = keysPresent(text, keys);
        if (credits(text, keys, st.rule)) carriers.push(lesson);
        if (carriesVerbatim(text, title)) verbatimIn.push(lesson.id);
        if (keysPresent(text, [head]).length === 1) headIn.push(lesson.id);
        if (present.length) mentionIn.push({ id: lesson.id, present: present.map((k) => k), missing: keys.filter((k) => !present.includes(k)) });
        if (present.length > presentOwn.length) presentOwn = present;
      }
      const carrier = carriers[0] || null;
      // taught-elsewhere: credited by a lesson of ANOTHER section while nothing in its own does.
      let elsewhere = null;
      if (!carrier) {
        for (const o of others) {
          for (const lesson of o.lessons) {
            if (credits(materialOf(lesson), keys, st.rule)) { elsewhere = { lessonId: lesson.id, sectionId: o.section.id, sectionN: o.section.n, title: o.section.title }; break; }
          }
          if (elsewhere) break;
        }
      }
      // mentioned elsewhere: some (not all) of the topic's words in another section's lesson —
      // never counted as coverage, reported so the cross-section cases are named, not buried.
      const mentionedElsewhere = [];
      for (const o of others) {
        for (const lesson of o.lessons) {
          const present = keysPresent(materialOf(lesson), keys);
          if (present.length) mentionedElsewhere.push({ lessonId: lesson.id, sectionId: o.section.id, present });
        }
      }
      const reading = carrier
        ? "taught-by-name"
        : elsewhere
          ? "taught-elsewhere"
          : mentionIn.length
            ? "mention-only"
            : "homeless";
      if (reading === "taught-by-name") section.counts.name += 1;
      else if (reading === "taught-elsewhere") section.counts.elsewhere += 1;
      else if (reading === "mention-only") section.counts.mention += 1;
      else section.counts.homeless += 1;
      if (verbatimIn.length) section.counts.verbatim = (section.counts.verbatim || 0) + 1;
      rows.push({
        section: s.n,
        sectionId: s.id,
        title,
        keys,
        head,
        reading,
        carrier: carrier ? carrier.id : null,
        alsoCarried: carriers.slice(1).map((l) => l.id),
        elsewhere,
        mentionedElsewhere,
        mentionIn,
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

/**
 * The probe: a synthetic tree holding ONE lesson in the named section, its whole material being the
 * derived sentence and nothing else. Returns the topic's reading in that state.
 */
function probeReading(st, probe, sentence) {
  const p = clone(st);
  p.rule = { ...st.rule };
  for (const m of p.modules) {
    m.lessons = [{
      id: "__probe__",
      title: "Probe",
      objectives: [],
      concepts: [],
      content: m.id === probe.sectionId ? sentence : "",
    }];
  }
  const row = analyse(p).rows.find((r) => r.sectionId === probe.sectionId && r.title === probe.topic);
  return row || null;
}

/**
 * The shipped passage a probe lifts out of the corpus, derived (never typed). A single sentence is
 * tried first; then runs of 2 or 3 consecutive sentences, because a probe's statement can be two
 * sentences ("The cell is the basic unit of life." + "All living organisms are made of one or more
 * cells.") and a one-sentence window would miss it.
 */
function probeSentence(st, probe) {
  for (const { lesson } of allLessons(st)) {
    const ss = sentencesOf(lesson.content); // the lesson body only: a concept chip is not a sentence
    for (let w = 1; w <= 3; w += 1) {
      for (let i = 0; i + w <= ss.length; i += 1) {
        const s = ss.slice(i, i + w).join(" ");
        const f = fold(s);
        if (probe.needles.every((n) => f.includes(fold(n)))) return { sentence: s, lessonId: lesson.id };
      }
    }
  }
  return null;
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
  ok(st.sections.some((s) => s.topics.includes(REPRESENTING_HEREDITY_DATA)),
    `the owner's list still carries "${REPRESENTING_HEREDITY_DATA}" — the topic the owner confirmed in its own right`);
  for (const c of NAMED_CROSS_SECTION_CASES) {
    const sec = st.sections.find((s) => s.id === c.sectionId);
    ok(!!sec && sec.topics.includes(c.title),
      `the named cross-section case "${c.title}" is still a topic of ${c.sectionId} in the owner's list`);
  }

  // 2 — the shipped modules ARE the owner's five sections.
  ok(st.modules.length === st.sections.length,
    `the subject ships ${st.sections.length} modules — the owner's sections (found ${st.modules.length})`);
  for (const s of st.sections) {
    const mod = st.modules.find((m) => m.id === s.id);
    ok(!!mod, `module ${s.id} exists — section ${s.n} of the owner's list (${s.title})`);
    if (!mod) continue;
    ok(mod.title === s.title, `module ${s.id} is titled "${s.title}" — the owner's heading (found "${mod.title}")`);
  }
  ok(st.modules.every((m, i) => m.id === st.sections[i].id),
    `the modules ship in the owner's order as ${st.sections.map((s) => s.id).join(", ")} (found ${st.modules.map((m) => m.id).join(", ")})`);

  // 3 — the 23 lesson ids, each exactly once, each in its re-home home.
  const seenIds = new Map();
  for (const { moduleId, lesson } of allLessons(st)) {
    const list = seenIds.get(lesson.id) || [];
    list.push(moduleId);
    seenIds.set(lesson.id, list);
  }
  const ON_RECORD = { ...HOME, ...BUILT_AFTER_REHOME };
  for (const [id, section] of Object.entries(ON_RECORD)) {
    const where = seenIds.get(id) || [];
    ok(where.length === 1, `${id} appears exactly once across the five sections (found ${where.length}: ${where.join(", ") || "nowhere"})`);
    if (where.length !== 1) continue;
    const homeId = st.sections.find((s) => s.n === section)?.id || `hsb-sec-${section}`;
    ok(where[0] === homeId, `${id} sits in ${homeId} — the re-home table's home for it (found ${where[0]})`);
  }
  ok(seenIds.size === Object.keys(ON_RECORD).length,
    `the tree holds exactly the ${Object.keys(ON_RECORD).length} lesson ids on record`
    + ` (${Object.keys(HOME).length} pre-slice + ${Object.keys(BUILT_AFTER_REHOME).length} built since) and no invented one`
    + ` (found ${seenIds.size}: ${[...seenIds.keys()].filter((k) => !(k in ON_RECORD)).join(", ") || "none invented"})`);

  // 4 — the cross-section rule: a topic taught by name in two different sections at once cannot be
  // attributed honestly, so it is an assertion, not a reading.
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
  // and no topic counted as taught-elsewhere may also be credited in its own section
  for (const r of rows) ok(!(r.carrier && r.elsewhere),
    `"${r.title}" is not both taught by name in its own section and credited elsewhere`);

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
  for (const id of st.zeroPin) ok(id in ON_RECORD, `pinned zero-topic lesson ${id} is a real lesson id`);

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

  // 8 — the two word rules, asserted on the shipped prose (never merely reported).
  for (const probe of PROBES) {
    const found = probeSentence(st, probe);
    ok(!!found, `${probe.name}: the probe sentence for "${probe.topic}" (${probe.needles.join(" + ")}) is in the corpus — it has gone missing or been reworded, so the probe must be re-derived`);
    if (!found) continue;
    const row = probeReading(st, probe, found.sentence);
    ok(!!row, `${probe.name}: "${probe.topic}" is one of the owner's topics in ${probe.sectionId}`);
    if (!row) continue;
    ok(row.reading !== "taught-by-name",
      `${probe.name}: "${probe.topic}" is NOT credited by the sentence "${found.sentence}" alone`
      + ` (${probe.why}) — it read ${row.reading} with ${row.mentionIn.length ? `word(s) ${row.mentionIn.map((m) => m.present.join("+")).join("; ")}` : "no word present"}`);
  }

  // ---- the report: four readings per section, never blended --------------------------------
  note(`THE COUNTING RULE THIS HARNESS APPLIES (stated, not implied):`);
  note(`  TAUGHT-BY-NAME — every significant word of the owner's topic name (stop-words dropped) appears`);
  note(`    in the SAME lesson of the topic's OWN section. Words match on the stem with British/American`);
  note(`    spelling folded (our/ise/yse), and a prefix rule for words of four letters or more. A lesson's`);
  note(`    title, objectives, concepts and body are read; its Play-tab lab is not.`);
  note(`  TAUGHT-ELSEWHERE — taught by name in a lesson of ANOTHER section and nowhere in its own. NOT`);
  note(`    covered for its own section.`);
  note(`  MENTION-ONLY — at least one, not all, of the topic's words appear in its own section. NOT covered.`);
  note(`  HOMELESS — none of the topic's words in its own section (whatever another section says).`);
  note(`  NAMING CONVENTION — the topic counts as covered where the stem matches, not only the exact noun,`);
  note(`    so "Specialised Cells and Function"'s neighbour "Cell Specialisation and Organisation" is`);
  note(`    credited today from "specialised"/"organisation" while the noun *specialisation* is never said;`);
  note(`    that is a naming gap to close by deepening hsb-l2-1's prose, never by a second lesson.`);
  const split = (pred) => rows.filter(pred).length;
  for (const s of perSection) {
    const n = s.section.topics.length;
    const rowsHere = rows.filter((r) => r.section === s.section.n);
    const single = rowsHere.filter((r) => r.carrier && rowsHere.filter((x) => x.carrier === r.carrier).length === 1).length;
    const built = rowsHere.filter((r) => r.builtFor).length;
    note(`SECTION ${s.section.n}${s.section.letter} ${s.section.title} (${s.section.id}) — ${s.lessons.length} lesson(s), ${n} owner topics`);
    note(`  taught by name   ${s.counts.name}/${n}   ← THE ASSERTION`);
    note(`  mention-only     ${s.counts.mention}/${n}   (NOT covered)`);
    note(`  taught-elsewhere ${s.counts.elsewhere}/${n}   (NOT covered for this section)`);
    note(`  homeless         ${s.counts.homeless}/${n}`);
    note(`  taught verbatim  ${s.counts.verbatim || 0}/${n}   (reported, never the assertion)`);
    note(`  carried by a lesson built for the topic: ${built} · riding on a pre-existing multi-topic lesson: ${rowsHere.filter((r) => r.carrier && !r.builtFor).length}`
      + ` · of the carried topics, ${single} sit alone in their lesson`);
    if (s.lessons.length) {
      note(`  per lesson: ${s.lessons.map((l) => `${l.id} (${rowsHere.filter((r) => r.carrier === l.id).length} by name)`).join(" · ")}`);
    }
    for (const r of rowsHere) {
      let where;
      if (r.carrier) {
        where = `carried by ${r.carrier}${r.alsoCarried.length ? ` (+${r.alsoCarried.join(", ")})` : ""} — `
          + (r.builtFor ? "built for this topic" : "rides on a pre-existing multi-topic lesson");
      } else if (r.reading === "taught-elsewhere") {
        where = `TAUGHT ELSEWHERE in ${r.elsewhere.sectionId} (${r.elsewhere.title}) by ${r.elsewhere.lessonId} — NOT covered for section ${r.section}`;
      } else if (r.reading === "mention-only") {
        where = `mention-only in ${r.mentionIn.map((m) => `${m.id} says ${m.present.join("+")}, never ${m.missing.join("+")}`).join("; ")} — NOT covered`;
      } else {
        where = "homeless — no lesson in this section carries any of its words";
      }
      note(`    [${r.reading}] ${r.title} — ${where}`);
    }
  }
  note(`TOTAL: ${split((r) => r.reading === "taught-by-name")} taught by name · `
    + `${split((r) => r.reading === "mention-only")} mention-only · `
    + `${split((r) => r.reading === "taught-elsewhere")} taught-elsewhere · `
    + `${split((r) => r.reading === "homeless")} homeless`
    + ` — of ${rows.length} owner topics in ${st.sections.length} sections`);
  // the cross-section cases, printed by name: every taught-elsewhere row, then the three the brief
  // names — each with the lesson that mentions or teaches it elsewhere, whatever bucket it is in.
  const elsewhereRows = rows.filter((r) => r.reading === "taught-elsewhere");
  note(`TAUGHT-ELSEWHERE FOR THEIR OWN SECTION (${elsewhereRows.length}): ${elsewhereRows.length
    ? elsewhereRows.map((r) => `"${r.title}" (section ${r.section} ${r.sectionId}) → taught in ${r.elsewhere.sectionId} by ${r.elsewhere.lessonId}`).join(" · ")
    : "none"}`);
  note(`CROSS-SECTION CASES, NAMED:`);
  for (const c of NAMED_CROSS_SECTION_CASES) {
    const r = rows.find((x) => x.title === c.title);
    if (!r) { note(`  "${c.title}" — NOT FOUND in the derived list`); continue; }
    const elsewhere = r.elsewhere
      ? `taught by name in ${r.elsewhere.sectionId} by ${r.elsewhere.lessonId}`
      : r.mentionedElsewhere.length
        ? `mentioned in ${[...new Set(r.mentionedElsewhere.map((m) => `${m.sectionId} by ${m.lessonId} (${m.present.join("+")})`))].join(", ")} — never taught by name there`
        : "no word of it in any other section";
    note(`  "${r.title}" (section ${r.section} ${r.sectionId}) reads ${r.reading} — ${elsewhere} — `
      + (r.reading === "taught-by-name" ? `covered for its own section by ${r.carrier}` : "NOT covered for its own section"));
  }
  const rep = rows.find((r) => r.title === REPRESENTING_HEREDITY_DATA);
  if (rep) {
    note(`  RULING RECORDED for "${REPRESENTING_HEREDITY_DATA}": it must NOT get a second lesson (that would re-teach monohybrid`
      + ` diagrams). Its home is hsb-l7-2, which slice C1 deepened with a real treatment of representing the results`
      + ` (tables, ratios and percentages, a written statement of the cross); it reads ${rep.reading} there today.`);
  }
  for (const probe of PROBES) {
    const found = probeSentence(st, probe);
    const row = found ? probeReading(st, probe, found.sentence) : null;
    note(`WORD RULE (${probe.name}): "${probe.topic}" reads ${row ? row.reading : "?"} against the sentence`
      + ` ${found ? `"${found.sentence}" (${found.lessonId})` : "(not found)"} — ${probe.why}. NEVER credited.`);
  }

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
/** A section that is NOT the lesson's own home — derived, for the "move it somewhere wrong" control. */
const otherSectionId = (st, homeModuleId) =>
  (st.modules.find((m) => m.id !== homeModuleId && lessonsOf(m).length > 0) || {}).id;
/** The first topic of a section that is taught by name today — derived. */
const taughtTopicIn = (rows, sectionId, needKeys = 2) =>
  rows.find((r) => r.sectionId === sectionId && r.reading === "taught-by-name" && r.keys.length >= needKeys) || null;

export const RED_CONTROLS = {
  // A 95th topic invented into the derived data: the count must bite.
  "topic-added": (st) => {
    st.sections[0].topics.push("Ecology Fieldwork");
    st.total = st.sections.reduce((a, x) => a + x.topics.length, 0);
  },
  // One topic put into its own section twice: the total stays right only if the double-count is
  // detected separately — the assertion class is the double-count, not the total.
  "topic-doubled-in-section": (st) => {
    const s = st.sections[0];
    s.topics.push(s.topics[0]);
  },
  // A topic moved from one section to another: the per-section count must bite while the total
  // still agrees with itself.
  "section-count-drifts": (st) => {
    const from = st.sections[0];
    const to = st.sections[1];
    if (!from.topics.length) throw new Error("section 1 holds no topic — the control has gone stale");
    to.topics.push(from.topics.pop());
  },
  // A section title drifting off the owner's heading.
  "section-title-drifts": (st) => {
    const m = st.modules.find((x) => lessonsOf(x).length > 0);
    if (!m) throw new Error("no non-empty module — the control has gone stale");
    m.title = `${m.title} (Draft)`;
  },
  // A module id renamed back to the old shape: the section-id assertion must bite.
  "module-id-renamed": (st) => {
    const m = st.modules.find((x) => x.id !== "hsb-sec-a") || st.modules[0];
    if (!m) throw new Error("no module — the control has gone stale");
    m.id = "hsb-mod-2";
  },
  // A lesson deleted: the "exactly once" assertion must bite.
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
    const target = otherSectionId(st, st.sections.find((s) => s.n === HOME[id]).id);
    if (!target) throw new Error(`no other section to move ${id} into — the control has gone stale`);
    for (const m of st.modules) m.lessons = lessonsOf(m).filter((l) => l.id !== id);
    moduleOf(st, target).lessons.push(lesson);
  },
  // A 24th lesson id invented under a section: "no invented id" must bite.
  "lesson-invented": (st) => {
    const m = st.modules.find((x) => lessonsOf(x).length > 0);
    if (!m) throw new Error("no section holds a lesson — the control has gone stale");
    m.lessons.push({ id: "hsb-l9-1", title: "Introduction", objectives: [], concepts: [], content: "" });
  },
  // One owner topic taught by name in a second section as well: every per-section number can be
  // recomputed and still look right, so only the cross-section assertion catches it.
  "topic-duplicated-across-sections": (st) => {
    const { rows } = analyse(st);
    const r = rows.find((x) => x.reading === "taught-by-name" && x.keys.length >= 2);
    if (!r) throw new Error("no multi-word topic is taught by name — the control has gone stale");
    const other = st.modules.find((m) => m.id !== r.sectionId && lessonsOf(m).length > 0);
    if (!other) throw new Error("no other section holds a lesson — the control has gone stale");
    const host = lessonsOf(other)[0];
    host.content = `${host.content}\n\n${r.title}.`;
    const sec = st.sections.find((s) => s.id === other.id);
    if (sec.topics.includes(r.title)) throw new Error(`"${r.title}" is already a topic of ${other.id} — the control has gone stale`);
    sec.topics.push(r.title);
    st.total = st.sections.reduce((a, x) => a + x.topics.length, 0);
    const after = analyse(st).rows.find((x) => x.sectionId === other.id && x.title === r.title);
    if (!after || after.reading !== "taught-by-name") throw new Error(`"${r.title}" is not taught in ${other.id} after the injection — the control has gone stale`);
  },
  // estimatedModules left stale — the number nothing reads.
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
  // The zero-set pin emptied by hand: the lessons are still idle, so the pin must red as GAINED.
  "zero-pin-cleared": (st) => {
    if (!st.zeroPin.length) throw new Error("the zero-topic pin is empty — the control has gone stale");
    st.zeroPin = [];
  },
  // A whole section emptied of teaching: the section-level assertion must bite while the lessons stay.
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
  // Derived from the section with the MOST lessons, and skips a topic that would still be credited
  // elsewhere, so the control always breaks exactly one topic's own-section credit.
  "word-dropped": (st) => {
    const { rows } = analyse(st);
    const r = rows.find((x) => x.reading === "taught-by-name" && x.keys.length > 1 && x.keys.every((k) => k.length >= 4))
      || rows.find((x) => x.reading === "taught-by-name" && x.keys.length > 1);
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
  // as GAINED. The topic name, the section and the absence are all derived from the data, so the
  // control cannot expire into testing nothing.
  "coverage-gained-unpinned": (st) => {
    const mod = st.modules.find((m) => lessonsOf(m).length > 0);
    if (!mod) throw new Error("no section holds a lesson — the control has gone stale");
    const sec = st.sections.find((s) => s.id === mod.id);
    if (!sec) throw new Error(`section ${mod.id} is not in the owner's list — the control has gone stale`);
    const taughtInSection = (title) =>
      lessonsOf(mod).some((x) => credits(materialOf(x), keysOf(title), st.rule));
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
  // The word rule loosened to ONE word: both word-rule probes must bite. This is the red control the
  // brief requires for the `transport` false friend — the oxygen-transport sentence alone must never
  // credit "Passive and Active Transport", and the cell-theory sentence must never credit
  // "Characteristics of Living Organisms".
  "rule-loosened-one-word": (st) => {
    st.rule.need = "any";
  },
};

// What each control must be caught BY — one ARRAY per control, every control pinned.
export const RED_EXPECT = {
  "topic-added": [`the owner's list derives ${EXPECTED_TOTAL} topics`],
  "topic-doubled-in-section": ["no topic is listed twice inside one section"],
  "section-count-drifts": ["holds 13 owner topics"],
  "section-title-drifts": ["is titled"],
  "module-id-renamed": ["exists — section"],
  "lesson-deleted": [`${firstHomedLesson()} appears exactly once across the five sections`],
  "lesson-moved-wrong-section": [`${lastHomedLesson()} sits in ${(() => { const n = HOME[lastHomedLesson()]; return `hsb-sec-${"abcde"[n - 1]}`; })()} — the re-home table's home for it`],
  "lesson-invented": ["and no invented one"],
  "topic-duplicated-across-sections": ["is not taught by two lessons of different sections"],
  "estimated-modules-stale": ["metadata estimatedModules equals the"],
  "lesson-teaches-nothing": ["the lessons carrying zero of their section's owner topics are exactly the pinned set"],
  "zero-pin-cleared": ["the lessons carrying zero of their section's owner topics are exactly the pinned set"],
  "section-teaches-nothing": ["carries at least one of its"],
  "word-dropped": ["the taught-by-name set is exactly the pinned starting line"],
  "coverage-gained-unpinned": ["the taught-by-name set is exactly the pinned starting line"],
  "rule-loosened-one-word": ["false friend:", "cell theory:"],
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
console.log(`\ncheck-hsb-coverage: ${pass} checks passed, ${realFailures} failed · ${rows.length} owner topics`
  + ` · ${reading("taught-by-name")} taught by name, ${reading("mention-only")} mention-only,`
  + ` ${reading("taught-elsewhere")} taught-elsewhere, ${reading("homeless")} homeless`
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
