/**
 * make.fun bounty: "One-Star Review, Written by the Cat"
 *
 * Writes the single-line entry to /output/entry.txt.
 * The /output directory only exists inside make.fun's grader sandbox.
 *
 * Node 22, no dependencies. Run: node main.ts
 */
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. Dual monitors, ergonomic chair, $1,200 standing desk—at 4 p.m. he still held standup in the box I sleep in.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY + "\n", "utf8");

console.log(`Wrote ${ENTRY.length} chars / ${ENTRY.split(/\s+/).length} words to ${OUT_FILE}`);