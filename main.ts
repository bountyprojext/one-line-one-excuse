// Kevin Is Load-Bearing
// A one-sentence delay announcement for a studio whose smallest
// localization bug turned out to be holding up the whole ending.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const delayNotice =
  "We are delaying Emberfall again because one untranslated Welsh loading tip, when removed, deletes all 214 horses named Kevin, and Kevin is now load-bearing for the ending.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate checks from the brief: at most 200 characters, exactly one
// line, and a single sentence that lands in one breath.
const characterCount = [...delayNotice].length;
const byteCount = Buffer.byteLength(delayNotice, "utf8");
const sentenceEndings = delayNotice.match(/[.!?]+(?=\s|$)/g) ?? [];

if (characterCount > 200) {
  throw new Error(`Entry is ${characterCount} characters; the limit is 200.`);
}
if (/[\r\n]/.test(delayNotice)) {
  throw new Error("Entry must stay on a single line.");
}
if (sentenceEndings.length !== 1 || !delayNotice.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence ending in a period.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${delayNotice}\n`, "utf8");

console.log(delayNotice);
console.log(`(${characterCount} characters, ${byteCount} bytes, 1 sentence)`);
