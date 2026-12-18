import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: () =>
    z.object({
      title: z.string(),
      slug: z.string(),
      description: z.string().optional().default(''),
      locale: z.enum(['en', 'es']).default('en'),
      order: z.number().optional(),
      heroImage: z.string().startsWith('/images/').optional(),
      heroImageAlt: z.string().optional(),
      // Buttons in the hero. The first is the gold primary button.
      heroActions: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
      showHours: z.boolean().default(false),
      showRates: z.boolean().default(false),
      showMemoriam: z.boolean().default(false),
      showAffiliates: z.boolean().default(false),
      sourceUrl: z.string().optional(),
      draft: z.boolean().default(false),
      sections: z
        .array(
          z.object({
            id: z.string(),
            label: z.string(),
            staffGroup: z.enum(['mechanic', 'instructor', 'board', 'executive', 'staff']).optional(),
          }),
        )
        .optional(),
    }),
});

const staff = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/staff' }),
  schema: () =>
    z.object({
      name: z.string(),
      role: z.string(),
      group: z.enum(['mechanic', 'instructor', 'board', 'executive', 'staff']),
      photo: z.string().startsWith('/images/').optional(),
      // CSS object-position for the square crop, e.g. "left center".
      photoPosition: z.string().optional(),
      order: z.number().optional(),
    }),
});

// Affiliates (cards with a description) and partners (logo grid), shown on
// pages with showAffiliates. Sorted by order, then name.
const affiliates = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/affiliates' }),
  schema: z.object({
    name: z.string(),
    type: z.enum(['affiliate', 'partner']),
    url: z.string().url().optional(),
    logo: z.string().startsWith('/images/').optional(),
    order: z.number().optional(),
  }),
});

// In Memoriam tributes, listed newest first on pages with showMemoriam.
const memoriam = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/memoriam' }),
  schema: z.object({
    name: z.string(),
    born: z.number().int().optional(),
    died: z.number().int(),
    photo: z.string().startsWith('/images/').optional(),
    // CSS object-position for the square crop, e.g. "center top".
    photoPosition: z.string().optional(),
    // Who wrote the tribute, if it's in someone's own words.
    attribution: z.string().optional(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    location: z.string().optional(),
    sourceUrl: z.string().optional(),
  }),
});

const positions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/positions' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['volunteer', 'paid']),
    active: z.boolean().default(true),
  }),
});

export const collections = { pages, staff, memoriam, affiliates, events, positions };
