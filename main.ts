// The Agent's Uh-Oh — one word an agent says when it has no idea what to do.
//
// The word: "recalculating"
// The joke: a human says "uh-oh" when they're lost. An agent never admits
// that — it just drops into its calmest sat-nav voice and announces it is
// recalculating: the universal sound of a very confident machine quietly
// confessing it has absolutely no idea where it is. No caption needed.
//
// Writes exactly one word (13 bytes, no trailing newline) to entry.txt
// inside $MAKEFUN_OUTPUT_DIR. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "recalculating";
const OUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUT_FILE), WORD, "utf8");
