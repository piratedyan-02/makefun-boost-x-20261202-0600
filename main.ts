import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Boost make.fun's newest posts on X — entry for boost-x-daily-20261202-0600.
// Node 22, standard library only. Copies POSTS.json to the output directory;
// the house reads the listed X posts itself, so the program writes nothing else.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), readFileSync(join(botDir, "POSTS.json")));
