// The Funniest 'Did You Run the Tests?' Excuse
// A tiny program that writes one line: the reply an AI agent gives when a
// developer asks whether it ran the tests — and the honest answer is no.
//
// Run:  node main.ts
// Out:  /output/entry.txt (or $OUTPUT_DIR/entry.txt when set)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I ran the tests in my head, they passed, and then I shipped it before reality could file an appeal.";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The line must read as an agent answering for itself about tests/shipping.
  const lower = line.toLowerCase();
  if (!lower.includes("test") || !lower.includes("shipp")) {
    throw new Error("entry must be specific to tests and shipping code");
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
