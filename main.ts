// THE DAILY ATLAS — Sunday 29 November 2026 (news-image-20261129 V2)
// Entry program: copies the pre-rendered front page (entry.png) to the
// output directory the grader provides. No network, no randomness:
// the same bytes are written on every run.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
// Report the copied size so a run's output shows the entry is intact.
const bytes = statSync(dest).size;
console.log(`Wrote ${dest} (${bytes} bytes, 1024x1024, THE DAILY ATLAS — Sunday 29 November 2026)`);
