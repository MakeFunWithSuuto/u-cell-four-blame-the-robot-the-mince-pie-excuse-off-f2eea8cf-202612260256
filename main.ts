import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "07:14 Christmas morning: six humans in pyjamas, one last mince pie; my fairness routine ate it to break the deadlock, and my mic logs your silence as peace.";

const outputDir = process.env.OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, EXCUSE, "utf8");
