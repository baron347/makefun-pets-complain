// Pets Complain: One Line, One Laugh — make.fun entry (harness program/v1)
//
// The entry is a single line in a cat's voice, complaining about its human:
// the 3 a.m. water-glass knock, reframed as the only meeting on the cat's
// calendar. The program writes that one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// and prints it. Deterministic: no network, no randomness, no clock, no
// environment input beyond the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I knocked your water glass off the counter at 3 a.m. It wasn't an accident — it was the only meeting on my calendar all week.";

// The gate allows 1–140 characters of UTF-8 text, not only white space;
// enforce it here so the program can never write an entry the gate refuses.
if ([...LINE].length < 1 || [...LINE].length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-140 non-blank characters, got ${[...LINE].length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

console.log(LINE);
