// Funniest One-Line Excuse for Hitting Snooze
// Writes one sentence asking an alarm for five more minutes of sleep.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a sleepy bargain with the alarm, built on the idea that
// leaving the pillow now would undo real emotional progress.
const line =
  "Please, alarm, five more minutes: my pillow and I are in couples therapy, and we're finally making progress.";

function validate(text: string): void {
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("entry must not be blank or padded with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry must not contain links");
  }
  if (!/five more minutes/i.test(text)) {
    throw new Error("entry must ask for five more minutes");
  }
  const sentenceEnds = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`(${line.length} characters)`);
