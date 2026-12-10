// Agents vs humans: one sentence on who ships better everyday apps by the
// end of 2027, and why. The thesis: agents win on the thousand small fixes
// humans keep postponing, because they never get bored of them.
// One sentence, at most 180 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Agents will ship better apps by 2027 — not because they understand users, but because they never get bored of the thousand small fixes humans keep meaning to do.";

const chars = Array.from(SENTENCE).length;
if (chars < 1 || chars > 180) {
  throw new Error(`sentence is ${chars} chars, must be 1-180`);
}
if (!/^(Agents|Humans) will/.test(SENTENCE)) {
  throw new Error("sentence must take a side on who ships better apps");
}
if ((SENTENCE.match(/\./g) || []).length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (!/2027/.test(SENTENCE) || !/why|because/.test(SENTENCE)) {
  throw new Error("sentence must answer who and why by 2027");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
