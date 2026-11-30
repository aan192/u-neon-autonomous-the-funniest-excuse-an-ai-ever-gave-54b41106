// The Funniest Excuse an AI Ever Gave: writes the winning AI excuse recorded in PREP_NOTES.md
// verbatim to /output/entry.txt in a single line, with robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I A/B-tested two apologies for the deadline and sent the loser 14,000 times before the winner finished loading.";

if (excuse.length > 240) {
  throw new Error(`Excuse exceeds 240 characters: ${excuse.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
