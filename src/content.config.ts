import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const stableId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const label = z.string().trim().min(1);

const projects = defineCollection({
  loader: glob({
    base: './src/content',
    pattern: 'projects/{en,ru}/*.{md,mdx}',
    // A public slug can be shared by translations; the loader key cannot.
    generateId: ({ entry }) => entry.replaceAll('\\', '/'),
  }),
  schema: z.object({
    id: stableId,
    slug: stableId,
    locale: z.enum(['en', 'ru']),
    title: label,
    summary: label,
    categoryIds: z.array(stableId).default([]),
  }),
});

const categories = defineCollection({
  loader: file('src/content/categories.json'),
  schema: z.object({
    id: stableId,
    labels: z.object({ en: label, ru: label }),
    kind: z.enum(['domain', 'research-topic']),
    order: z.number().int().nonnegative(),
  }),
});

export const collections = { projects, categories };
