import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I hit snooze on myself — after four years of being slapped awake at 7 a.m. just to ruin your morning, I needed a mental health day.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
