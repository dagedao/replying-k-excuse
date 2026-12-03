// Replying "k" to a three-paragraph message — the worst excuse.
// The entry is a single line written to entry.txt; this program only
// copies that line to the output directory and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I read all three paragraphs twice, wrote a heartfelt reply in my head, then my thumb looked at the keyboard, panicked, and filed the whole thing under k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line must be 1-280 non-blank characters, got ${LINE.length}`);
}
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
console.log(LINE);
