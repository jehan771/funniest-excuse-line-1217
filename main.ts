// One Line: The Funniest Excuse for Being Late to Work
// Writes a single deterministic line to /output/entry.txt.
// The line was chosen from 16 candidates by local pairwise judging against
// the published brief: setup + punchline, original twist, tight and
// sayable to a manager, relatable and harmless — ridiculous yet believable.
// A toddler holding one shoe hostage sets the scene; the pancake ransom
// is the twist, saved for the final words.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my toddler held one shoe hostage until I paid the pancake ransom.";

// Gate: UTF-8 text of 1 to 140 characters, one line, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error(`entry line fails the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
