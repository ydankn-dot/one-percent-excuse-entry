import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse.
// The program writes exactly one sentence (1-200 UTF-8 characters, a single
// sentence, the laptop speaking in the first person about dying at one
// percent battery) to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to
// /output/entry.txt. Deterministic: no input, no clock, no network.

// The joke is built from its two clauses so each half stays readable on its
// own: the defiant setup, then the exit on the laptop's own terms.
const SETUP =
  "I stretched one percent into forty minutes just to prove the battery icon is a suggestion, not a sentence,";
const PUNCHLINE = "and now I'm leaving on my own terms.";
const SENTENCE = `${SETUP} ${PUNCHLINE}`;

// The entry file name the harness gate reads.
const ENTRY_FILE = "entry.txt";

// Resolve the output directory from the harness environment, defaulting to
// the sandbox's /output, and return the full path of the entry file.
function resolveEntryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, ENTRY_FILE);
}

const entryPath = resolveEntryPath();
mkdirSync(join(entryPath, ".."), { recursive: true });
writeFileSync(entryPath, SENTENCE, "utf8");
