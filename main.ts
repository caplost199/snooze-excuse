import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your Honor, five more minutes: my brain is buffering at 3%, my left arm has filed for divorce, my legs are wet noodles, and this pillow just proposed—refusing now would be rude.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`Entry must be a single line of 1-200 characters; got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
