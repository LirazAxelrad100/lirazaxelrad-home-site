#!/usr/bin/env node
/**
 * Prints the lifetime view and reader count of every post.
 *
 *   node scripts/post-counts.mjs
 *   node scripts/post-counts.mjs --by views
 *
 * This is deliberately a script and not a page on the site. The numbers only
 * appear publicly on posts that pass the display threshold (see SHOW_FROM in
 * src/lib/counter.ts), so without this there would be no way to see how a
 * quiet post is doing — and a /stats page would need a password, a layout and
 * a reason to exist. A command Liraz runs when she is curious needs none of
 * those.
 *
 * Needs UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in .env.
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Redis } from "@upstash/redis";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(root, "src/content/writing/he");

/** Minimal .env reader — the project has no dotenv. Same as send-broadcast. */
function loadEnv() {
  const file = path.join(root, ".env");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    const [, key, raw] = match;
    if (process.env[key]) continue;
    process.env[key] = raw.trim().replace(/^["']|["']$/g, "");
  }
}

function titleOf(slug) {
  const source = readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8");
  return /^title:\s*["']?(.+?)["']?\s*$/m.exec(source)?.[1] ?? slug;
}

async function main() {
  loadEnv();

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    console.error("Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in .env first.");
    process.exit(1);
  }

  const sortBy = process.argv.includes("--by")
    ? process.argv[process.argv.indexOf("--by") + 1]
    : "readers";

  const slugs = readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.replace(/\.md$/, ""));

  const redis = new Redis({ url, token });

  // One round trip for the lot, rather than one per post.
  const pipeline = redis.pipeline();
  for (const slug of slugs) {
    pipeline.get(`views:${slug}`);
    pipeline.pfcount(`readers:${slug}`);
  }
  const results = await pipeline.exec();

  const rows = slugs
    .map((slug, index) => ({
      slug,
      title: titleOf(slug),
      views: Number(results[index * 2] ?? 0),
      readers: Number(results[index * 2 + 1] ?? 0),
    }))
    .sort((a, b) => b[sortBy] - a[sortBy]);

  const totals = rows.reduce(
    (sum, row) => ({
      views: sum.views + row.views,
      readers: sum.readers + row.readers,
    }),
    { views: 0, readers: 0 },
  );

  /*
   * Numbers first, title last. A terminal has no right-to-left mode, so a
   * Hebrew title in a middle column drags everything after it out of
   * alignment — exactly the problem that moved the content's subheadings to
   * `##` in 2026-11. Put the Hebrew at the end of the line and the columns
   * stay straight however long the titles are.
   */
  const line = (readers, views, title) =>
    `${String(readers).padStart(7)}  ${String(views).padStart(7)}   ${title}`;

  console.log(line("readers", "views", "כותרת"));
  console.log("-".repeat(60));
  for (const row of rows) console.log(line(row.readers, row.views, row.title));
  console.log("-".repeat(60));
  console.log(line(totals.readers, totals.views, `${rows.length} posts`));
  console.log(
    "\nreaders counts a person once per day, so somebody who comes back on another\nday counts twice. views counts every page load. Both run from the day the\ncounter went live, not from when the post was published.",
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
