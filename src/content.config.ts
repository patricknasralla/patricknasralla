import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      type: z.enum(['essay', 'tutorial', 'project', 'other']),
      titleImage: image(),
      excerpt: z.string(),
      tags: z.array(z.string()).default([]),
    }),
});

export const collections = { articles };
