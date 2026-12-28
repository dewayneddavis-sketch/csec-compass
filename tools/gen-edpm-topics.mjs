#!/usr/bin/env node
// Generator: the owner's EDPM topic list -> tools/data/edpm-topics.mjs
//
// The harness must never hand-type the owner's topics and must never quote a count it did not
// compute. So the list is DERIVED here, by parsing /home/team/shared/edpm-target.md, and written
// into a data module the harness imports. Re-run this whenever the target file changes:
//
//   node tools/gen-edpm-topics.mjs [path-to-edpm-target.md]
//
// How the target file is read (its own structure, nothing invented):
//   * `## SECTION I: HEADING` opens a section. The heading is the owner's own; the DISPLAY title
//     is that heading title-cased (small words stay lower-case), which reproduces the nine titles
//     in the slice-1 brief's table.
//   * a line that is a bold phrase AND carries a time (`**Computer Software** — 4 min`) is a TOPIC
//     in its own right — the file says a bold line carrying its own minutes is a topic.
//   * a line that is a bare bold phrase (`**Computer Fundamentals**`) is a GROUP HEADING: a label,
//     not a topic. The file's own per-section counts only add up if group headings are not counted,
//     which is the check this generator performs.
//   * a `- ` bullet is a TOPIC: the text before the em dash; the minutes after it are the owner's
//     and are not a build requirement.
//   * the file's own "Counted by script:" line (I 8 · II 9 · … = 60) is parsed too, and compared
//     against what was derived. A disagreement is reported as a failure, never smoothed over.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const TARGET = process.argv[2] && !process.argv[2].startsWith("--")
  ? process.argv[2]
  : "/home/team/shared/edpm-target.md";
const OUT = path.join(root, "tools", "data", "edpm-topics.mjs");

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const romanToN = (r) => ROMAN.indexOf(r.toUpperCase()) + 1;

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
const counts = new Map(); // n -> count from the file's own "Counted by script:" line
let fileTotal = null;
let current = null;

for (const raw of lines) {
  const line = raw.trimEnd();

  const counted = line.match(/^Counted by script:\s*(.+?)\s*=\s*\*\*(\d+)\*\*/i);
  if (counted) {
    fileTotal = Number(counted[2]);
    for (const m of counted[1].matchAll(/([IVX]+)\s+(\d+)/g)) counts.set(romanToN(m[1]), Number(m[2]));
    continue;
  }

  const sec = line.match(/^##\s+SECTION\s+([IVX]+):\s*(.+)$/i);
  if (sec) {
    const n = romanToN(sec[1]);
    if (!n) throw new Error(`unknown Roman numeral "${sec[1]}" in ${TARGET}`);
    current = { n, heading: clean(sec[2]).toUpperCase(), title: displayTitle(clean(sec[2])), topics: [] };
    sections.push(current);
    continue;
  }
  if (/^#/.test(line) && !/^##\s+SECTION/i.test(line)) { current = null; continue; }
  if (!current) continue;

  if (/^\*\*[^*]+\*\*\s+[—–-]\s+\d+\s*min/.test(line)) {
    current.topics.push(beforeTime(line.replace(/^\*\*/, "").replace(/\*\*/, "")));
    continue;
  }
  if (/^\*\*[^*]+\*\*\s*$/.test(line)) continue; // a group heading: a label, not a topic
  if (/^-\s+/.test(line)) { current.topics.push(beforeTime(line.replace(/^-\s+/, ""))); continue; }
  continue;
}

if (!sections.length) throw new Error(`no sections parsed from ${TARGET} — the file's shape changed`);

// The derived counts must agree with the file's own numbers. This is the "a counter that cannot
// detect a double-count is not a counter" rule applied to the source: two independent readings of
// the same file have to land on the same numbers.
const disagreements = [];
if (fileTotal == null) disagreements.push(`the file's own "Counted by script:" line was not found in ${TARGET}`);
for (let i = 0; i < sections.length; i += 1) {
  const s = sections[i];
  if (s.n !== i + 1) disagreements.push(`section ${i + 1} carries Roman numeral ${ROMAN[s.n - 1] || s.n} — the sections are out of the owner's order`);
  if (!counts.has(s.n)) { disagreements.push(`section ${s.n} is not in the file's own counted line`); continue; }
  if (counts.get(s.n) !== s.topics.length) {
    disagreements.push(`section ${s.n} derives ${s.topics.length} topics, the file's own count says ${counts.get(s.n)}`);
  }
}
for (const n of counts.keys()) if (!sections.some((s) => s.n === n)) disagreements.push(`the file's own count names section ${n}, which the list does not have`);
const derivedTotal = sections.reduce((a, s) => a + s.topics.length, 0);
if (fileTotal != null && fileTotal !== derivedTotal) {
  disagreements.push(`the list derives ${derivedTotal} topics, the file's own total says ${fileTotal}`);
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

const total = derivedTotal;
const body = `// GENERATED FILE — do not hand-edit. Source: ${path.basename(TARGET)} (the owner's own list,
// quoted verbatim there). Regenerate with: node tools/gen-edpm-topics.mjs
//
// ${total} topics in ${sections.length} sections, derived by script. A group heading in the owner's
// list ("Computer Fundamentals") is a label, not a topic; a bold line that carries its own
// minutes ("Computer Software — 4 min") is a topic in its own right. The sections are the owner's
// Roman numerals I…IX, in the owner's order.
export const SOURCE = ${q(path.basename(TARGET))};
export const TOTAL = ${total};
export const SECTIONS = [
${sections
  .map(
    (s) => `  {
    n: ${s.n},
    id: ${q(`edpm-sec-${s.n}`)},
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
