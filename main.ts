import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");

if (!existsSync(source)) {
  console.error("POSTS.json not found next to the entry");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));

const parsed = JSON.parse(readFileSync(source, "utf8"));
const posts: unknown = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 post addresses");
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(x|twitter)\.com\//.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}
console.log(`copied POSTS.json (${posts.length} post${posts.length === 1 ? "" : "s"})`);
