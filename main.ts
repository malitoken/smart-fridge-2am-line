// What Your Smart Fridge Judges You For at 2 AM — make.fun one-liner bounty
// Why it works: the fridge files a "family update" like a group-chat report,
// the leftovers become the victims hiding from a fourth raid, and the light
// billing overtime gives the appliance a grievance of its own.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 180;
const line =
  "Family update, 2 AM: he has opened me four times, the leftovers are hiding, and I am charging the light overtime.";

// Guards: exactly one line, within the cap, and it must keep the required
// 2 AM setting plus the fourth-opening detail.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
if (!line.includes("2 AM") || !/four times/i.test(line)) {
  throw new Error("entry must include 2 AM and the fourth opening");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
