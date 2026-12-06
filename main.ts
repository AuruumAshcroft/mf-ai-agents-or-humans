// AI Agents or Humans: One Line — Who Earns More by 2027?
// Entry program for the make.fun bounty
// u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d
//
// Writes ONE line (at most 280 characters) picking a side — AI agents or
// humans earn more by 2027 — with its sharpest reason, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Runs on Node 22.18+ (TypeScript run as-is).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027 AI agents earn more than humans: one agent makes 10,000 sales calls a day for pennies, while a human makes fifty and calls it a good day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate, mirroring the sealed scorer: entry must be 1–280 chars of UTF-8
// text, not only whitespace. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry invalid: ${ENTRY.length} chars, must be 1..280 non-blank`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
