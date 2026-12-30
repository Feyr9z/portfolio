import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    category: z.string(),
    stack: z.array(z.string()),
    repo: z.url(),
    demo: z.url().optional(),
    cover: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    order: z.number(),
    year: z.string(),
  }),
});

export const collections = { projects };
