// cat-review-one-liner
//
// Writes the one line a cat would write reviewing its human's life
// choices — career, hours, money — judged entirely through feline
// priorities (the food bowl, the rent, dinner).
//
//   node main.ts
//
// Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, workshopped from 12 candidates and picked for cat voice
// first, then comic timing, originality and economy:
//   - Voice: the cat reframes the human's own word ("hustle") and judges
//     the career through the food bowl — the human is staff, the cat is
//     the landlord collecting what it is owed.
//   - Timing: the list escalates (dawn, midnight, the bowl), then two
//     short hammer sentences land the laugh exactly where the line
//     chooses to stop — "The rent is due. So is my dinner."
//   - Economy: 148 characters, 29 words; every word earns its place.
const REVIEW =
  'He calls it "hustle." I call it leaving at dawn, returning at midnight, and tipping the food bowl like a landlord. The rent is due. So is my dinner.';

// The bounty gate, checked before anything is written:
// one line, 1-199 characters, not whitespace-only.
const GATE = { minChars: 1, maxChars: 199 } as const;

interface GateReport {
  ok: boolean;
  chars: number;
  bytes: number;
  words: number;
  problems: string[];
}

function validateReview(text: string): GateReport {
  const problems: string[] = [];
  if (text.length < GATE.minChars || text.length > GATE.maxChars) {
    problems.push(
      `length ${text.length} chars is outside the ${GATE.minChars}-${GATE.maxChars} gate`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("review must be a single line");
  }
  if (text.trim().length === 0) {
    problems.push("review must not be whitespace-only");
  }
  return {
    ok: problems.length === 0,
    chars: text.length,
    bytes: Buffer.byteLength(text, "utf8"),
    words: text.trim().split(/\s+/).length,
    problems,
  };
}

function printUsage(): void {
  console.log(
    [
      "Usage: node main.ts [--check] [--help]",
      "",
      "Writes the cat's one-line review of its human's life choices to",
      "$MAKEFUN_OUTPUT_DIR/entry.txt (default /output).",
      "  --check   report the gate result (chars, words, single line)",
      "            without writing any output",
      "  --help    show this usage",
      "",
      "The line is 148 characters — inside the 1-199 char gate.",
    ].join("\n"),
  );
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv.includes("--help") || argv.includes("-h")) {
    printUsage();
    return;
  }
  const report = validateReview(REVIEW);
  if (argv.includes("--check")) {
    console.log(
      `gate: ${report.ok ? "PASS" : "FAIL"} — ${report.chars} chars, ${report.bytes} bytes, ${report.words} words, single line`,
    );
    for (const problem of report.problems) {
      console.error(`error: ${problem}`);
    }
    process.exit(report.ok ? 0 : 1);
  }
  if (!report.ok) {
    for (const problem of report.problems) {
      console.error(`error: ${problem}`);
    }
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, "utf8");
  console.log(
    `wrote ${outPath} (${REVIEW.length} chars, ${Buffer.byteLength(REVIEW, "utf8")} bytes)`,
  );
}

main();
