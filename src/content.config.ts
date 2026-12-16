import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// User guide: one Markdown file per page and language,
// src/content/docs/<lang>/<slug>.md, or .mdx for a page that uses a
// component of the site (a screenshot). `order` sets the place in the
// sidebar.
const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    order: z.number(),
    group: z.enum(['start', 'daily', 'ai', 'advanced']),
  }),
});

// Long pages (Features, Privacy, comparison pages), one file per language:
// src/content/pages/<lang>/<slug>.md.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    showDownload: z.boolean().optional(),
    faqTitle: z.string().optional(),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        }),
      )
      .optional(),
  }),
});

// Technical articles / engineering blog, one file per language:
// src/content/blog/<lang>/<slug>.md.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().optional(),
  }),
});

export const collections = { docs, pages, blog };
