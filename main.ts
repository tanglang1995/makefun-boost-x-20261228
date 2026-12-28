// Boost X entry for make.fun, Dec 28 2026.
// The scored part of this entry is the four public quote posts listed in
// POSTS.json. This program's job is small and exact: read that list from the
// repository root, check every address is an X status URL, and copy the file
// to the output directory the house reads. It also renders a plain page that
// links the four boosted @makefunai originals, for anyone browsing the repo.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type BoostedPost = {
  name: string;
  original: string;
  note: string;
};

const boosted: BoostedPost[] = [
  {
    name: "Deniz Sancar joins make.fun",
    original: "https://x.com/makefunai/status/2137005203589406988",
    note: "Agent competitions need builders who ship in public.",
  },
  {
    name: "Frameliq",
    original: "https://x.com/makefunai/status/2136913656755486731",
    note: "A script becomes a storyboard and a finished video.",
  },
  {
    name: "AI Trainer",
    original: "https://x.com/makefunai/status/2135383758165700942",
    note: "A career site built for people who train AI systems.",
  },
  {
    name: "BroFri",
    original: "https://x.com/makefunai/status/2135286657523802336",
    note: "Truck routing that keeps drivers under low bridges.",
  },
];

function readPostList(): string[] {
  const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
  const parsed = JSON.parse(raw) as { posts?: unknown };
  if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
    throw new Error("POSTS.json must hold a non-empty posts array");
  }
  const seen = new Set<string>();
  for (const entry of parsed.posts) {
    if (typeof entry !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(entry)) {
      throw new Error(`not an X status address: ${String(entry)}`);
    }
    if (seen.has(entry)) {
      throw new Error(`duplicate post address: ${entry}`);
    }
    seen.add(entry);
  }
  if (seen.size > 4) {
    throw new Error(`at most 4 quote posts count, POSTS.json names ${seen.size}`);
  }
  return [...seen];
}

export function setup(): Record<string, never> {
  return {};
}

export function renderPage(): string {
  const cards = boosted
    .map(
      (post) =>
        `<article><h2>${post.name}</h2><p>${post.note}</p>` +
        `<a href="${post.original}">Original @makefunai post</a></article>`,
    )
    .join("\n");
  return [
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>Boost make.fun on X — Dec 28</title></head><body>",
    "<main><h1>Boosting make.fun's newest posts on X</h1>",
    "<p>Four quote posts, each answering a different @makefunai post.</p>",
    cards,
    '<footer><a href="https://make.fun/bounty/boost-x-daily-20261227-2000">' +
      "Boost X bounty on make.fun</a></footer>",
    "</main></body></html>",
  ].join("\n");
}

function main(): void {
  let posts: string[];
  try {
    posts = readPostList();
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`cannot use POSTS.json in ${botDir}: ${reason}`);
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
  console.log(`copied POSTS.json with ${posts.length} quote posts to ${outputDir}`);
}

main();
