import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "The stars say this is your week to deploy on a Friday — destiny has already set its pager for 3 a.m.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
