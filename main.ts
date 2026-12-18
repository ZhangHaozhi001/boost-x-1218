// Boost X entry program for the 2026-12-18 round.
// The house reads POSTS.json from this repository and reads the
// four named posts itself; this program only has to run cleanly
// twice and leave the same bytes behind on both runs.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath: string = join(botDir, "POSTS.json");
const raw: string = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== "object" || parsed === null) {
  throw new Error("POSTS.json must hold an object");
}

const posts: unknown = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  throw new Error("POSTS.json must hold a posts list");
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error("posts list must name between one and four posts");
}

const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error("every post address must be text");
  }
  const match = entry.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/,
  );
  if (match === null) {
    throw new Error(`post address has the wrong shape: ${entry}`);
  }
  if (match[1].toLowerCase() === "makefunai") {
    throw new Error("posts must be the entrant's own, never make.fun's");
  }
  if (seen.has(match[2])) {
    throw new Error(`post named twice: ${entry}`);
  }
  seen.add(match[2]);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
