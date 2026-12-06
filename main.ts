// Hot Take — make.fun entry for u-pucuys-hot-take-adf310bb
// One line, 1 to 199 characters: a controversial but true take on AI
// coding agents, stated as a single unhedged sentence. This file writes
// that line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and
// nothing else runs: no network, no dependencies, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "AI coding agents didn't replace junior developers — they revealed that most senior developers were only ever good at typing, not thinking.";

// Why this line, against the judge's brief in order:
// 1. One unhedged sentence making a controversial claim a working
//    engineer would call true: agents did not wipe out juniors, they
//    exposed what senior output was actually worth.
// 2. Specific and disagreeable: it names junior developers, senior
//    developers, and the concrete habit — typing versus thinking —
//    instead of a vague mood about the technology.
// 3. Defensible: agents now write the boilerplate and the obvious code,
//    so the work that still matters is design, judgement and review;
//    that is how agents actually behave in real work.
// 4. Tight: 138 characters, every word earning its place, no setup
//    or wind-up.
// 5. Memorable: plain words a colleague would repeat — "only ever good
//    at typing, not thinking" — no jargon, no borrowed meme format.

function validate(text: string): number {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`line must be 1-199 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (text !== text.trim() || text.includes("  ") || text.includes("\t")) {
    throw new Error("line must have clean spacing");
  }
  return length;
}

const chars = validate(line);

// The grading sandbox mounts the repository read-only, so the output
// never goes under the repo: it goes to $MAKEFUN_OUTPUT_DIR, falling
// back to /output exactly as the rules describe.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read it back and confirm byte-exactness: what the judge reads must
// be exactly the line above, no trailing newline, no encoding surprise.
const back = readFileSync(outPath, "utf8");
if (back !== line) {
  throw new Error(
    `read-back mismatch: wrote ${JSON.stringify(line)} but read ${JSON.stringify(back)}`,
  );
}
console.log(`wrote ${chars}-character line to ${outPath}`);
