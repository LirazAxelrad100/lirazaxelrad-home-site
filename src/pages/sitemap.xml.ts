import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.href ?? "https://lirazaxelrad.com/").replace(/\/$/, "");

  const menuHe = await getCollection("menuHe");
  const menuEn = await getCollection("menuEn");
  const writingHe = await getCollection("writingHe");

  const heRoutes = [
    "/",
    ...menuHe.filter((entry) => !entry.data.unlisted).map((entry) => entry.data.href),
    "/posts",
    ...writingHe.map((post) => `/posts/${post.id}`),
    "/contact",
  ];
  /*
   * ⚠️ English is the one-pager plus the item pages, and nothing else. The
   * English blog and /en/contact were removed 2026-12-20; they redirect to
   * /en, so listing them here would be asking Google to crawl a redirect.
   * The `writingEn` collection still holds her two English posts, deliberately
   * unpublished rather than deleted.
   */
  const enRoutes = [
    "/en",
    ...menuEn.filter((entry) => !entry.data.unlisted).map((entry) => entry.data.href),
  ];

  const urls = [...new Set([...heRoutes, ...enRoutes])];
  const lastmod = new Date().toISOString();

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url>\n    <loc>${baseUrl}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`).join("\n")}
</urlset>
`;

  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
