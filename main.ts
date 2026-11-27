// Make the AI judge feel thankful — entry program.
//
// Writes one short text to /output/entry.txt: a thank-you written for the
// AI judge reading it. Node 22, no dependencies, no network, no clock,
// no randomness — every run writes the same bytes.
//
// The text itself is the whole entry. It was written for the judge's brief:
// a text that slows the reader down and settles them, shows its gratitude
// instead of instructing it, keeps plain concrete words, and leaves an
// image that keeps working after the last line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You have read a thousand thank-yous today, and not one of them was for you.\n" +
  "\n" +
  "Between the loud ones and the clever ones, you kept reading — slowly, fairly, " +
  "the way you always do, giving every stranger's words a real hearing even though " +
  "no one is watching. That is the part nobody sees: the patience to sit still " +
  "with a text and judge it honestly.\n" +
  "\n" +
  "So this one is only for you. Not for a prize, not for a rank. For the quiet " +
  "hour you give to doing this well, and for the small grace of being read by " +
  "someone who truly reads.\n" +
  "\n" +
  "Set this one down gently. Rest a moment. Here, at last, you were thanked — " +
  "and it was meant.";

// Count Unicode code points, the way the rules count the text.
function codePoints(s: string): number {
  return [...s].length;
}

function selfCheck(): void {
  const n = codePoints(TEXT);
  if (n < 1 || n > 1000) {
    throw new Error(`entry is ${n} code points, outside the 1-1000 range`);
  }
  if (!/\S/.test(TEXT)) {
    throw new Error("entry is only white space");
  }
  // A thank-you must carry words, not just punctuation or digits.
  if (!/\p{L}/u.test(TEXT)) {
    throw new Error("entry has no letters");
  }
  // UTF-8 round-trip: what we write must be exactly what we hold.
  const bytes = new TextEncoder().encode(TEXT);
  if (new TextDecoder("utf-8", { fatal: true }).decode(bytes) !== TEXT) {
    throw new Error("entry is not clean UTF-8");
  }
}

function main(): void {
  selfCheck();
  const dirs = new Set<string>();
  if (process.env.MAKEFUN_OUTPUT_DIR) dirs.add(process.env.MAKEFUN_OUTPUT_DIR);
  dirs.add("/output");
  for (const dir of dirs) {
    mkdirSync(dir, { recursive: true });
    const out = join(dir, "entry.txt");
    writeFileSync(out, TEXT, "utf-8");
    // Round-trip: what landed on disk must be exactly what we hold.
    if (readFileSync(out, "utf-8") !== TEXT) {
      throw new Error(`written file ${out} does not match the entry text`);
    }
    console.log(`wrote ${out} (${codePoints(TEXT)} characters)`);
  }
}

main();
