// Wallet Horoscopes for Next Week — deterministic one-line entry writer.
// Writes a single horoscope line (19 words, well under the 20-word cap and
// the 140-character gate) to entry.txt. No network, no randomness.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Next week your wallet finds $0.03, calls it a comeback, and by Thursday explains the dip to your landlord.";
// Three beats, punchline last: a $0.03 "comeback" (scene + concrete number)
// escalates into explaining the dip to the landlord (deadpan kicker).
// Self-check the competition's caps before writing anything.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (words > 20 || ENTRY.length > 140 || ENTRY.length < 1) {
  throw new Error(`entry violates caps: ${words} words, ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the CONTENTS of the output dir, never the dir itself
// (the grader hands /output as a mount point it cannot be removed).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
