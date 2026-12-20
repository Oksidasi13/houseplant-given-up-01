import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You watered me in March, banished me to the dark hallway in April, and now tell guests I'm 'low maintenance.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
