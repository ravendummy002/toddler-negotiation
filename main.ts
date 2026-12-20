import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I can't go to sleep yet, my toes still gotta say goodnight to my knees, one by one, and they talk super slow.";

if (line.length > 120) {
  throw new Error(`line is ${line.length} characters, over the 120 limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
