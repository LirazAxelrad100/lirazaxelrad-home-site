import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { he } from "../data/site.he";
import { toDescription } from "../lib/seo";

/*
 * The Hebrew blog as RSS.
 *
 * Substack gave her a feed for free and this site never had one, so every
 * reader who followed her that way lost her in the move. This is that feed
 * back, at her own domain.
 *
 * Hand-written XML rather than @astrojs/rss, to match sitemap.xml.ts: the
 * house pattern here is a route that returns a string, and one more
 * dependency to render forty lines of markup is not worth the install.
 *
 * ⚠️ The feed carries the DESCRIPTION, never the article body. Same reason
 * the newsletter carries two paragraphs and a link: the point of leaving
 * Substack was to get readers onto the site, where the offerings are. A
 * full-text feed means the reader never arrives.
 */

const FEED_SIZE = 20;

/** `&` first, or it would double-escape the entities added after it. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.href ?? "https://lirazaxelrad.com/").replace(/\/$/, "");

  const posts = (await getCollection("writingHe"))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .slice(0, FEED_SIZE);

  const items = posts
    .map((post) => {
      const url = `${baseUrl}/posts/${post.id}`;
      const summary =
        post.data.description ||
        post.data.subtitle ||
        toDescription(post.body ?? "", he.description);

      /*
       * guid is the URL and isPermaLink says so, which is what stops a reader's
       * feed app showing a post twice if its title or date is ever corrected.
       */
      return `    <item>
      <title>${esc(post.data.title)}</title>
      <link>${esc(url)}</link>
      <guid isPermaLink="true">${esc(url)}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <description>${esc(summary)}</description>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(he.name)}</title>
    <link>${esc(`${baseUrl}/posts`)}</link>
    <description>${esc(he.description)}</description>
    <language>he</language>
    <atom:link href="${esc(`${baseUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      /* Same reasoning as /api/slots: few visitors, so most requests are cold. */
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400",
    },
  });
};
