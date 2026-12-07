#!/usr/bin/env node
// Generator: the owner's Principles of Business topic list -> tools/data/pob-topics.mjs
//
// The harness must never hand-type the owner's topics and must never quote a count it did not
// compute. So the list is DERIVED here, by parsing /home/team/shared/pob-target.md, and written
// into a data module the harness imports. Re-run this whenever the target file changes:
//
//   node tools/gen-pob-topics.mjs [path-to-pob-target.md]
//
// How the target file is read (its own structure, nothing invented):
//   * `### SECTION n: HEADING` opens a section. The heading is the owner's own; the DISPLAY title
//     is that heading title-cased (small words stay lower-case), which reproduces the section
//     titles in the file's own "Derived counts" table.
//   * a line that is a bold phrase AND carries a time (`**Economic Systems** — 6 min`) is a TOPIC
//     in its own right — the file says a topic with no sub-bullets is counted once.
//   * a line that is a bare bold phrase (`**Exchange and Payment Systems**`) is a GROUP HEADING:
//     a label, not a topic. The file's own per-section counts only add up if group headings are
//     not counted, which is the check `--verify` performs.
//   * a `- ` bullet is a TOPIC: the text before the em dash; the minutes after it are the owner's
//     and are not a build requirement.
//   * the "OWNER ADDITION" block at the end of the file adds its bullets to the section its prose
//     names (`SECTION 2`), because that block is an addition to the list, not part of the verbatim
//     block above.
//   * the "Derived counts" table is parsed too, and compared against what was derived. A
//     disagreement is reported as a failure, never smoothed over.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const TARGET = process.argv[2] && !process.argv[2].startsWith("--")
  ? process.argv[2]
  : "/home/team/shared/pob-target.md";
const OUT = path.join(root, "tools", "data", "pob-topics.mjs");

const SMALL = new Set(["and", "or", "of", "the", "in", "a", "an", "for", "to", "on", "at", "by"]);
const displayTitle = (heading) =>
  heading
    .toLowerCase()
    .split(/\s+/)
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

const clean = (s) => s.replace(/\s+/g, " ").trim();
/** The topic text of a bullet or standalone-bold line: everything before the time. */
const beforeTime = (s) => clean(s.split(/\s+[—–-]\s+/)[0]);

const text = fs.readFileSync(TARGET, "utf8");
const lines = text.split("\n");

const sections = []; // { n, heading, title, topics: [] }
const counts = new Map(); // n -> count from the file's own "Derived counts" table
let mode = "pre"; // pre | list | counts | addition
let current = null;
let additionSection = null;

for (const raw of lines) {
  const line = raw.trimEnd();

  if (/^##\s+The owner's list, verbatim/i.test(line)) { mode = "list"; continue; }
  if (/^##\s+Derived counts/i.test(line)) { mode = "counts"; continue; }
  if (/^##\s+OWNER ADDITION/i.test(line)) { mode = "addition"; additionSection = null; continue; }

  if (mode === "counts") {
    const m = line.match(/^\|\s*(\d+)\s+[^|]+\|\s*(\d+)\s*\|/);
    if (m) counts.set(Number(m[1]), Number(m[2]));
    continue;
  }

  if (mode === "list") {
    const sec = line.match(/^###\s+SECTION\s+(\d+):\s*(.+)$/i);
    if (sec) {
      current = { n: Number(sec[1]), heading: clean(sec[2]).toUpperCase(), title: displayTitle(clean(sec[2])), topics: [] };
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

  if (mode === "addition") {
    if (additionSection == null) {
      const named = line.match(/SECTION\s+(\d+):/i);
      if (named) additionSection = Number(named[1]);
    }
    if (additionSection == null) continue;
    if (/^\*\*[^*]+\*\*\s*$/.test(line)) continue; // the addition's own group heading
    if (/^-\s+/.test(line)) {
      const target = sections.find((s) => s.n === additionSection);
      if (!target) throw new Error(`the addition block names section ${additionSection}, which the list does not have`);
      target.topics.push(beforeTime(line.replace(/^-\s+/, "")));
    }
    continue;
  }
}

if (!sections.length) throw new Error(`no sections parsed from ${TARGET} — the file's shape changed`);

// The derived counts must agree with the file's own table. This is the "a counter that cannot
// detect a double-count is not a counter" rule applied to the source: two independent readings of
// the same file have to land on the same numbers.
const disagreements = [];
for (const s of sections) {
  if (!counts.has(s.n)) { disagreements.push(`section ${s.n} is not in the file's derived-counts table`); continue; }
  if (counts.get(s.n) !== s.topics.length) {
    disagreements.push(`section ${s.n} derives ${s.topics.length} topics, the file's table says ${counts.get(s.n)}`);
  }
}
for (const n of counts.keys()) if (!sections.some((s) => s.n === n)) disagreements.push(`the table counts section ${n}, which the list does not have`);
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

const total = sections.reduce((a, s) => a + s.topics.length, 0);
const body = `// GENERATED FILE — do not hand-edit. Source: ${path.basename(TARGET)} (the owner's own list,
// quoted verbatim there). Regenerate with: node tools/gen-pob-topics.mjs
//
// ${total} topics in ${sections.length} sections, derived by script. A group heading in the owner's
// list ("Exchange and Payment Systems") is a label, not a topic; a bold line that carries its own
// minutes ("Economic Systems — 6 min") is a topic in its own right. The five HR topics the owner
// added on 2026-12-05 come from the addition block at the end of the target file and land in
// section 2.
export const SOURCE = ${q(path.basename(TARGET))};
export const TOTAL = ${total};
export const SECTIONS = [
${sections
  .map(
    (s) => `  {
    n: ${s.n},
    id: ${q(`pob-sec-${s.n}`)},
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
fs.writeFileSync(OUT, body);
console.log(`wrote ${path.relative(root, OUT)} — ${total} topics in ${sections.length} sections`);
for (const s of sections) console.log(`  ${String(s.n).padStart(2)} ${s.title} — ${s.topics.length}`);
