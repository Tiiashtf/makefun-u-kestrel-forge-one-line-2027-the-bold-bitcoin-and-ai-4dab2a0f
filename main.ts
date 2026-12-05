// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun competition: u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
//
// The entry is a single bold, checkable prediction about Bitcoin and AI in
// 2027. This program writes exactly that one line to /output/entry.txt.
//
// The line commits to two falsifiable claims a reader in 2027 can check:
//   1. Bitcoin's closing price for 2027 is above $250,000.
//   2. Before 31 December 2027, an AI agent has earned its first
//      $1,000,000 of revenue on-chain.
// Both are concrete (a price threshold, a dollar threshold, a date), both
// name Bitcoin, AI and 2027, and neither hedges: either the numbers land
// or the line is wrong.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin closes 2027 above $250,000, and an AI agent earns its first $1 million in on-chain revenue by 31 December 2027.";

// The gate allows 1-180 characters; the line is 119.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`prediction line is ${LINE.length} chars, must be 1-180`);
}
if (LINE.trim().length === 0) {
  throw new Error("prediction line must not be only whitespace");
}

// The grader hands us /output; honour an override for local testing.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// Read back what we wrote: the file the judge sees must be exactly the line.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the prediction line");
}
