// Placard from 3026 — make.fun entry.
// Writes one sentence, a museum wall card from the year 3026 explaining
// a television remote control to future archaeologists, to
// /output/entry.txt. No network, no environment secrets, no input:
// the sentence is baked in.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Television remote control (plastic, circa 2026): a handheld panel of forty-seven buttons, of which the household used three — to summon moving pictures onto a wall screen — while the rest were pressed only in darkness, by accident, at the most important moment of the film.";

// The gate requires 1-280 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`sentence is ${LINE.length} chars, outside the 1-280 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
