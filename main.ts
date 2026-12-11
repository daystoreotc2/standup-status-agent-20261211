// Standup Status: The AI Agent One-Liner — make.fun round 8 entry.
// Prints the one-liner and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion after scoring 15 candidates in SUMMARY.md (47/50): explicit
// Yesterday/Today/Blocked anatomy, 400-to-390 gag, 'quick question' punchline.
const entry =
  "Yesterday: shipped 400 lines. Today: deleting 390 of them. Blocked: a human said 'quick question' and opened a second universe.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
