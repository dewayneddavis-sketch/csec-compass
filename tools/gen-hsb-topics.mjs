#!/usr/bin/env node
// Generator: the owner's Human & Social Biology topic list -> tools/data/hsb-topics.mjs
//
// The harness must never hand-type the owner's topics and must never quote a count it did not
// compute. So the list is DERIVED here, by parsing /home/team/shared/hsb-target.md, and written
// into a data module the harness imports. Re-run this whenever the target file changes:
//
//   node tools/gen-hsb-topics.mjs [path-to-hsb-target.md]
//
// How the target file is read (its own structure, nothing invented):
//   * `### SECTION X: HEADING` opens a section, X being a letter (A…E). The DISPLAY title is that
//     heading title-cased (small words stay lower-case), which reproduces the section titles in the
//     file's own "Derived counts" table and the owner's module titles verbatim. The module id is
//     `hsb-sec-<x>` (lower-case letter), the id convention Principles of Business uses with digits.
//   * the heading in the owner's message carried a doubled final S — `LIFE PROCESSESS`. The file
//     records that in its own notes; the product title is "Life Processes", so displayTitle folds
//     `processess` -> `processes` here rather than shipping the typo into the product.
//   * a line that is a bold phrase AND carries a time (`**Disease Impact on Population** — 6 min`)
//     is a TOPIC in its own right — the file says a topic with no sub-bullets is counted once.
//   * a line that is a bare bold phrase (`**Cells and Organisation**`, `**Un-headed (arrived run
//     together in the message)**`) is a GROUP HEADING: a label, not a topic. The file's own
//     per-section counts only add up if group headings are not counted, which `--verify` checks.
//   * a `- ` bullet is a TOPIC: the text before the em dash; the minutes after it are the owner's
//     and are not a build requirement.
//   * the "Derived counts" table is parsed too, and compared against what was derived. A
//     disagreement is reported as a failure, never smoothed over.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const TARGET = process.argv[2] && !process.argv[2].startsWith("--")
  ? process.argv[2]
  : "/home/team/shared/hsb-target.md";
const OUT = path.join(root, "tools", "data", "hsb-topics.mjs");

const SMALL = new Set(["and", "or", "of", "the", "in", "a", "an", "for", "to", "on", "at", "by"]);
const displayTitle = (heading) =>
  heading
    .toLowerCase()
    .replace(/\bprocessess\b/g, "processes") // the owner's message's doubled final S — see the header
    .split(/\s+/)
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

const clean = (s) => s.replace(/\s+/g, " ").trim();
/** The topic text of a bullet or standalone-bold line: everything before the time. */
const beforeTime = (s) => clean(s.split(/\s+[—–-]\s+/)[0]);

const text = fs.readFileSync(TARGET, "utf8");
const lines = text.split("\n");

const sections = []; // { letter, n, heading, title, topics: [] }
const counts = new Map(); // letter -> count from the file's own "Derived counts" table
let statedTotal = null;
let mode = "pre"; // pre | list | counts
let current = null;

for (const raw of lines) {
  const line = raw.trimEnd();

  if (/^##\s+The owner's list, verbatim/i.test(line)) { mode = "list"; continue; }
  if (/^##\s+Derived counts/i.test(line)) { mode = "counts"; continue; }

  if (mode === "counts") {
    const row = line.match(/^\|\s*([A-E])\s+[^|]+\|\s*(\d+)\s*\|/);
    if (row) { counts.set(row[1], Number(row[2])); continue; }
    const tot = line.match(/^\|\s*\*\*total\*\*\s*\|\s*\*\*(\d+)\*\*\s*\|/i);
    if (tot) statedTotal = Number(tot[1]);
    continue;
  }

  if (mode === "list") {
    const sec = line.match(/^###\s+SECTION\s+([A-Z]):\s*(.+)$/i);
    if (sec) {
      const letter = sec[1].toUpperCase();
      current = {
        letter,
        n: sections.length + 1,
        heading: clean(sec[2]).toUpperCase(),
        title: displayTitle(clean(sec[2])),
        topics: [],
      };
      sections.push(current);
      continue;
    }
    if (!current) continue;
    if (/^\*\*[^*]+\*\*\s+[—–-]\s+\d+\s*min/.test(line)) {
      current.topics.push(beforeTime(line.replace(/^\*\*/, "").replace(/\*\*/, "")));
      continue;
    }
    if (/^\*\*[^*]+\*\*\s*$/.test(line)) continue; // a group heading: a label, not a topic
    if (/^-\s+/.test(line)) { current.topics.push(beforeTime(line.replace(/^-\s+/, ""))); continue; }
    continue;
  }
}

if (!sections.length) throw new Error(`no sections parsed from ${TARGET} — the file's shape changed`);

// The derived counts must agree with the file's own table. Two independent readings of the same
// file have to land on the same numbers.
const disagreements = [];
const derivedTotal = sections.reduce((a, s) => a + s.topics.length, 0);
for (const s of sections) {
  if (!counts.has(s.letter)) { disagreements.push(`section ${s.letter} is not in the file's derived-counts table`); continue; }
  if (counts.get(s.letter) !== s.topics.length) {
    disagreements.push(`section ${s.letter} derives ${s.topics.length} topics, the file's table says ${counts.get(s.letter)}`);
  }
}
for (const letter of counts.keys()) {
  if (!sections.some((s) => s.letter === letter)) disagreements.push(`the table counts section ${letter}, which the list does not have`);
}
if (statedTotal != null && statedTotal !== derivedTotal) {
  disagreements.push(`the list derives ${derivedTotal} topics, the file's stated total says ${statedTotal}`);
}
if (disagreements.length) {
  console.error("DERIVATION DISAGREES WITH THE TARGET FILE:");
  for (const d of disagreements) console.error("  " + d);
  process.exit(1);
}

const esc = (s) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/[\u0080-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
const q = (s) => `"${esc(s)}"`;

const body = `// GENERATED FILE — do not hand-edit. Source: ${path.basename(TARGET)} (the owner's own list,
// quoted verbatim there). Regenerate with: node tools/gen-hsb-topics.mjs
//
// ${derivedTotal} topics in ${sections.length} sections, derived by script. A group heading in the owner's
// list ("Cells and Organisation") is a label, not a topic; a bold line that carries its own minutes
// ("Disease Impact on Population — 6 min") is a topic in its own right. The heading the owner's
// message doubled the final S on (LIFE PROCESSESS) reads "Life Processes" as the product title.
export const SOURCE = ${q(path.basename(TARGET))};
export const TOTAL = ${derivedTotal};
export const SECTIONS = [
${sections
  .map(
    (s) => `  {
    n: ${s.n},
    letter: ${q(s.letter)},
    id: ${q(`hsb-sec-${s.letter.toLowerCase()}`)},
    title: ${q(s.title)},
    heading: ${q(s.heading)},
    topics: [
${s.topics.map((t) => `      ${q(t)},`).join("\n")}
    ],
  },`
  )
  .join("\n")}
];
export const TOPICS = SECTIONS.flatMap((s) => s.topics.map((title) => ({ section: s.n, sectionId: s.id, title })));
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : null;
if (before === body) {
  console.log(`unchanged ${path.relative(root, OUT)} — ${derivedTotal} topics in ${sections.length} sections`);
} else {
  fs.writeFileSync(OUT, body);
  console.log(`wrote ${path.relative(root, OUT)} — ${derivedTotal} topics in ${sections.length} sections`);
}
for (const s of sections) console.log(`  ${s.letter} ${s.title} (${`hsb-sec-${s.letter.toLowerCase()}`}) — ${s.topics.length}`);
