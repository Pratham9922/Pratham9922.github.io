import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// Turns a YAML list into entries, keeping the order it was written in.
const list = (name: string) =>
  file(`content/${name}.yaml`, {
    parser: (text) =>
      (parse(text) ?? []).map((item: object, i: number) => ({ id: `${name}-${i}`, order: i, ...item })),
  });

const order = z.number();
const color = z.enum(['ink', 'marigold', 'brick', 'leaf', 'sky', 'rose', 'paper', 'black']).default('ink');

export const collections = {
  home: defineCollection({
    loader: glob({ base: './content', pattern: 'home.md' }),
    schema: z.object({
      name: z.string(),
      headline: z.string(),
      description: z.string(),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
  }),
  about: defineCollection({
    loader: glob({ base: './content', pattern: 'about.md' }),
    schema: ({ image }) => z.object({
      photo: image().optional(),
      toolkit: z.array(z.object({ label: z.string(), items: z.string() })).default([]),
    }),
  }),
  blog: defineCollection({
    loader: glob({ base: './content/blog', pattern: '**/*.md' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      draft: z.boolean().default(false),
    }),
  }),
  projects: defineCollection({
    loader: list('projects'),
    schema: z.object({
      order,
      title: z.string(),
      date: z.string(),
      text: z.string(),
      link: z.string().optional(),
      featured: z.boolean().default(false),
      chart: z.enum(['chinchilla', 'kvcache', 'dqn']).optional(),
    }),
  }),
  experience: defineCollection({
    loader: list('experience'),
    schema: z.object({
      order,
      section: z.string(),
      items: z.array(
        z.object({
          role: z.string(),
          place: z.string(),
          date: z.string(),
          link: z.string().optional(),
          text: z.string().optional(),
        }),
      ),
    }),
  }),
  wishlist: defineCollection({
    loader: list('wishlist'),
    schema: z.object({
      order,
      text: z.string(),
      done: z.boolean().default(false),
      year: z.string().optional(),
    }),
  }),
  movies: defineCollection({
    loader: list('movies'),
    schema: z.object({
      order,
      color,
      title: z.string(),
      year: z.string(),
      director: z.string(),
      note: z.string().optional(),
      art: z
        .enum(['orbit', 'nested', 'cymbal', 'steps', 'network', 'sun', 'wave', 'trio', 'dots', 'cube', 'peaks'])
        .default('sun'),
    }),
  }),
  books: defineCollection({
    loader: list('books'),
    schema: z.object({
      order,
      color,
      title: z.string(),
      author: z.string(),
      note: z.string().optional(),
    }),
  }),
};
