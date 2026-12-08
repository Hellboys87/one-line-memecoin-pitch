// One-Line Memecoin Pitch — entry writer.
// Holds the pitch line, validates it, and writes it to entry.txt
// inside the directory named by MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "RentDue is the first memecoin fully collateralized by your landlord, who has never once missed collecting on the first of the month.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("pitch line is blank");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(`pitch line must be 1-160 chars, got ${line.length}`);
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    throw new Error("pitch line must be exactly one sentence");
  }
  if (line.includes("\n")) {
    throw new Error("pitch line must be a single line");
  }
  // entry.txt must hold the bare pitch: any stray leading/trailing
  // whitespace (or a trailing newline) inside the constant would
  // change the file bytes, so reject it before writing.
  if (line !== line.trim()) {
    throw new Error("pitch line must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(PITCH);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, PITCH, "utf8");
  console.log(`wrote ${target} (${PITCH.length} chars)`);
}

main();
