// Boost make.fun's newest posts on X — entry program.
// The entry itself is the list of X posts in POSTS.json; this program
// copies that file to the output directory exactly as written, so the
// house can read the same bytes the repository carries. It reads no
// network, takes no input, and writes the same bytes on every run.
// Scoring is done by the house from the posts' public counts on X.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
if (!existsSync(source)) {
  console.error(`POSTS.json not found at ${source}`);
  process.exit(1);
}

// Parse first so a malformed list fails loudly here instead of at grading.
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must name between 1 and 4 posts");
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log(`copied POSTS.json (${posts.length} posts) to ${outputDir}`);
