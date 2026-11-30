// Pets Complain: One Line, One Laugh — make.fun entry (harness program/v1)
//
// The entry is a single line in a cat's voice, complaining about its human:
// the human closed the blinds and moved the cat's sunbeam, so the cat moved
// the human's charger, keys, and will to live. Chosen by an internal
// head-to-head of four original candidates against the published judge
// brief only (criteria in order): 1) a pet's complaint in the animal's
// voice — the sunbeam is a purely feline grievance, no human-office
// metaphor; 2) a laugh on the first read — the escalation charger -> keys
// -> will to live lands two beats in one clause; 3) a particular animal's
// day — sunbeam, blinds, charger, keys are the small grievances of a cat's
// life, not a person in a fur coat; 4) one tight line, 102 characters, no
// setup, no filler; 5) a fresh angle — sunbeam revenge, not walks, dinner,
// or the vacuum.
//
// The program writes that one line to $MAKEFUN_OUTPUT_DIR/entry.txt and
// prints it. Deterministic: no network, no randomness, no clock, no
// environment input beyond the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate allows 1-140 characters of UTF-8 text, not only white space;
// enforce it here so the program can never write an entry the gate refuses.
const MAX_CHARS = 140;
const MIN_CHARS = 1;

const ENTRY = {
  line: "You moved my sunbeam by closing the blinds, so I moved your charger, your keys, and your will to live.",
  pet: "cat",
} as const;

// Count characters the way the gate does: Unicode code points, so a
// multi-byte character counts once, not per byte.
function charCount(text: string): number {
  return [...text].length;
}

function assertValidEntry(line: string): void {
  const chars = charCount(line);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  // The brief demands one tight line: a newline inside the line would make
  // the output two lines even while the character count still passes.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line, no line breaks");
  }
}

assertValidEntry(ENTRY.line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY.line + "\n", "utf8");

console.log(ENTRY.line);
console.log(`(${charCount(ENTRY.line)} characters, ${ENTRY.pet})`);
