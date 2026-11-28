import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const status = z.enum(['concept', 'prototype', 'confirmed']);
const wiki = defineCollection({
  loader: glob({ base: './src/content/wiki', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    section: z.enum(['世界观', '战斗系统', '阵法', '建筑设施', '数值机制']),
    status,
    published: z.boolean().default(false),
    updated: z.coerce.date(),
    related: z.array(z.string()).default([]),
  }),
});

const devlog = defineCollection({
  loader: glob({ base: './src/content/devlog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    tag: z.string().default('开发记录'),
  }),
});

export const collections = { wiki, devlog };
