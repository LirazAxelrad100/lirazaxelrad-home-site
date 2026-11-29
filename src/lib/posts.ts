import type { CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"writingHe">;

/** Social traffic lands on a post, so the newest is always first. */
export function sortByDateDesc(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function postHref(post: Post): string {
  return `/posts/${post.id}`;
}

const LONG = new Intl.DateTimeFormat("he-IL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Day and month only — the year is the list's own heading in the archive. */
const SHORT = new Intl.DateTimeFormat("he-IL", { day: "numeric", month: "long" });

export function formatDate(date: Date): string {
  return LONG.format(date);
}

export function formatDayMonth(date: Date): string {
  return SHORT.format(date);
}

/** ISO yyyy-mm-dd, for <time datetime> and structured data. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * The card thumbnail next to a cover: the import wrote a 700px `thumb.webp`
 * beside every cover, so derive it rather than carrying a second field.
 */
export function thumbFor(cover: string | undefined): string | undefined {
  if (!cover) return undefined;
  return cover.replace(/\/cover\.webp$/, "/thumb.webp");
}

export interface PostYear {
  year: number;
  posts: Post[];
}

/** Groups posts by year, newest year first, newest post first inside each. */
export function groupByYear(posts: Post[]): PostYear[] {
  const byYear = new Map<number, Post[]>();
  for (const post of sortByDateDesc(posts)) {
    const year = post.data.date.getFullYear();
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year)!.push(post);
  }
  return [...byYear.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, entries]) => ({ year, posts: entries }));
}
