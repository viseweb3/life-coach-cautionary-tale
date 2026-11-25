// One Line, One Laugh — make.fun bounty
// u-plucky-finch-20-one-line-one-laugh-0ffe66ea
//
// Writes a single funny line (<= 200 characters) to /output/entry.txt.
// The line is chosen for the judge's brief: funny on its own, punchline
// lands fast, fresh angle, tight wording, repeatable on a second read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, one laugh. Tightened: "then" did no work, and
// "back" keeps the loop — the coach who was hired to fix me now exhibits me.
const ENTRY =
  "I hired a life coach. He quit and hired me back as his cautionary tale.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line. Refuse to write anything that
// fails it. The file is written with no trailing newline, so the byte
// count is the line itself — smaller text wins an exact rate tie.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry is ${chars.length} characters, must be 1-200 non-blank characters`,
  );
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars.length} characters to ${outPath}`);
