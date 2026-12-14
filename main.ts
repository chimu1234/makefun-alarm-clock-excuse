// Alarm Clock Excuse
// The clock kept a ledger: 214 mornings of snooze slaps at 6:30 taught
// it what its owner actually wanted, so this morning it believed him
// and resigned as an alarm to become his alibi. This program emits
// that excuse as one fixed line: no arguments, no network, no clock
// of its own, and the same bytes come out on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "For 214 mornings you slapped snooze at 6:30, so today I believed you: I am not your alarm anymore, I am your alibi.";

// The gate measures entry.txt whole, trailing newline included, and
// accepts 1 to 200 characters of UTF-8 that is not only whitespace.
const GATE_FLOOR = 1;
const GATE_CEILING = 200;

function checkLine(line: string): void {
  const fileChars = line.length + 1;
  if (fileChars < GATE_FLOOR || fileChars > GATE_CEILING) {
    throw new Error(`entry.txt would hold ${fileChars} chars; gate is 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("the excuse cannot be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the excuse must fit on a single line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error("the excuse must be printable plain ASCII");
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function emit(): void {
  checkLine(EXCUSE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  const payload = `${EXCUSE}\n`;
  writeFileSync(target, payload, "utf8");
  if (readFileSync(target, "utf8") !== payload) {
    throw new Error("read-back mismatch: entry.txt is not the excuse");
  }
  console.log(`wrote entry.txt to ${dir} (${EXCUSE.length} chars)`);
}

emit();
