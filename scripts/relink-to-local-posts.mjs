/**
 * Switches every link that currently points at a Substack POST over to the
 * imported copy on this site (/posts/<slug>).
 *
 * WHY THIS IS A SEPARATE STEP, not done at import time:
 * repointing these before the Hebrew post pages exist turns live, indexed URLs
 * into 404s. So the import landed first, and this runs in the SAME commit that
 * ships /posts/*. Until then the links keep working against Substack.
 *
 * What it touches:
 *   1. astro.config.mjs  - the 44 old-WordPress redirects, which currently hand
 *                          the reader (and the ranking) to Substack.
 *   2. src/content/menu/he/meditation.md - the reading list at the bottom.
 *   3. src/content/menu/he/updates.md    - the "מחשבות" link.
 *
 * What it deliberately leaves alone: her Substack PROFILE links (footer,
 * about.md, seo.ts sameAs). The account stays open; only post links move.
 *
 * Usage:
 *   node scripts/relink-to-local-posts.mjs --check   # report, change nothing
 *   node scripts/relink-to-local-posts.mjs           # apply
 *
 * Idempotent: running it twice changes nothing the second time.
 */
import { readFileSync, writeFileSync } from "node:fs";

const MAP = JSON.parse(readFileSync(new URL("./substack-slug-map.json", import.meta.url)));
const check = process.argv.includes("--check");

// Post links only. The profile forms (substack.com/@lirazaxelrad,
// lirazaxelrad.substack.com/ and /archive) are intentionally not matched.
const PATTERNS = [
  // https://lirazaxelrad.substack.com/p/<slug>  (optionally with a query)
  [/https?:\/\/lirazaxelrad\.substack\.com\/p\/([A-Za-z0-9_-]+)(?:\?[^\s")\]]*)?/g,
   (s) => MAP.bySubstackSlug[s]],
  // https://substack.com/home/post/p-<numeric id>
  [/https?:\/\/substack\.com\/home\/post\/p-(\d+)/g,
   (id) => MAP.byPostId[id]],
];

const FILES = [
  "astro.config.mjs",
  "src/content/menu/he/meditation.md",
  "src/content/menu/he/updates.md",
];

let changed = 0, unresolved = [];
for (const file of FILES) {
  const before = readFileSync(file, "utf8");
  let after = before;
  for (const [re, lookup] of PATTERNS) {
    after = after.replace(re, (whole, key) => {
      const slug = lookup(key);
      if (!slug) { unresolved.push(`${file}: ${whole}`); return whole; }
      changed++;
      return `/posts/${slug}`;
    });
  }
  if (after !== before && !check) writeFileSync(file, after);
  const verb = check ? "would rewrite" : "rewrote";
  if (after !== before) console.log(`${verb.padEnd(14)} ${file}`);
}

console.log(`\n${check ? "would rewrite" : "rewrote"} ${changed} post link(s)`);
if (unresolved.length) {
  console.log(`\n${unresolved.length} link(s) not in the map - check by hand:`);
  for (const u of unresolved) console.log("  " + u);
}
if (changed === 0 && !unresolved.length) console.log("nothing left pointing at a Substack post.");
