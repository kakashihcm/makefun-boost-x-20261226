// Dawn Relay entry program for the Boost X daily round.
// It hands the grader the four quote-post addresses by copying
// POSTS.json into the output directory, byte for byte, every run.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

const source = join(repoDir, "POSTS.json");
const target = join(outDir, "POSTS.json");

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
copyFileSync(source, target);
console.log(`Dawn Relay wrote ${target}`);
