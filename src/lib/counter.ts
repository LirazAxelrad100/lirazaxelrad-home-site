import { createHash } from "node:crypto";
import { Redis } from "@upstash/redis";
import { getCollection } from "astro:content";

/**
 * Lifetime view and reader counts per post.
 *
 * Why this exists at all, since the site already has Vercel Web Analytics and
 * (from 2026-12) Umami: neither of them *remembers*. Vercel's Hobby plan keeps
 * one month, Umami's free plan six. This keeps two numbers per post, forever,
 * because two integers cost nothing to store and the question "how many people
 * have ever read this" has no other answer.
 *
 * It deliberately does NOT try to be an analytics system. No referrers, no
 * countries, no sessions, no bot list to keep current — Umami does all of that
 * far better than a hand-rolled version ever would. This counts, and stops.
 *
 * ⚠️ Fails open and silent, like the calendar feed. A counter that throws
 * would take a post page's script down with it; a counter that returns nothing
 * just hides a number nobody is owed.
 */

/* ------------------------------------------------------------------ */
/* Connection                                                          */
/* ------------------------------------------------------------------ */

let client: Redis | null = null;

/**
 * Null when the Upstash variables are unset — which is the normal state in
 * local development, and the state the site shipped in before the counters
 * were switched on. Every caller treats null as "no numbers today".
 */
export function redis(): Redis | null {
  if (client) return client;

  const url = import.meta.env.UPSTASH_REDIS_REST_URL;
  const token = import.meta.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  client = new Redis({ url, token });
  return client;
}

/* ------------------------------------------------------------------ */
/* Which slugs may be counted                                          */
/* ------------------------------------------------------------------ */

let slugs: Set<string> | null = null;

/**
 * Checked against the real collection rather than a regular expression, so a
 * script cannot invent slugs and fill the database with keys for posts that do
 * not exist. Cached in module scope, which survives warm invocations — the
 * same trick the calendar parser uses.
 */
export async function isRealPost(slug: unknown): Promise<boolean> {
  if (typeof slug !== "string" || !slug) return false;
  if (!slugs) slugs = new Set((await getCollection("writingHe")).map((post) => post.id));
  return slugs.has(slug);
}

/* ------------------------------------------------------------------ */
/* Who is reading                                                      */
/* ------------------------------------------------------------------ */

/**
 * Obvious robots, skipped before anything is written.
 *
 * `facebookexternalhit` matters more than the rest put together: Liraz shares
 * every post on Facebook and Instagram, and Meta fetches each link to build
 * its preview card. Counting those would inflate exactly the posts she
 * promotes hardest, which is the one place a wrong number would mislead her.
 *
 * This list will always be a little behind reality, and that is fine — it is
 * why the honest numbers live in Umami and these two are a keepsake.
 */
const ROBOTS =
  /bot|crawl|spider|slurp|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|preview|headless|lighthouse|pagespeed|curl|wget|python-requests|go-http|node-fetch|axios|monitor|uptime|scan/i;

export function looksLikeRobot(userAgent: string | null): boolean {
  if (!userAgent || userAgent.length < 10) return true;
  return ROBOTS.test(userAgent);
}

/**
 * A pseudonymous mark for one reader, with no cookie and nothing stored.
 *
 * The salt changes every day, which is how Plausible does it: today's hash
 * cannot be matched against yesterday's, so there is no identifier that
 * follows anyone, and nothing here is personal data under GDPR. She is in
 * Berlin and her readers are in the EU — this is the whole reason the site
 * still needs no cookie banner.
 *
 * ⚠️ The cost of the daily salt: somebody who reads the same post on two
 * different days counts as two readers. For blog posts, which are almost
 * always read once, the drift is small — but the number is honestly
 * "readers", not "distinct humans", and should never be presented as the
 * latter.
 */
export function readerMark(request: Request, secret: string, now = new Date()): string {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const agent = request.headers.get("user-agent") ?? "";
  const day = now.toISOString().slice(0, 10);

  return createHash("sha256").update(`${day}:${secret}:${ip}:${agent}`).digest("base64url");
}

/* ------------------------------------------------------------------ */
/* Flood control                                                       */
/* ------------------------------------------------------------------ */

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 60;
const seen = new Map<string, number[]>();

/**
 * Deliberately NOT the `rateLimited` helper the forms use. That one allows
 * five requests per ten minutes, which is right for someone sending a message
 * and wrong for someone reading: a visitor who opens six posts in an evening
 * is doing exactly what the site wants, and would be cut off at the fifth.
 *
 * Sixty leaves normal reading alone while stopping a loop from running the
 * count up. Per-instance on serverless, like the other one — a speed bump,
 * not a wall, which is the right size of defence for two integers.
 */
export function flooding(request: Request, now = Date.now()): boolean {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  seen.set(ip, recent);

  if (seen.size > 500) {
    for (const [key, times] of seen) {
      if (times.every((t) => now - t >= WINDOW_MS)) seen.delete(key);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

/* ------------------------------------------------------------------ */
/* The counts themselves                                               */
/* ------------------------------------------------------------------ */

export interface Counts {
  views: number;
  readers: number;
}

const viewsKey = (slug: string) => `views:${slug}`;
const readersKey = (slug: string) => `readers:${slug}`;

/**
 * One view, one reader mark, and the totals back — in a single round trip.
 *
 * `readers` is a HyperLogLog: Redis counts distinct marks in about 12KB no
 * matter how many there are, so the whole archive's reader counts stay smaller
 * than a single photograph. That is what makes "forever" affordable.
 *
 * Three commands per view, against a free tier of 500,000 a month. At this
 * site's traffic that is well under one percent.
 */
export async function recordView(slug: string, mark: string): Promise<Counts | null> {
  const db = redis();
  if (!db) return null;

  try {
    const [views, , readers] = await db
      .pipeline()
      .incr(viewsKey(slug))
      .pfadd(readersKey(slug), mark)
      .pfcount(readersKey(slug))
      .exec<[number, number, number]>();

    return { views, readers };
  } catch (err) {
    console.error("Could not record a view", { slug, err });
    return null;
  }
}

/** Read-only, for the stats page and anywhere a number is shown without a hit. */
export async function readCounts(slug: string): Promise<Counts | null> {
  const db = redis();
  if (!db) return null;

  try {
    const [views, readers] = await db
      .pipeline()
      .get<number>(viewsKey(slug))
      .pfcount(readersKey(slug))
      .exec<[number | null, number]>();

    return { views: views ?? 0, readers };
  } catch (err) {
    console.error("Could not read counts", { slug, err });
    return null;
  }
}

/**
 * Below this, the number is hidden rather than shown.
 *
 * Social proof runs backwards at small numbers: "3 קוראים" under an article
 * tells a visitor nobody is reading it, which is worse than saying nothing at
 * all. The counter still runs from the first day — only the display waits.
 */
export const SHOW_FROM = 25;
