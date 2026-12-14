// At three percent, the battery stops reporting and starts testifying.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const verdict =
  "3%. Tuesday you used me as a flashlight to find the charger you were already holding. I have seen enough.";

if (verdict.length < 1 || verdict.length > 200) throw new Error("gate is 1-200 chars");
if (verdict.trim().split(/\s+/).length > 25) throw new Error("gate is at most 25 words");
if (verdict.includes("\n")) throw new Error("one line only");
// A witness statement is tidy: no edge spaces, doubles, or tabs.
if (verdict !== verdict.trim()) throw new Error("edge whitespace in testimony");
if (/ {2,}|\t/.test(verdict)) throw new Error("irregular spacing in testimony");
// The evidence chain: charge level, weekday, flashlight, charger in hand.
for (const needed of ["3%.", "Tuesday", "flashlight", "already holding"]) {
  if (!verdict.includes(needed)) throw new Error(`evidence missing: ${needed}`);
}
// It must open at 3% and close on the verdict, with nothing after.
if (!verdict.startsWith("3%.")) throw new Error("must open at three percent");
if (!verdict.endsWith("seen enough.")) throw new Error("verdict must close the line");
// Word economy is part of the brief; report the count for the log.
const words = verdict.trim().split(/\s+/).length;
if (words < 10) throw new Error("too thin to testify");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict + "\n", "utf8");
const reread = readFileSync("/output/entry.txt", "utf8").trimEnd();
if (reread !== verdict) throw new Error("read-back differs");
console.log("verdict filed at", verdict.length, "chars");
