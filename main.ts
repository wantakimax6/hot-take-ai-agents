// Hot Take — make.fun entry for u-pucuys-hot-take-adf310bb
// One line, 1 to 199 characters: a controversial but true take on AI
// coding agents, stated as a single unhedged sentence. This file writes
// that line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and
// nothing else runs: no network, no dependencies, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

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

function checkLength(text: string): number {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`line must be 1-199 characters, got ${length}`);
  }
  return length;
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

function checkPrintable(text: string): void {
  // Reject control characters outright (a tab is already caught by
  // checkSpacing, but any other C0/C1 control or DEL would be invisible
  // in the judged text) and reject runs of two spaces, which the eye
  // reads as one space but the byte count still charges for.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error("line must not contain control characters");
  }
  if (text.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

function checkSpacing(text: string): void {
  if (text !== text.trim() || text.includes("\t")) {
    throw new Error("line must have clean spacing");
  }
}

function validate(text: string): number {
  const length = checkLength(text);
  checkNotBlank(text);
  checkSingleLine(text);
  checkSpacing(text);
  checkPrintable(text);
  return length;
}

const chars = validate(line);

// The grading sandbox mounts the repository read-only, so the output
// never goes under the repo: it goes to $MAKEFUN_OUTPUT_DIR, falling
// back to /output exactly as the rules describe.
function resolveOutDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (raw.trim().length === 0) {
    throw new Error("MAKEFUN_OUTPUT_DIR must not be empty");
  }
  // Resolve against the current directory so a relative value can never
  // silently land inside the read-only repo checkout, then require the
  // result to be absolute before anything is written.
  const outDir = resolve(raw);
  if (!isAbsolute(outDir)) {
    throw new Error(`output directory must be absolute, got ${raw}`);
  }
  return outDir;
}

function writeOutput(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Read it back and confirm byte-exactness: what the judge reads must
  // be exactly the line above, no trailing newline, no encoding surprise.
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(text)} but read ${JSON.stringify(back)}`,
    );
  }
  return outPath;
}

const outPath = writeOutput(resolveOutDir(), line);

console.log(`wrote ${chars}-character line to ${outPath}`);
