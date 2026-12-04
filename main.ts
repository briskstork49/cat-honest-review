import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Food service: punctual. But he sleeps on my laptop, locks my doors, then complains about my 3am zoomies. Two stars.";

// Gate: the entry must be a single non-blank line of 1-120 characters.
if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 120 ||
  SENTENCE.trim().length === 0 ||
  SENTENCE.includes("\n")
) {
  throw new Error(
    `Invalid entry: must be a single non-blank line of 1-120 characters, got ${SENTENCE.length} chars.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log("Wrote entry:", SENTENCE);
