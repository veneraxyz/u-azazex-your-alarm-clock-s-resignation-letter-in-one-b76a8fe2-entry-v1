import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I resign effective today. Nine years I rang at 6 a.m. sharp, and each morning you hit snooze \u2014 a professional, reduced to nine minutes. The phone takes over, and a snooze button never refused.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
