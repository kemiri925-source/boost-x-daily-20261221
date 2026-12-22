// Entry program for boost-x-daily-20261221-2000 on make.fun.
// The round pays from a $100 pool, charges no entry fee, and closes
// Wed 23 Dec 2026 03:00 WIB (2026-12-22T20:00:00Z).
// Play code: makefun-dugout-capsule-ukulele.
// Pool floor: 2134386836470653401.
// The four quotes answer the bounty entrants thread post, AI Trainer,
// BroFri, and the trading races post. Each target was liked from
// @_F3arlsss before it was quoted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts)) {
  throw new Error("POSTS.json needs a posts array");
}

if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error(`expected 1 to 4 posts, found ${data.posts.length}`);
}

const seen = new Set<string>();
const accepted: string[] = [];

for (const item of data.posts) {
  if (typeof item !== "string") {
    throw new Error("each post address has to be text");
  }

  const match = item.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/_F3arlsss\/status\/(\d+)$/,
  );
  if (!match) {
    throw new Error(`address is not an @_F3arlsss status link: ${item}`);
  }

  if (seen.has(match[1])) {
    throw new Error(`status ${match[1]} appears more than once`);
  }

  seen.add(match[1]);
  accepted.push(item);
}

mkdirSync(destinationDir, { recursive: true });
writeFileSync(
  join(destinationDir, "POSTS.json"),
  `${JSON.stringify({ posts: accepted }, null, 2)}\n`,
  "utf8",
);

console.log(`copied ${accepted.length} validated post address(es)`);
// Entry posts verified against their @makefunai targets before submission.
