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

// The review, workshopped from 12 candidates in this session and picked
// for cat voice first, then comic timing, originality and economy:
//   - Voice: the cat reframes the human's own word ("hustle") and judges
//     the career through the food bowl — the human is staff, the cat is
//     the landlord collecting what it is owed.
//   - Timing: the list escalates (dawn, midnight, the bowl), then two
//     short hammer sentences land the laugh exactly where the line
//     chooses to stop — "The rent is due. So is my dinner."
//   - Economy: 148 characters, 29 words; every word earns its place.
const REVIEW =
  'He calls it "hustle." I call it leaving at dawn, returning at midnight, and tipping the food bowl like a landlord. The rent is due. So is my dinner.';

function printUsage(): void {
  console.log(
    [
      "Usage: node main.ts",
      "",
      "Writes the cat's one-line review of its human's life choices to",
      "$MAKEFUN_OUTPUT_DIR/entry.txt (default /output).",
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
  if (REVIEW.length < 1 || REVIEW.length > 199) {
    console.error(`error: review is ${REVIEW.length} chars (gate is 1-199)`);
    process.exit(1);
  }
  if (REVIEW.includes("\n")) {
    console.error("error: review must be a single line");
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
