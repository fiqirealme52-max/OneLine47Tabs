import { mkdirSync, writeFileSync } from "node:fs";

// 47 Tabs, One Typo entry: one line, the funniest reason an AI agent opened 47 browser tabs to fix a single typo.
// The line is fixed text: no date, random choice, or environment input affects it.
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "I opened 47 tabs to fix one typo because every tab was a hypothesis and a scientist never closes a hypothesis mid-experiment.";

// The gate requires 1-200 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error("line must be 1-200 characters of non-whitespace text");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
