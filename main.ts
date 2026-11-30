// One-Line Language Roast — entry program.
//
// Writes a single roast of C++ to /output/entry.txt: one line, 87
// characters, no trailing newline. The sealed gate requires UTF-8 text of
// 1-160 characters, so the line is validated for length and single-line
// shape before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "A C++ template typo summons 400 lines of compiler error that never once names the typo.";

const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have surrounding whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(text: string, outputPath: string): void {
  validateEntry(text);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${outputPath}`);
}

writeEntry(ENTRY, OUTPUT_PATH);
