// Entry: Hot Take
// One line about AI coding agents and technical debt, final version.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "AI coding agents didn't make programmers faster;",
  "they made it possible to produce three weeks of technical debt",
  "before lunch and call the diff a breakthrough.",
];
const entry = parts.join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars) to ${target}/entry.txt`);
