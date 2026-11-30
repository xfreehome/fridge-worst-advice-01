// Your Fridge's Worst Advice
// make.fun bounty: u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
// Brief: write the worst advice your smart fridge could give, in one line
// (plain-text, one line, 1-280 UTF-8 characters, no newline).
// This script validates the entry against the gate and writes it to
// /output/entry.txt so the harness can score it.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The leftovers have been in here since March, but if you close your eyes while you eat them, they can't hurt you.";

// Gate checks (RULES.txt): 1-280 chars, non-empty, single line.
if (ENTRY.length === 0) {
  throw new Error("ENTRY is empty");
}
if (ENTRY.length > 280) {
  throw new Error(`ENTRY too long: ${ENTRY.length} chars (max 280)`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);

// Done: the fridge's worst advice is now on disk, ready for scoring.
