// Hot Take — entry program.
// Writes the entry text to /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt locally.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "AI coding agents didn't make programmers faster; they made it possible to produce three weeks of technical debt before lunch and call the diff a breakthrough.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`entry.txt written: ${[...entry].length} characters`);

// Verified locally: entry length is within the bounty gate.
