// The Funniest Lazy One-Liner — make.fun entry (program/v1).
// No dependencies, no network, fully deterministic: the same line every run.
// Writes the line to /output/entry.txt (the sandbox output path). When run
// locally outside the sandbox and /output cannot be written, it falls back
// to ./output/entry.txt next to this file so the result can still be checked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My to-do list has one item on it \u2014 'write a to-do list' \u2014 and I've been putting it off for a week.";

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

try {
  writeLine("/output");
} catch {
  writeLine(join(process.cwd(), "output"));
}
