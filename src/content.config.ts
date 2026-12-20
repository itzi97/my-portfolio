import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		// 'post' = long-form write-up, 'note' = short TIL/thought
		kind: z.enum(['post', 'note']).default('post'),
		// true = kept in the repo but not built: the write-up is waiting for a correction
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
