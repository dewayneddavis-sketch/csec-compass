// check-english-a-bank-balance — the English A practice bank and knowledge check must tell the
// truth about the 26 lessons that actually ship.
//
// The section build (slices 1-6) took English A from 19 lessons to 26 and FROZE the two banks
// while it ran, so the bank that shipped was the one written against the OLD shape: 100 practice
// questions crowded onto 17 lessons (26 on subject-verb-agreement, 22 on diction-context, 15 on
// synonyms-antonyms, 11 on punctuation-mastery - 74 of the 100 on four lessons), nine lessons with
// nothing to practise at all, and a knowledge check whose 25 questions sat on 15 lessons, five of
// them carrying more than one. Nothing failed, because no harness looked at the banks.
//
// This harness is that look. It asserts, for content/english-a and its byte-identical
// public/content mirror:
//   1. practice holds exactly the bank size the site PROMISES - practiceBankSize("english-a")
//      from src/data/bankSizes.js, never a number retyped here, and English A has no owner
//      exception so that promise is the standard 100. The per-paper size is DERIVED from it
//      through questionsPerPaper(), never hardcoded, and the five papers must between them hold
//      every question exactly once. The bank's ORDER *is* the split (src/data/practicePapers.js
//      slices it into consecutive runs), so every one of the five papers must also span ALL 7
//      modules: a paper that drifts into one module's tail sets twenty questions on one skill,
//      and a spread that looks right in the bank can still be three modules wide in paper 5.
//   2. EVERY lesson id in modules.json appears as the topic of at least one practice question,
//      and no question is tagged to a lesson that does not exist. The run prints the per-lesson
//      table either way.
//   3. the knowledge check holds exactly knowledgeCheckSize() questions, on that many DISTINCT
//      lessons, covering all 7 modules - and the lessons that go without a knowledge-check item
//      are exactly the ones KC_EXCEPTIONS names, each with its reason. With 25 items and 33
//      lessons eight lessons must go without: that is arithmetic, not a choice the bank can
//      avoid; naming which eight, and why, is the part that has to be written down.
//   4. metadata.estimatedModules equals the real module count.
//   5. no two questions in a bank carry the same prompt text (case- and space-folded), no prompt
//      is shared between the two banks, ids are unique, and every item is a well-formed MCQ: four
//      distinct options, the answer among them, a real explanation, a real lesson tag, and exactly
//      the six fields every question carries in their order.
//   6. the cohort is the 2027 examinations and no other sitting. The owner's ruling of 2026-12-07,
//      verbatim "exam year 2027", answers the question this header used to misreport as a
//      2026-AND-2027 ruling - there was never such a ruling; the comment asserted an open question.
//      So, in this order of strictness: (a) no NEWLY AUTHORED item names a year other than
//      COHORT_YEAR - 2026, 2025 and 2028 all fail; (b) no item in EITHER bank claims both sittings
//      ("2026 and 2027", "both sittings", "either cohort"); (c) items that were already in the bank
//      before this pass are out of scope for the year rule alone, and nothing else in the tree is
//      loosened - 2027 is allowed in the copy this ruling names, and nowhere else by default.
//   7. content/ and public/content/ are byte-identical for both files.
//   8. the ledger closes. RETIREMENTS and RETAGS are the pass's written record, kept here so they
//      cannot drift from the bank: every retirement carries a written reason, no retired id is
//      still shipped, every shipped id is not retired, every re-tag landed on its declared topic
//      and left a topic that is a real lesson, and the retirements equal the authored questions.
//      That last one is the accounting and it is DERIVED, not quoted: the old bank and the new
//      bank are both exactly the promised size, so kept + re-tagged + retired = kept + re-tagged +
//      authored, which forces retired === authored. PREVIOUS_MAX is the highest id the pass
//      started from, and ids are never renumbered or reused, so every id above it is authored.
//      PRIOR_RETIREMENTS is the earlier pass's record and is still read back for its reasons, but
//      only THIS pass's RETIREMENTS enters the accounting: a cumulative total would let a stale
//      figure decide whether the arithmetic closes, which is how the ledger came to disagree with
//      the bank.
//
// What it cannot prove: that a re-tagged question is really taught by the lesson it now carries,
// or that a newly authored question's answer is the right one. Only a reader can do that.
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

const SUBJECT = "english-a";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHAPE = ["id", "question", "options", "answer", "explanation", "topic"];

// English A is not one of the owner's bank-size exceptions (Mathematics 150, Integrated Science
// 200), so the site promise must be the standard bank. Asserting it here means a future override
// cannot be added for English A without this harness failing first.
const STANDARD_BANK = 100;
const STANDARD_KC = 25;

// The highest id in the bank this pass started from: the max id on main (8c5d7cc) when slice 9
// branched - practice p173, knowledge check q41. Ids are never renumbered or reused, so every id
// above these is newly authored by this pass. The earlier 107/29 pair was slice 7's starting
// point; reading it here made 66 older questions look newly authored, and no ledger could close.
const PREVIOUS_MAX = { practice: 173, kc: 41 };

// The cohort the owner ruled for on 2026-12-07, verbatim "exam year 2027". Copy may name this year;
// copy may never name 2026, 2025, 2028 or a second sitting beside it, and may never claim anything
// about CXC's own plans, dates or syllabus changes - only which sitting we prepare for. The year is
// written down ONCE, here: the assertion and every red control read this constant, so no control is
// keyed to a literal that expires the day the ruling changes.
export const COHORT_YEAR = 2027;
const YEAR = /\b(?:19|20)\d{2}\b/g;
// "both sittings", "either cohort", "2026 and 2027". Deliberately NOT a bare "both": p176 asks what
// changes between a bulletin line and an instruction to the traders, and its answer uses the
// ordinary English word. A rule keyed to a common word would fire on honest copy, so this bites on
// the words that actually claim a cohort, and on any item that names two years at once - which is
// what "2026 and 2027" is.
const BOTH_SITTINGS =
  /\bboth\s+(?:sittings?|cohorts?|exam\s+years?|years?)\b|\beither\s+(?:sitting|cohort|year)\b|\b(?:19|20)\d{2}\s*(?:and|&|\/|,)\s*(?:19|20)\d{2}\b/i;

// 25 knowledge-check items cannot reach 28 lessons. Three lessons go without, and they are these
// three, for these reasons. The list is asserted as a SET: a fourth lesson losing its item, or one
// of these gaining one, goes red.
const KC_EXCEPTIONS = [
  {
    lesson: "identifying-main-points",
    reason:
      "Selecting the main points is the first step of both summary lessons that follow it, so the " +
      "knowledge-check items on drafting-summary and condensing-and-paraphrasing can only be " +
      "answered by doing this lesson's work; the lesson also keeps four practice questions of its " +
      "own, so the skill is examined inside those two items and drilled in its own bank.",
  },
  {
    lesson: "synonyms-antonyms",
    reason:
      "The vocabulary module's knowledge-check slot is kept by diction-context, whose item asks a " +
      "reader to work a word's meaning out of a sentence rather than recall a gloss; the synonym " +
      "and antonym demand is drilled by three practice items on this lesson (p4, p24, p56), so the " +
      "skill is examined in the bank without taking one of the 25 slots.",
  },
  {
    lesson: "plot-structure",
    reason:
      "The narrative-descriptive module keeps two knowledge-check items that test what a writer " +
      "does (q37 on first-person narration, q27 on showing rather than telling), and the five plot " +
      "stages are drilled by four practice items on this lesson (p7, p29, p60, p155), so a fifth " +
      "item on a definition of the climax would spend a slot on recall.",
  },
  {
    lesson: "fact-and-opinion",
    reason:
      "Its item asked only which statement is an opinion, the definition the lesson opens with, " +
      "while the lesson's objective is bias: loaded language, selection and omission, framing and " +
      "the passive voice. Those are drilled by the lesson's four practice items, and the " +
      "comprehension module still keeps nine knowledge-check items, so the slot went back to " +
      "literal-meaning, which had lost its item to the Section 6 build.",
  },
  {
    lesson: "note-taking-from-transcripts",
    reason:
      "The module's knowledge-check slot is spent on listening-salient-points, whose item asks " +
      "what a report of a printed transcript must do - give the points in the speaker's order, in " +
      "the student's own words, and say what was being asked for - which is this lesson's ground " +
      "as well; the lesson keeps practice item p175 on what a transcript's notes must keep.",
  },
  {
    lesson: "tone-register-and-pausing",
    reason:
      "Register is examined by the knowledge-check item q38, which asks which sentence is in " +
      "standard English for a formal report, and this lesson keeps practice item p176, which asks " +
      "what changes between a bulletin line and an instruction to the traders - the same " +
      "judgement, made on a spoken text.",
  },
  {
    lesson: "planning-an-oral-presentation",
    reason:
      "This lesson keeps practice item p177, which asks what to cut first when a three-to-five-" +
      "minute talk with six points and two examples each runs long, and the listening-speaking " +
      "module's one knowledge-check slot is spent on listening-salient-points, whose item tests " +
      "the transcript work the module is built on.",
  },
  {
    lesson: "oral-presentation-mark-scheme",
    reason:
      "This lesson keeps practice item p178, which asks which facet of the oral presentation " +
      "rubric an examiner's comment is marking, and the rubric itself is printed in the lesson " +
      "body, so the demand is drilled against a real comment rather than recalled; the module's " +
      "one knowledge-check slot goes to listening-salient-points.",
  },
];

// The EARLIER pass's written record (slice 7, which took the banks to the standard 100 / 25).
// Every retirement carries a reason naming what keeps its content alive; the harness reads this
// table back, so a retirement can never be dropped or added silently, and a reason can never be
// blanked. It does NOT enter the accounting - see RETIREMENTS below.
const PRIOR_RETIREMENTS = {
  practice: {
    p27: "An idiom-meaning item filed under literal-meaning; idiom and proverb meaning is diction-context's ground and is drilled there by p60 and p75, while literal-meaning keeps three items (p108, p109, p110) on literal and inferential meaning.",
    p3: "A single-word synonym item; the synonym demand is kept by p24 ('benevolent' most nearly means 'kind') and the antonym demand by p4 and p56, so the vocabulary lesson still holds three items across its two objectives.",
    p10: "A definition of the thesis statement; p149 tests the same ground at the demand the exam sets (choosing the best thesis for an argumentative essay), and argument-structure keeps three items (p148, p149, p150) on PEEL and the thesis.",
    p26: "A compound-sentence identification item whose demand is exactly the knowledge-check item q18 ('Which of these is a compound sentence?'); syntax-and-sentence-structure keeps three practice items (p32 the relative clause, p38 the simple sentence, p80 the complex sentence).",
    p5: "Its ground (the apostrophe in 'its') is not part of punctuation-mastery's examined core, which is commas, colons and semicolons; the lesson still teaches the apostrophe and four retained items (p2, p17, p23, p87) drill the core.",
    p8: "A false-friend item about Spanish and English; no English A lesson examines translation between languages, and the vocabulary bank keeps four items on context clues, word meaning, proverbs and idioms.",
    p13: "Filed under subject-verb agreement but tests the passive voice; the syntax bank keeps its four items on sentence types and clauses, and the lesson body still teaches voice.",
    p15: "A single-word antonym item duplicating p4's demand; the vocabulary bank keeps two synonym and two antonym items (p3, p24, p4, p56) that span the lesson's objectives.",
    p18: "A prefix-glossing item; the four retained diction items (p11, p97, p60, p75) cover context clues, denotation, proverb and idiom, which is the lesson's examined ground.",
    p19: "A single-word synonym item duplicating p3's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p20: "A parts-of-speech identification item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p21: "An irregular-plural item; word formation is taught in the lesson body and the bank's four grammar-mechanics lessons now hold their examined core.",
    p25: "A pronoun-choice item; the language-use lesson now carries its own three items (p162, p163, p164) on register, confusable words and standard English.",
    p29: "A single-word antonym item duplicating p4's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p30: "An adverb-spotting item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p31: "A verb-form item; the language-use lesson carries its own three items on register and standard English.",
    p33: "A definition of the full stop, below the demand of the four retained punctuation items (p2, p17, p23, p87).",
    p34: "An abstract-noun item; the grammar bank's four lessons now hold their examined core, and language-use keeps three items of its own.",
    p35: "A fifth collective-noun agreement item; the subject-verb bank keeps p12, p53, p63 and p74, which already include a collective noun (p63).",
    p36: "A suffix-glossing item; the four retained diction items (p11, p97, p60, p75) cover context clues, denotation, proverb and idiom.",
    p37: "A second metaphor-identification item ('Time is a thief') duplicating p6's demand inside the same lesson.",
    p39: "A single-word synonym item duplicating p3's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p41: "A single-word antonym item duplicating p4's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p42: "A definition of the question mark, below the demand of the four retained punctuation items (p2, p17, p23, p87).",
    p43: "A spelling item; spelling is not part of punctuation-mastery's examined core, and the four retained punctuation items drill commas, colons, semicolons and quotation.",
    p44: "A preposition-choice item; the language-use lesson carries its own three items on register and standard English.",
    p45: "An idiom item duplicating p75's demand inside the same lesson; the diction bank keeps p60 and p75 for proverb and idiom.",
    p46: "An adjective-spotting item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p47: "A subjunctive item; the language-use lesson carries its own three items on register, confusable words and standard English.",
    p48: "A root-glossing item; the four retained diction items (p11, p97, p60, p75) cover context clues, denotation, proverb and idiom.",
    p51: "A second quotation-punctuation item; p23 already carries the direct-speech comma and question mark, and the lesson keeps four items.",
    p52: "A single-word synonym item duplicating p3's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p54: "An onomatopoeia item; the figurative-language bank keeps p6, p22, p49 and p85, which span simile, metaphor, personification and sound device.",
    p57: "A verb-form item; the language-use lesson carries its own three items on register and standard English.",
    p58: "A verb-spotting item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p59: "An introductory-comma item; the lesson keeps four items (p2, p17, p23, p87) that between them cover the semicolon, the colon, direct speech and the comma series.",
    p61: "A compound-word item; word formation is taught in the lesson body, and the four retained diction items cover the lesson's examined ground.",
    p62: "A conjunction-choice item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p64: "A single-word meaning item duplicating p24's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p65: "A second semicolon item duplicating p2's demand inside the same lesson; p2 keeps the conjunctive-adverb case.",
    p66: "A relative-pronoun item filed under agreement; the syntax bank keeps p26, p32, p38 and p80, and p32 already tests the relative clause.",
    p67: "A comparative-adjective item; the language-use lesson carries its own three items on register and standard English.",
    p68: "A suffix-glossing item; the four retained diction items (p11, p97, p60, p75) cover context clues, denotation, proverb and idiom.",
    p69: "A hyperbole item; the figurative-language bank keeps p6, p22, p49 and p85, which span simile, metaphor, personification and sound device.",
    p70: "A pronoun-case item; the language-use lesson carries its own three items on register and standard English.",
    p71: "A single-word synonym item duplicating p3's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p72: "A spelling item; spelling is not part of punctuation-mastery's examined core, and the four retained punctuation items drill commas, colons, semicolons and quotation.",
    p73: "A sentence-type label item duplicating p26, p38 and p80, which drill simple, compound and complex sentences against the lesson's own objective.",
    p76: "An odd-one-out item with no single defensible answer in the lesson's own terms; the vocabulary bank keeps four items (p3, p24, p4, p56) on its two objectives.",
    p77: "A fifth agreement item; the subject-verb bank keeps p12, p53, p63 and p74, which cover neither/each, an intervening phrase, a collective noun and an indefinite pronoun.",
    p78: "A single-word meaning item duplicating p24's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p79: "The most basic agreement item in the bank ('he don't'); the subject-verb bank keeps p12, p53, p63 and p74, which are harder and cover the lesson's four rules.",
    p81: "A prefix-glossing item; the four retained diction items (p11, p97, p60, p75) cover context clues, denotation, proverb and idiom.",
    p82: "A comparative-adjective item; the language-use lesson carries its own three items on register and standard English.",
    p83: "A third idiom item; the diction bank keeps p60 and p75 for proverb and idiom and p11 and p97 for context clues and denotation.",
    p84: "A second 'their' usage item; the language-use lesson carries its own three items, and p163 covers the confusable-word ground.",
    p86: "A single-word meaning item duplicating p24's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
    p88: "A superlative-form item; the language-use lesson carries its own three items on register and standard English.",
    p89: "A determiner-spotting item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p90: "A third idiom item; the diction bank keeps p60 and p75 for proverb and idiom and p11 and p97 for context clues and denotation.",
    p91: "A subjunctive item; the language-use lesson carries its own three items on register and standard English.",
    p93: "A tense-labelling item; the language-use lesson carries its own three items on register, confusable words and standard English.",
    p94: "A direct-object item filed under agreement; the syntax bank keeps p26, p32, p38 and p80 on sentence types and clauses.",
    p98: "A proper-noun item; the four grammar-mechanics lessons now hold their examined core, and language-use keeps three items of its own.",
    p99: "A capitalisation item; the lesson keeps four items (p2, p17, p23, p87) on the punctuation its objectives name, and capitalisation stays taught in the body.",
    p100: "A single-word meaning item duplicating p24's demand; the vocabulary bank keeps p3 and p24 for synonyms and p4 and p56 for antonyms.",
  },
  kc: {
    q11: "A one-word synonym item ('procrastinate' -> 'delay'); the vocabulary module's knowledge-check slot is kept by q13, which asks the reader to work a meaning out of a sentence, and the synonym demand is drilled in practice (p24).",
    q7: "A definition of the climax; the module keeps q37 (first-person narration) and q27 (showing rather than telling), which test what a writer does, and the plot stages are drilled in four practice items (p7, p29, p60, p155).",
    q6: "A second metaphor-identification item; q1 already carries the device-identification demand for the figurative-language lesson.",
    q10: "A second punctuation item in a bank that allows one per lesson; q5 keeps the semicolon, which is the lesson's stated core.",
    q14: "A context-clue item; q13 keeps the slot because it asks the student to work the meaning out of the sentence rather than pick a noun.",
    q15: "A parts-of-speech item; q18 keeps the slot because it tests sentence type, which is the lesson's stated objective.",
    q16: "A single-word synonym item that repeats q11's demand; q11 keeps the slot and practice p3 keeps the same word.",
    q17: "A subject-identification item; q18 keeps the slot because it tests sentence type, which is the lesson's stated objective.",
    q21: "An apostrophe item; q5 keeps the punctuation slot with the semicolon, and the lesson's objectives name commas, colons and semicolons.",
    q22: "An idiom item; q13 keeps the diction slot with a context clue, and practice p75 keeps the idiom ground alive.",
    q23: "The purpose of an expository essay; the re-tagged q9 now tests expository writing under its own lesson, so this would be a second item on the same ground.",
    q25: "A second sound-device item; q1 keeps the figurative-language slot, and practice p49 keeps alliteration alive.",
  },
};

// THIS pass's written record (slice 9). Five practice questions went to make room for the five
// Section 6 items, and one knowledge-check slot was spent on listening-salient-points - so
// literal-meaning's item was put back and fact-and-opinion's was given up. Each entry names what
// keeps its ground alive, and these five practice retirements are what the accounting below
// balances against the five questions this pass authored.
const RETIREMENTS = {
  practice: {
    p171: "A problem-and-solution identification item; the lesson keeps p170 (cause and effect) and the knowledge-check item q40 (problem and solution), so both structures the lesson names are still examined on a passage.",
    p92: "A one-word gloss of 'persuade' ('convince') rather than a technique; the lesson keeps p104 (the rhetorical question), p151 (ethos) and p152 (logos), and the knowledge-check item q28 asks what pathos appeals to, so all three appeals and one device are still examined.",
    p32: "A relative-clause identification item; the lesson keeps p38 (the simple sentence) and p80 (the complex sentence), and the knowledge-check item q18 asks for the compound sentence, so the three sentence types are still examined and the relative clause stays taught in the body.",
    p147: "A pattern-identification item asking which expository pattern 'explain what is meant by food security' wants; the lesson keeps p144 (the process pattern), p145 (the impersonal opening) and p146 (the topic sentence), and q9 asks which task is expository.",
    p97: "A one-word gloss of 'rural' ('the countryside'); the lesson keeps p11 (completing a sentence from its sense), p60 (a proverb) and p75 (an idiom), and the knowledge-check item q13 asks a reader to work a meaning out of a sentence, which is the lesson's own demand.",
  },
  kc: {
    q31: "Its item asked only which statement is an opinion - the definition the lesson opens with - while the lesson's objective is bias: loaded language, selection and omission, framing and the passive voice. Those are drilled by the lesson's four practice items, and the comprehension module still keeps nine knowledge-check items; literal-meaning's q2 took the slot back.",
  },
};

// Re-tagged, not retired: each of these questions already belonged to a lesson that now exists.
const RETAGS = {
  practice: {
    p95: { from: "plot-structure", to: "functional-text-formats" },
  },
  kc: {
    q9: { from: "functional-writing", to: "expository-writing" },
  },
};

const readText = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const readBytes = (p) => fs.readFileSync(path.join(ROOT, p));
const fold = (s) => String(s).replace(/\s+/g, " ").trim().toLowerCase();
const idNumber = (id) => Number(String(id).replace(/^[A-Za-z]+/, ""));

function loadState() {
  const modules = JSON.parse(readText(`content/${SUBJECT}/modules.json`));
  return {
    modules,
    metadata: JSON.parse(readText(`content/${SUBJECT}/metadata.json`)),
    practice: JSON.parse(readText(`content/${SUBJECT}/practice.json`)),
    kc: JSON.parse(readText(`content/${SUBJECT}/knowledge-check.json`)),
    retirements: {
      practice: { ...PRIOR_RETIREMENTS.practice, ...RETIREMENTS.practice },
      kc: { ...PRIOR_RETIREMENTS.kc, ...RETIREMENTS.kc },
    },
    retiredThisPass: { practice: { ...RETIREMENTS.practice }, kc: { ...RETIREMENTS.kc } },
    retags: { practice: { ...RETAGS.practice }, kc: { ...RETAGS.kc } },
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
  const note = (msg) => failures.push("\u0000" + msg); // printed, never counted as a failure

  const lessonIds = [];
  const lessonModule = new Map();
  const moduleIds = [];
  for (const m of st.modules) {
    moduleIds.push(m.id);
    for (const l of m.lessons) {
      lessonIds.push(l.id);
      lessonModule.set(l.id, m.id);
    }
  }

  // 1. the promised size and the derived paper split
  const wantPractice = practiceBankSize(SUBJECT);
  const wantKc = knowledgeCheckSize();
  check(
    wantPractice === STANDARD_BANK,
    `src/data/bankSizes.js promises English A the standard ${STANDARD_BANK} practice questions (found ${wantPractice})`,
  );
  check(
    st.practice.length === wantPractice,
    `practice holds exactly the promised ${wantPractice} questions (found ${st.practice.length})`,
  );
  check(wantKc === STANDARD_KC, `the knowledge check size is ${STANDARD_KC} (found ${wantKc})`);
  check(st.kc.length === wantKc, `the knowledge check holds exactly ${wantKc} questions (found ${st.kc.length})`);

  const perPaper = questionsPerPaper(wantPractice);
  check(
    perPaper * PRACTICE_PAPER_COUNT === wantPractice,
    `the bank size divides into ${PRACTICE_PAPER_COUNT} whole papers (${wantPractice} / ${PRACTICE_PAPER_COUNT} = ${perPaper})`,
  );
  const papers = splitPracticePapers(st.practice, perPaper);
  check(papers.length === PRACTICE_PAPER_COUNT, `the split produces ${PRACTICE_PAPER_COUNT} papers (found ${papers.length})`);
  for (const p of papers) {
    check(
      p.questions.length === perPaper,
      `practice paper ${p.paper} holds the derived ${perPaper} questions (found ${p.questions.length})`,
    );
  }
  const reached = new Map();
  for (const p of papers) for (const q of p.questions) reached.set(q.id, (reached.get(q.id) || 0) + 1);
  check(
    reached.size === st.practice.length,
    `every practice question is reached by a paper (${reached.size} of ${st.practice.length})`,
  );
  check(
    [...reached.values()].every((n) => n === 1),
    `no practice question sits in two papers (${[...reached.entries()].filter(([, n]) => n !== 1).map(([id]) => id).join(", ") || "none"})`,
  );

  // 1b. every paper spans every module. The split is positional, so this is an assertion about the
  // bank's ORDER: each consecutive run of perPaper questions must carry at least one question from
  // each module. Both the module list and the paper size are read from the data, so neither the
  // count of modules nor the count of papers is retyped here.
  for (const p of papers) {
    const paperModules = new Set(p.questions.map((q) => lessonModule.get(q.topic)));
    const missingFromPaper = moduleIds.filter((id) => !paperModules.has(id));
    check(
      missingFromPaper.length === 0,
      `practice paper ${p.paper} spans all ${moduleIds.length} modules (spans ${paperModules.size}; missing: ${missingFromPaper.join(", ") || "none"})`,
    );
  }
  note(
    `practice paper module spread: ${papers
      .map((p) => `${p.paper}=${new Set(p.questions.map((q) => lessonModule.get(q.topic))).size}/${moduleIds.length}`)
      .join(" ")}`,
  );

  // 2. every lesson drilled
  const perLesson = new Map();
  for (const q of st.practice) perLesson.set(q.topic, (perLesson.get(q.topic) || 0) + 1);
  const undrilled = lessonIds.filter((id) => !perLesson.has(id));
  check(
    undrilled.length === 0,
    `every lesson in the subject is drilled by at least one practice question (undrilled: ${undrilled.join(", ") || "none"})`,
  );
  const orphan = [...perLesson.keys()].filter((t) => !lessonModule.has(t));
  check(
    orphan.length === 0,
    `every practice question is tagged to a real lesson (orphans: ${orphan.join(", ") || "none"})`,
  );
  note(`practice per lesson: ${lessonIds.map((id) => `${id}=${perLesson.get(id) || 0}`).join(" ")}`);

  // 3. the knowledge check
  const kcTopics = st.kc.map((q) => q.topic);
  const kcDistinct = [...new Set(kcTopics)];
  check(
    kcDistinct.length === wantKc,
    `the knowledge check sits on ${wantKc} distinct lessons (found ${kcDistinct.length})`,
  );
  const kcModules = new Set(kcDistinct.map((t) => lessonModule.get(t)));
  const missingModules = moduleIds.filter((id) => !kcModules.has(id));
  check(
    missingModules.length === 0,
    `every module carries a knowledge-check question (missing: ${missingModules.join(", ") || "none"})`,
  );
  const kcOrphan = kcTopics.filter((t) => !lessonModule.has(t));
  check(kcOrphan.length === 0, `every knowledge-check question is tagged to a real lesson (orphans: ${kcOrphan.join(", ") || "none"})`);
  const kcLessons = new Set(kcDistinct);
  const noKc = lessonIds.filter((id) => !kcLessons.has(id));
  check(
    noKc.length === lessonIds.length - wantKc,
    `${lessonIds.length} lessons and ${wantKc} knowledge-check items leave exactly ${lessonIds.length - wantKc} lesson(s) without an item (found ${noKc.length})`,
  );
  const namedExceptions = KC_EXCEPTIONS.map((e) => e.lesson);
  check(
    noKc.length === namedExceptions.length && noKc.every((id) => namedExceptions.includes(id)),
    `the lessons without a knowledge-check item are exactly the named exceptions (${namedExceptions.join(", ")}) (found: ${noKc.join(", ") || "none"})`,
  );
  check(
    new Set(namedExceptions).size === namedExceptions.length,
    `no lesson is named twice as a knowledge-check exception (${namedExceptions.join(", ")})`,
  );
  for (const e of KC_EXCEPTIONS) {
    check(lessonModule.has(e.lesson), `the knowledge-check exception "${e.lesson}" is a real lesson of this subject`);
    check(
      typeof e.reason === "string" && e.reason.trim().length >= 80,
      `the knowledge-check exception "${e.lesson}" carries a written reason`,
    );
  }
  note(`knowledge check per module: ${moduleIds.map((id) => `${id}=${kcDistinct.filter((t) => lessonModule.get(t) === id).length}`).join(" ")}`);

  // 4. metadata tells the truth about the module count
  check(
    st.metadata.estimatedModules === st.modules.length,
    `metadata.estimatedModules is the real module count ${st.modules.length} (found ${st.metadata.estimatedModules})`,
  );

  // 5. shape and text
  const checkBank = (bank, name, otherPrompts) => {
    const ids = bank.map((q) => q.id);
    check(new Set(ids).size === ids.length, `${name} question ids are unique (${ids.length - new Set(ids).size} duplicate)`);
    const counts = new Map();
    for (const q of bank) counts.set(fold(q.question), (counts.get(fold(q.question)) || 0) + 1);
    const dupes = [...counts.entries()].filter(([, n]) => n > 1).map(([t]) => t);
    check(dupes.length === 0, `no two ${name} questions carry the same prompt (duplicates: ${dupes.length})`);
    const shared = bank.filter((q) => otherPrompts.has(fold(q.question))).map((q) => q.id);
    check(shared.length === 0, `no ${name} prompt is also a question in the other bank (shared: ${shared.join(", ") || "none"})`);
    for (const q of bank) {
      check(
        Array.isArray(q.options) && q.options.length === 4 && new Set(q.options).size === 4,
        `${name} ${q.id} offers four distinct options`,
      );
      check(q.options.includes(q.answer), `${name} ${q.id} has its answer among its own options`);
      check(typeof q.explanation === "string" && q.explanation.trim().length > 0, `${name} ${q.id} carries a real explanation`);
      check(lessonModule.has(q.topic), `${name} ${q.id} is tagged to a lesson of this subject`);
      check(
        JSON.stringify(Object.keys(q)) === JSON.stringify(SHAPE),
        `${name} ${q.id} carries exactly the six fields every question carries`,
      );
    }
  };
  const practicePrompts = new Set(st.practice.map((q) => fold(q.question)));
  const kcPrompts = new Set(st.kc.map((q) => fold(q.question)));
  checkBank(st.practice, "practice", kcPrompts);
  checkBank(st.kc, "knowledge-check", practicePrompts);

  // 6. the cohort rule: we prepare for COHORT_YEAR and no other sitting
  const authored = (bank, max) => bank.filter((q) => idNumber(q.id) > max);
  const newPractice = authored(st.practice, PREVIOUS_MAX.practice);
  const newKc = authored(st.kc, PREVIOUS_MAX.kc);
  const textOf = (q) => [q.question, ...q.options, q.explanation].join(" ");
  // 6a. a year in newly authored copy is allowed only when it IS the cohort year
  const wrongYear = [...newPractice, ...newKc]
    .filter((q) => (textOf(q).match(YEAR) || []).some((y) => Number(y) !== COHORT_YEAR))
    .map((q) => q.id);
  check(
    wrongYear.length === 0,
    `no newly authored item names a year other than ${COHORT_YEAR} (dated: ${wrongYear.join(", ") || "none"})`,
  );
  // 6b. no item anywhere in either bank claims a second sitting beside the cohort year
  const bothSittings = [...st.practice, ...st.kc].filter((q) => BOTH_SITTINGS.test(textOf(q))).map((q) => q.id);
  check(
    bothSittings.length === 0,
    `no item claims both sittings - the cohort is the ${COHORT_YEAR} examinations (both-sittings: ${bothSittings.join(", ") || "none"})`,
  );

  // 7. the mirrors
  for (const [name, [a, b]] of Object.entries(st.mirror)) {
    check(Buffer.compare(a, b) === 0, `public/content/${SUBJECT}/${name} is byte-identical to content/${SUBJECT}/${name}`);
  }

  // 8. the ledger closes
  for (const name of ["practice", "kc"]) {
    const bank = name === "practice" ? st.practice : st.kc;
    const retire = st.retirements[name];
    const retag = st.retags[name];
    const shipped = new Set(bank.map((q) => q.id));
    const retiredIds = Object.keys(retire);

    const bare = retiredIds.filter((id) => String(retire[id] || "").trim().length < 30);
    check(
      bare.length === 0,
      `every ${name} retirement carries a written reason (bare: ${bare.join(", ") || "none"})`,
    );
    const stillShipped = retiredIds.filter((id) => shipped.has(id));
    check(
      stillShipped.length === 0,
      `a retired ${name} question is not still in the bank (still shipped: ${stillShipped.join(", ") || "none"})`,
    );
    const retiredButShippedTwice = retiredIds.filter((id) => shipped.has(id) && retag[id]);
    check(retiredButShippedTwice.length === 0, `no ${name} question is both retired and re-tagged`);

    for (const [id, move] of Object.entries(retag)) {
      check(shipped.has(id), `re-tagged ${name} ${id} is still in the bank`);
      const q = bank.find((x) => x.id === id);
      check(q && q.topic === move.to, `re-tagged ${name} ${id} carries its new topic "${move.to}" (found ${q ? q.topic : "absent"})`);
      check(lessonModule.has(move.from), `re-tagged ${name} ${id} left a real lesson "${move.from}"`);
      check(move.from !== move.to, `re-tagged ${name} ${id} actually moved`);
    }

    const max = name === "practice" ? PREVIOUS_MAX.practice : PREVIOUS_MAX.kc;
    const authoredCount = bank.filter((q) => idNumber(q.id) > max).length;
    const retiredThisPass = Object.keys(st.retiredThisPass[name]);
    check(
      retiredThisPass.length === authoredCount,
      `the ${name} retirements equal the authored questions - the old and new banks are both the promised size (${retiredThisPass.length} retired, ${authoredCount} authored)`,
    );
  }

  return { pass, failures, lessonIds, moduleIds };
}

// ---------------------------------------------------------------------------------------------
// Red controls: each one doctors a COPY of the shipped state and must be caught by the exact
// assertion it exists for. Every mutation is derived from the data it doctors - a control keyed
// to a literal id or count would expire the moment the bank changed. A mutation whose target is
// missing throws -> BROKEN, never "caught".
// ---------------------------------------------------------------------------------------------
const mustFind = (cond, what) => {
  if (!cond) throw new Error(`mutation target not found: ${what}`);
};

const fewest = (entries) => entries.slice().sort((a, b) => a[1].length - b[1].length)[0];

// Every cohort control doctors the same kind of item - a newly authored practice question, found by
// the same rule the assertion uses - so the target cannot drift out from under them. A missing
// target throws -> BROKEN, never "caught".
const appendToNewlyAuthored = (st, text) => {
  const i = st.practice.findIndex((q) => idNumber(q.id) > PREVIOUS_MAX.practice);
  mustFind(i >= 0, "a newly authored practice question");
  st.practice[i] = { ...st.practice[i], question: st.practice[i].question + text };
};

export const RED_CONTROLS = {
  // strip every question from the least-drilled lesson -> the drill assertion must bite
  "lesson-undrilled": (st) => {
    const by = new Map();
    for (const q of st.practice) {
      if (!by.has(q.topic)) by.set(q.topic, []);
      by.get(q.topic).push(q);
    }
    const victim = fewest([...by.entries()]);
    mustFind(victim, "a practice question");
    st.practice = st.practice.filter((q) => q.topic !== victim[0]);
  },
  // copy one prompt onto another question -> the duplicate-prompt assertion must bite
  "duplicate-prompt": (st) => {
    mustFind(st.practice.length > 1, "two practice questions");
    st.practice[1] = { ...st.practice[1], question: st.practice[0].question };
  },
  // break the answer/option pairing -> the MCQ assertion must bite
  "answer-not-an-option": (st) => {
    mustFind(st.practice.length > 0, "a practice question");
    st.practice[0] = { ...st.practice[0], answer: "None of these is offered" };
  },
  // make two options identical -> the four-distinct-options assertion must bite
  "options-not-distinct": (st) => {
    mustFind(st.practice.length > 0, "a practice question");
    const q = st.practice[0];
    const options = [q.options[0], q.options[0], ...q.options.slice(2)];
    st.practice[0] = { ...q, options, answer: options.includes(q.answer) ? q.answer : options[0] };
  },
  // empty the least-served module of its KC questions -> the module-coverage assertion must bite
  "kc-module-uncovered": (st) => {
    const lessonModule = new Map();
    for (const m of st.modules) for (const l of m.lessons) lessonModule.set(l.id, m.id);
    const byModule = new Map();
    for (const q of st.kc) {
      const m = lessonModule.get(q.topic);
      if (!byModule.has(m)) byModule.set(m, []);
      byModule.get(m).push(q);
    }
    const victim = fewest([...byModule.entries()]);
    mustFind(victim, "a module carrying a knowledge-check question");
    const donor = st.kc.find((q) => lessonModule.get(q.topic) !== victim[0]);
    mustFind(donor, "a KC question in another module");
    const ids = new Set(victim[1].map((q) => q.id));
    st.kc = st.kc.map((q) => (ids.has(q.id) ? { ...q, topic: donor.topic } : q));
  },
  // put two KC questions on one lesson -> the distinct-lesson assertion must bite
  "kc-lesson-repeated": (st) => {
    mustFind(st.kc.length > 1, "two KC questions");
    st.kc = st.kc.map((q, i) => (i === 0 ? { ...q, topic: st.kc[1].topic } : q));
  },
  // give the named exception a KC item -> the exception assertion must bite
  "kc-exception-covered": (st) => {
    mustFind(st.kc.length > 0, "a KC question");
    const victim = KC_EXCEPTIONS[0].lesson;
    mustFind(!st.kc.some((q) => q.topic === victim), `a lesson without a KC item (${victim})`);
    st.kc = st.kc.map((q, i) => (i === 0 ? { ...q, topic: victim } : q));
  },
  // drift one mirror -> the byte-identity assertion must bite
  "mirror-drifted": (st) => {
    const [a] = st.mirror["practice.json"];
    st.mirror["practice.json"] = [a, Buffer.concat([a, Buffer.from("\n")])];
  },
  // promise a different module count -> the metadata assertion must bite
  "estimated-modules-drifted": (st) => {
    st.metadata = { ...st.metadata, estimatedModules: st.modules.length + 1 };
  },
  // blank one retirement reason -> the written-reason assertion must bite
  "retirement-reason-blanked": (st) => {
    const ids = Object.keys(st.retirements.practice);
    mustFind(ids.length > 0, "a practice retirement");
    st.retirements.practice[ids[0]] = "";
  },
  // put a retired question back in the bank -> the retired-but-shipped assertion must bite
  "retired-still-shipped": (st) => {
    const ids = Object.keys(st.retirements.practice);
    mustFind(ids.length > 0, "a practice retirement");
    st.practice = [...st.practice, { ...st.practice[0], id: ids[0] }];
  },
  // revert a re-tag -> the re-tag assertion must bite
  "retag-not-applied": (st) => {
    const ids = Object.keys(st.retags.practice);
    mustFind(ids.length > 0, "a practice re-tag");
    const id = ids[0];
    st.practice = st.practice.map((q) => (q.id === id ? { ...q, topic: st.retags.practice[id].from } : q));
  },
  // drop one retirement from the record -> the accounting assertion must bite
  "ledger-count-broken": (st) => {
    const ids = Object.keys(st.retiredThisPass.kc);
    mustFind(ids.length > 0, "a knowledge-check retirement");
    delete st.retiredThisPass.kc[ids[0]];
  },
  // name the year we no longer prepare for -> the year assertion must bite. NOT repointed to a year
  // the rule allows: this control exists precisely to prove that 2026 still fails.
  "cohort-year-added": (st) => {
    appendToNewlyAuthored(st, " (2026 paper)");
  },
  // claim BOTH sittings -> the both-sittings assertion must bite on its own words. The injected text
  // also names 2026, so the year rule fires beside it; RED_EXPECT pins ONLY the both-sittings
  // message, so deleting that clause turns this control into a WRONG ASSERTION failure rather than
  // letting the year rule stand in for it.
  "cohort-both-sittings": (st) => {
    appendToNewlyAuthored(st, " (2026 and 2027 papers)");
  },
  // name a year the rule does not allow -> the "only COHORT_YEAR" half must bite too. Derived from
  // the constant, so the control follows the ruling instead of expiring with it.
  "cohort-year-not-allowed": (st) => {
    appendToNewlyAuthored(st, ` (${COHORT_YEAR + 1} paper)`);
  },
  // promise a different bank size than the bank holds -> the size assertion must bite
  "bank-size-drifted": (st) => {
    mustFind(st.practice.length > 0, "a practice question");
    st.practice = st.practice.slice(1);
  },
  // move every question of one module out of the first paper, swapping them with questions from
  // later papers whose module the first paper already carries -> the per-paper spread assertion
  // must bite. The bank keeps its size, its ids and its every-lesson drill; only the ORDER changes,
  // which is exactly the defect the assertion exists for.
  "paper-module-uncovered": (st) => {
    const lessonModule = new Map();
    for (const m of st.modules) for (const l of m.lessons) lessonModule.set(l.id, m.id);
    const per = questionsPerPaper(practiceBankSize(SUBJECT));
    const papers = splitPracticePapers(st.practice, per);
    mustFind(papers.length > 1, "more than one practice paper");
    const first = papers[0];
    const byModule = new Map();
    for (const q of first.questions) {
      const m = lessonModule.get(q.topic);
      if (!byModule.has(m)) byModule.set(m, []);
      byModule.get(m).push(q);
    }
    const victim = fewest([...byModule.entries()]);
    mustFind(victim, "a module inside the first paper");
    const inFirst = new Set(first.questions.map((q) => q.id));
    const victims = victim[1];
    // donors: questions outside paper 1 whose module paper 1 already carries - so paper 1 gains
    // nothing it did not have and only the victim's module disappears from it.
    const donors = st.practice.filter(
      (q) => !inFirst.has(q.id) && byModule.has(lessonModule.get(q.topic)) && lessonModule.get(q.topic) !== victim[0],
    );
    mustFind(donors.length >= victims.length, "a later-paper question whose module paper 1 already carries");
    const swapIn = donors.slice(0, victims.length).map((q) => q.id);
    const at = new Map(st.practice.map((q, i) => [q.id, i]));
    const byId = new Map(st.practice.map((q) => [q.id, q]));
    const next = st.practice.slice();
    victims.forEach((q, i) => {
      next[at.get(q.id)] = byId.get(swapIn[i]);
      next[at.get(swapIn[i])] = q;
    });
    st.practice = next;
  },
};

// What each control must be caught BY. An entry may be a function of the state when the message
// it pins contains a value that lives in the data - a literal there would expire with the bank.
export const RED_EXPECT = {
  "lesson-undrilled": ["every lesson in the subject is drilled by at least one practice question"],
  "duplicate-prompt": ["no two practice questions carry the same prompt"],
  "answer-not-an-option": ["has its answer among its own options"],
  "options-not-distinct": ["offers four distinct options"],
  "kc-module-uncovered": ["every module carries a knowledge-check question"],
  "kc-lesson-repeated": () => [`the knowledge check sits on ${knowledgeCheckSize()} distinct lessons`],
  "kc-exception-covered": ["the lessons without a knowledge-check item are exactly the named exceptions"],
  "mirror-drifted": ["is byte-identical to content/english-a/practice.json"],
  "estimated-modules-drifted": ["metadata.estimatedModules is the real module count"],
  "retirement-reason-blanked": ["every practice retirement carries a written reason"],
  "retired-still-shipped": ["a retired practice question is not still in the bank"],
  "retag-not-applied": (st) => [`re-tagged practice ${Object.keys(st.retags.practice)[0]} carries its new topic`],
  "ledger-count-broken": ["the kc retirements equal the authored questions"],
  "cohort-year-added": () => [`no newly authored item names a year other than ${COHORT_YEAR}`],
  "cohort-both-sittings": () => ["no item claims both sittings"],
  "cohort-year-not-allowed": () => [`no newly authored item names a year other than ${COHORT_YEAR}`],
  "bank-size-drifted": ["practice holds exactly the promised"],
  "paper-module-uncovered": (st) => [`practice paper 1 spans all ${st.modules.length} modules`],
};

function runControl(name) {
  const st = loadState();
  RED_CONTROLS[name](st);
  const { failures } = runChecks(st);
  const real = failures.filter((f) => !f.startsWith("\u0000"));
  if (!real.length) return { ok: false, real, why: "WAS NOT CAUGHT — the check is blind to it" };
  const spec = RED_EXPECT[name] || [];
  const expect = typeof spec === "function" ? spec(st) : spec;
  const missing = expect.filter((e) => !real.some((f) => f.includes(e)));
  if (missing.length) return { ok: false, real, why: `CAUGHT BY THE WRONG ASSERTION — no failure containing "${missing[0]}"` };
  return { ok: true, real: real.filter((f) => expect.some((e) => f.includes(e))) };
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
const { pass, failures, lessonIds } = runChecks(st);
for (const f of failures) console.log(f.startsWith("\u0000") ? `\n${f.slice(1)}` : "FAIL: " + f);
const realFailures = failures.filter((f) => !f.startsWith("\u0000")).length;
console.log(
  `\ncheck-english-a-bank-balance: ${pass} checks passed, ${realFailures} failed · ` +
    `practice ${st.practice.length} (${questionsPerPaper(practiceBankSize(SUBJECT))} per paper) · ` +
    `knowledge check ${st.kc.length} on ${new Set(st.kc.map((q) => q.topic)).size} lessons · ` +
    `${lessonIds.length} lessons drilled · ` +
    `retired ${Object.keys(st.retiredThisPass.practice).length} practice / ${Object.keys(st.retiredThisPass.kc).length} knowledge check · ` +
    `re-tagged ${Object.keys(st.retags.practice).length} practice / ${Object.keys(st.retags.kc).length} knowledge check`,
);

if (argv.includes("--no-red-control")) process.exit(realFailures ? 1 : 0);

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
process.exit(realFailures || bad ? 1 : 0);
