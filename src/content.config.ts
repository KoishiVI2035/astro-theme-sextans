import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    minutes: z.number().optional(),
    draft: z.boolean().default(false),
    /** Which homepage constellation this post lights up: 'notes' (left) or 'forge' (right). */
    affinity: z.enum(['notes', 'forge']).optional(),
    /** Pin this post near the front of its constellation. */
    featured: z.boolean().optional(),
    /** Optional margin sidenote displayed beside the article on desktop and inline on mobile. */
    sidenote: z.string().optional(),
    /** Optional custom Open Graph image path or URL for social cards. */
    ogImage: z.string().optional(),
  }),
});

export const collections = { blog };
