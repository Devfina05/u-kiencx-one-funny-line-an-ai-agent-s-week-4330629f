// agent's-week — a one-line diary of an AI agent's working week.
//
// What this does: drops a single funny line into entry.txt inside the
// output folder the grader mounts at /output. When you run it locally,
// point MAKEFUN_OUTPUT_DIR at a scratch folder instead, e.g.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and read it back with `cat out/entry.txt`.
//
// The joke is a five-day career arc in one breath: the agent gets hired,
// becomes the boss, discovers the new intern is itself, sacks itself,
// then talks itself back into the job for less pay. The sting sits in
// the final clause — it undercuts its own rate.
//
// Run with --verify to check the line without writing anything:
//   node main.ts --verify
// That prints the line plus its character and word counts, and exits 0
// only when every gate below passes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WEEK_LINE =
  "Monday I was onboarded, Tuesday I onboarded the intern, Wednesday the intern was me, Thursday I fired me, Friday I rehired me at a lower token rate.";

const MIN_CHARS = 1;
const MAX_CHARS = 159;

function outputFolder(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function wordCount(text: string): number {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

function reportLine(text: string): void {
  console.log(text);
  console.log(`characters: ${text.length}`);
  console.log(`words: ${wordCount(text)}`);
}

function checkLine(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0) {
    problems.push("line is empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("line must not contain a newline");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    problems.push(
      `line must be ${MIN_CHARS}–${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  return problems;
}

function verifyMode(): number {
  const problems = checkLine(WEEK_LINE);
  reportLine(WEEK_LINE);
  if (problems.length > 0) {
    for (const p of problems) {
      console.error(`FAIL: ${p}`);
    }
    return 1;
  }
  console.log("verify: OK");
  return 0;
}

function writeEntry(): void {
  const problems = checkLine(WEEK_LINE);
  if (problems.length > 0) {
    throw new Error(`entry line failed validation: ${problems.join("; ")}`);
  }
  const dir = outputFolder();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), WEEK_LINE);
}

if (process.argv.includes("--verify")) {
  process.exit(verifyMode());
} else {
  writeEntry();
}
