import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one plain-text sentence, a single line, an unpopular food
// opinion sharp enough to start an argument at any dinner table.
const ENTRY =
  "Fruitcake is not dessert, it is a doorstop that someone iced and dared us to eat.";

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

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, trimmed + "\n", "utf8");

console.log(`Wrote ${trimmed.length} characters to ${outPath}`);
