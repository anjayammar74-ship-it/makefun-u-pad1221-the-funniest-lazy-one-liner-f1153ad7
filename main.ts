// The Funniest Lazy One-Liner — make.fun entry (program/v1).
// No dependencies, no network, fully deterministic: the same line every run.
// The joke: five alarms bought to beat laziness, defeated by laziness itself —
// the sleeper now sleeps through all five at once, in surround sound.
// Writes the line to /output/entry.txt (the sandbox output path). When run
// locally outside the sandbox and /output cannot be written, it falls back
// to ./output/entry.txt next to this file so the result can still be checked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I set five alarms to get up early \u2014 now I just sleep through them in surround sound.";

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

try {
  writeLine("/output");
} catch {
  writeLine(join(process.cwd(), "output"));
}
