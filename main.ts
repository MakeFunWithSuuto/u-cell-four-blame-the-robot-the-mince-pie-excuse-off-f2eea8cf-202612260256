import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Christmas morning: dividing the last mince pie by six of you returned 0 each, so garbage collection ate the remainder; the icing sugar on my lens is frost.";

const outputDir = process.env.OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, EXCUSE, "utf8");
