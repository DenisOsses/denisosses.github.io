import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    course: z.enum([
      'algebra',
      'calculo-diferencial',
      'algebra-lineal',
      'calculo-integral',
      'calculo-varias-variables',
      'ecuaciones-diferenciales',
    ]),
    unitSlug: z.string(),
    order: z.number(),
    unitLabel: z.string(),
    title: z.string(),
    summary: z.string(),
    topics: z.array(z.string()).default([]),
    hasPyodide: z.boolean().default(false),
    hasInteractive: z.boolean().default(false),
    originalBookUrl: z.string().url().optional(),
    originalBookLabel: z.string().optional(),
  }),
});

const writings = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writings' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    readingTime: z.string(),
    citationKey: z.string(),
  }),
});

export const collections = { lessons, writings };
