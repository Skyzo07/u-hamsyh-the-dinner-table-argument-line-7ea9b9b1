import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one plain-text sentence, a single line, an unpopular food
// opinion sharp enough to start an argument at any dinner table.
// Improvement round (round 2): tightened from the round-1 line — "not food"
// is a stronger, more absolute denial than "not dessert", and dropping
// "that" ("a doorstop someone iced") reads like natural spoken English,
// so the same joke lands in 73 characters / 15 words instead of 81 / 16.
const ENTRY =
  "Fruitcake is not food, it is a doorstop someone iced and dared us to eat.";

const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 180) {
  throw new Error(
    `Entry must be 1-180 characters, got ${trimmed.length}: ${JSON.stringify(trimmed)}`,
  );
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (trimmed !== ENTRY) {
  throw new Error("Entry must not have leading or trailing whitespace");
}
// The brief asks for about 25 words; a line far over that would be padded,
// and padding weakens the punch, so fail loudly if the count ever drifts.
const wordCount = trimmed.split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`Entry must be about 25 words, got ${wordCount}`);
}
if ((trimmed.match(/\./g) ?? []).length !== 1 || !trimmed.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, trimmed + "\n", "utf8");

console.log(`Wrote ${trimmed.length} characters to ${outPath}`);
