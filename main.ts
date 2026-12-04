import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Food service: punctual. But he sleeps on my laptop, locks my doors, then complains about my 3am zoomies. Two stars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log("Wrote entry:", SENTENCE);
