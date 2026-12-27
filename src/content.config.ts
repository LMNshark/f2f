import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// These schemas check the content files at build time, so a missing or
// misspelled field gives a clear error instead of a broken page.
const base = './src/content';

const site = defineCollection({
  loader: glob({ pattern: 'site.yaml', base }),
  schema: z.object({
    name: z.string(),
    email: z.email(),
    location: z.string(),
    nav: z.array(z.object({ label: z.string(), href: z.string() })),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: 'home.yaml', base }),
  schema: z.object({
    seo: z.object({ title: z.string(), description: z.string() }),
    hero: z.object({
      eyebrow: z.string(),
      headline: z.array(z.string()),
      intro: z.string(),
      button: z.string(),
      link: z.string(),
      portraitAlt: z.string(),
    }),
    services: z.object({
      title: z.string(),
      items: z.array(
        z.object({
          icon: z.enum(['search', 'compass', 'pencil', 'people']),
          title: z.string(),
          text: z.string(),
        }),
      ),
    }),
    work: z.object({ title: z.string(), link: z.string() }),
    about: z.object({
      eyebrow: z.string(),
      title: z.string(),
      paragraphs: z.array(z.string()),
      signature: z.string(),
    }),
    quote: z.object({ text: z.string(), attribution: z.string() }),
    contact: z.object({
      title: z.string(),
      intro: z.string(),
      button: z.string(),
      form: z.object({ name: z.string(), email: z.string(), message: z.string(), button: z.string() }),
      thanks: z.object({ title: z.string(), text: z.string(), link: z.string() }),
    }),
  }),
});

// One Markdown file per case study in src/content/work.
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      order: z.number(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { site, home, work };
