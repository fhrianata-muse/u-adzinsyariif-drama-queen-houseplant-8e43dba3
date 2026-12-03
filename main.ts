// run201 — u-adzinsyariif-drama-queen-houseplant-8e43dba3
// "Drama Queen Houseplant": one dramatic line spoken by a houseplant
// that has not been watered, in the plant's own voice. The program
// keeps the line as a literal and writes it to /output/entry.txt.
// It reads nothing from the network or disk.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day six without water: I have begun wilting theatrically toward the window so the neighbours can witness what you've done to me.";

// The competition gate: UTF-8 text of 1 to 140 characters, a single
// line, not only whitespace. The line is checked before it is written,
// so a bad edit fails loudly here instead of at the grader.
function gateFailures(line: string): string[] {
  const failures: string[] = [];
  if (line.length < 1 || line.length > 140) {
    failures.push(`length ${line.length} outside 1-140`);
  }
  if (!line.trim()) failures.push("must not be only whitespace");
  if (line.trim() !== line) failures.push("must not start or end with whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single line, no line breaks");
  }
  return failures;
}

const failures = gateFailures(LINE);
if (failures.length > 0) {
  for (const failure of failures) console.error(`gate failed: ${failure}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
