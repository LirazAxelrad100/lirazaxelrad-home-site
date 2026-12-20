import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const menuSchema = z.object({
  order: z.number(),
  label: z.string(),
  eyebrow: z.string(),
  title: z.string(),
  ctaLabel: z.string(),
  href: z.string(),
  image: z.string().optional(),
  /*
   * Off the homepage menu and out of the sitemap, but the page is still built
   * and the URL still works. This is how an item is taken off the site without
   * losing its copy or breaking a link somebody already has. Flip it back to
   * remove the line and the item returns where its `order` puts it.
   */
  unlisted: z.boolean().default(false),
});

// Hebrew posts come from the Substack import: they carry a cover photo and an
// optional subtitle, and are not tagged (tagging 48 posts by hand was rejected).
const writingHeSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  date: z.coerce.date(),
  cover: z.string().optional(),
  description: z.string().optional(),
  substackUrl: z.string().optional(),
});

const writingSchema = z.object({
  title: z.string(),
  date: z.string(),
  tags: z.array(z.string()).default([]),
});

/*
 * The English one-pager's prose sections. One file per section, so Liraz can
 * change a paragraph without opening a component. Currently just about.md,
 * which is her own writing rather than a placeholder.
 */
const enHomeSchema = z.object({
  title: z.string(),
});

export const collections = {
  enHome: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/en-home" }),
    schema: enHomeSchema,
  }),
  menuHe: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/menu/he" }),
    schema: menuSchema,
  }),
  menuEn: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/menu/en" }),
    schema: menuSchema,
  }),
  writingHe: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/writing/he" }),
    schema: writingHeSchema,
  }),
  writingEn: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/writing/en" }),
    schema: writingSchema,
  }),
};
