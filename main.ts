// Mom Just Learned to Text: The One-Liner — make.fun entry.
// One text, at most 120 characters: all caps, no apostrophe in "ITS",
// and a signed "-MOM" at the end, as if the sender were not obvious.
// The panic is the joke: one stray tap on a 2019 photo, and she needs
// it undone before the ex mistakes it for a mother's blessing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "HI HONEY ITS MOM. I ACCIDENTALLY LIKED YOUR EX'S PHOTO FROM 2019. " +
  "HOW DO I UNLIKE IT BEFORE HE THINKS I APPROVE? -MOM";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-120 chars, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
