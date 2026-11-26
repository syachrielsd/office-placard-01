import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning placard, chosen by screening in SCREENING.md (candidate B),
// revised in-session: the final clause now reframes twice — the badge names
// a forgotten god, and not even the priest who wore it remembers him.
// 169 characters, ASCII, no trailing newline.
const PLACARD =
  "Lanyard, nylon, c. 1994, gift of K. Patel. Worn by the temple's lowest priest to prove he belonged; the badge it held named a god no one remembered, not even the priest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
