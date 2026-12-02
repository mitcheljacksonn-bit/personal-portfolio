import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const image = z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() });
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), shortTitle: z.string().optional(), description: z.string(),
    disciplines: z.array(z.string()).min(1), order: z.number(), featured: z.boolean().default(false),
    timeframe: z.string().optional(), status: z.enum(['Completed', 'In development', 'Concept']).optional(),
    role: z.string().optional(), cover: image.optional(), related: z.array(z.string()).default([]),
    motif: z.enum(['park', 'bakery', 'league', 'workflow']).optional(),
  }),
});
const design = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/design' }),
  schema: z.object({
    title: z.string(), category: z.string(), order: z.number(), featured: z.boolean().default(false),
    format: z.enum(['portrait', 'landscape', 'square']),
    organization: z.string().optional(), date: z.string().optional(),
    project: z.string().optional(), images: z.array(image).default([]),
  }),
});
const presentations = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/presentations' }),
  schema: z.object({
    development: z.boolean().default(false), overview: z.boolean().default(true),
    slides: z.array(z.object({
      id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      type: z.enum(['title', 'statement', 'background', 'problem', 'discovery', 'objectives', 'decision', 'process', 'timeline', 'comparison', 'annotation', 'demo', 'gallery', 'results', 'lessons', 'closing']),
      title: z.string(), text: z.string().optional(), items: z.array(z.string()).optional(),
      media: z.array(image).optional(), demo: z.object({ src: z.string(), kind: z.enum(['video', 'embed']), captions: z.string().optional() }).optional(),
    })).min(1).refine(slides => new Set(slides.map(slide => slide.id)).size === slides.length, 'Slide IDs must be unique'),
  }),
});

export const collections = { projects, design, presentations };
