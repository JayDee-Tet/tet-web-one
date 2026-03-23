import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const finalfall = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/finalfall' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(), // ← and this
    description: z.string(),
    category: z.enum(['article', 'rant', 'review']),
    tags: z.array(z.string()).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    github: z.string().url(),
    liveUrl: z.string().url().optional(),
    tags: z.array(z.string()),
    year: z.number(),
  }),
});

export const collections = { finalfall, articles, projects };