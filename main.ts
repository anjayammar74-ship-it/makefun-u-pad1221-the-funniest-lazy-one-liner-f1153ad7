// Lazy one-liner entry for the make.fun bounty (program/v1).
// A dependency-free Node program: it prints one joke about being lazy.
// The gag: five alarms bought to beat laziness, beaten by laziness itself —
// the owner now sleeps through all five at once, in surround sound.
// Same bytes on every run: no input, no network, no randomness.
// (Rebuilt in this session: the entry point now picks its output folder
// with an existence check instead of try/catch.)
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const JOKE =
  "I set five alarms to get up early \u2014 now I just sleep through them in surround sound.";

function emit(folder: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(joinPath(folder, "entry.txt"), JOKE, "utf8");
}

const SANDBOX_OUT = "/output";
const localOut = joinPath(process.cwd(), "output");
emit(existsSync(SANDBOX_OUT) ? SANDBOX_OUT : localOut);
