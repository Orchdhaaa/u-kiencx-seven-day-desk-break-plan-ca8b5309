import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINES = [
  "Seven-Day Desk-Break Plan (5 min/day, no equipment)",
  "Move slowly; stop any move that hurts.",
  "Day 1, 10:30, posture: chin tucks x10 (3 sec each); shoulder rolls x10 each way; blade squeezes x10 (5 sec); slow breaths x5.",
  "Day 2, 10:30, eyes: 20-20-20, look 20 feet away 20 sec, x3; slow blinks x10; palms over eyes 20 sec; neck bends 15 sec each side.",
  "Day 3, 15:00, back: seated twist 15 sec each side; chair cat-cow x8; hands behind back, lift chest 15 sec; slow breaths x5.",
  "Day 4, 10:30, shoulders: arm circles x10 each way; wrist circles x10 each way; forearm stretch 15 sec each side; box breathing x4.",
  "Day 5, 15:00, legs: calf raises x15; seated march x20; ankle circles x10 each way; hip stretch 15 sec each side.",
  "Day 6, 10:30, eyes and neck: far-left, far-right gaze, 5 sec each, x4; chin tucks x10; neck bends 15 sec each side; slow breaths x5.",
  "Day 7, 15:00, full reset: chin tucks x10; shoulder rolls x10; seated twist 15 sec each side; look far away 20 sec x3; box breathing 4-4-4-4, x4.",
];

const ENTRY = LINES.join("\n");

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
const outFile = `${outDir}/entry.txt`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, gate is 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace only");
}
if (ENTRY.includes("—")) {
  throw new Error("entry must not contain an em dash");
}
for (const ch of ENTRY) {
  const code = ch.codePointAt(0);
  if ((code < 0x20 && ch !== "\n") || code === 0x7f) {
    throw new Error("entry must not contain control characters");
  }
}
for (let day = 1; day <= 7; day++) {
  if (!ENTRY.includes(`Day ${day},`)) {
    throw new Error(`entry is missing Day ${day}`);
  }
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: written file differs from the entry");
}
if (!back.endsWith(".")) {
  throw new Error("entry must end with a period");
}
console.log(`wrote ${chars} characters to ${outFile}`);
