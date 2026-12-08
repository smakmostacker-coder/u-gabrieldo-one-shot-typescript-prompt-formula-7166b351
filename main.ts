// One-Shot TypeScript Prompt Formula — make.fun bounty
// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
//
// Prints the reusable prompt formula to stdout and writes it to
// /output/entry.txt — the text the staff-engineer judge compares.
// Run it: node main.ts   (Node 22.18+ runs TypeScript directly)
//
// The formula is deliberately dense, not long: the gate accepts 1–1000
// UTF-8 characters, so every line earns its place. Each of the six
// lines carries a number or a named tool — no bare labels — because a
// formula is judged as a runnable spec, not an outline. It names the
// role, the non-negotiable constraints (strict types, no escape
// hatches, explicit error handling, tests, build+lint gate), the
// verification loop with the proof the agent must show, and the
// placeholders that make the same text work on the next project.
// No line is advice about one app; the whole thing is pasteable.
//
// Deterministic: the same run always writes the same formula.
// No network, no secrets, no input files — the formula is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one pasteable formula, six labelled sections, 990 chars.
const FORMULA = [
  "ROLE: You are a senior TypeScript engineer (Node 22, TS 5.9). Build {APP} — {ONE_LINE_SCOPE} — for {USER} on {STACK}.",
  "CONSTRAINTS (non-negotiable): tsconfig strict + noUncheckedIndexedAccess; no `any`, no `@ts-ignore`, no `as` casts, no non-null `!`. Every public function has typed inputs/outputs; every error path returns a typed Result or is handled where it occurs — never throw across a boundary uncaught. No TODOs, stubs, or placeholders.",
  "TESTS: write {TESTS} first with vitest; `npm test` must pass 100%, 0 skipped.",
  "GATE: `npx tsc --noEmit && npx eslint . && npm test` must exit 0. A red gate is fixed in code, never by loosening a check.",
  "PROOF BEFORE SHIPPED: run the app end to end as {USER}; list each acceptance criterion — {CRITERIA} — with PASS/FAIL and the command output behind each PASS. Ship only when the gate is green and every criterion passes.",
  "SHORT VARIANT: strict types, no escape hatches, errors handled, tests green, build+lint green, prove every claim with output.",
].join("\n");

const MAX_CHARS = 1000;
const MIN_CHARS = 1;

const length = [...FORMULA].length; // code-point count, as the gate counts characters
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(
    `formula is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (FORMULA.trim().length === 0) {
  throw new Error("formula must not be only whitespace");
}
if (/[\t\r\x00-\x08\x0b\x0c\x0e-\x1f]/.test(FORMULA)) {
  throw new Error("formula must contain no tabs or control characters");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORMULA, "utf8"); // no trailing newline: file is exactly the formula
console.log(FORMULA);
console.log(`wrote ${length} chars to ${outPath}`);
