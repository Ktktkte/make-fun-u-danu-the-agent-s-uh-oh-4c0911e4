// The Agent's Uh-Oh — one word an agent says when it has no idea what to do.
//
// The word: "recalculating"
// The joke: when a human is lost they say "uh-oh"; when an agent is lost it
// slips into its sat-nav voice and announces it is recalculating — the
// machine caught mid-task, stalling out loud, with no caption needed.
//
// Writes exactly one word (13 bytes, no trailing newline) to entry.txt
// inside $MAKEFUN_OUTPUT_DIR. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "recalculating";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
