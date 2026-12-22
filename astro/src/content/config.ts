import { defineCollection, z } from 'astro:content';

const language = z.enum(['ro', 'en', 'it']);

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Hand-written meta description when `description` is longer than 155 characters (the build fails above 155).
    seoDescription: z.string().max(155).optional(),
    publishDate: z.coerce.date(),
    author: z.string(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
    language,
    // Posts sharing a translationKey are translations of one another and form
    // one hreflang cluster. Convention: the RO slug. A post alone under its key
    // is a cluster of one.
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const metric = z.object({
  value: z.string(),
  label: z.string(),
  context: z.string().optional(),
});

const caseStudies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    client: z.string(),
    industry: z.string(),
    services: z.array(z.string()).default([]),
    // Legacy field — kept optional for backwards compatibility.
    duration: z.string().optional(),
    heroImage: z.string().optional(),
    // Legacy KPI list — superseded by heroMetric/secondaryMetrics.
    results: z
      .array(
        z.object({
          metric: z.string(),
          value: z.string(),
        })
      )
      .default([]),
    language: language.default('ro'),
    anonymized: z.boolean().default(false),
    draft: z.boolean().default(false),
    publishDate: z.coerce.date().optional(),

    // Rich case-study fields (Etapa 3 Part 1.5).
    slug: z.string().optional(),
    location: z.string().optional(),
    status: z.string().optional(),
    period: z.string().optional(),
    website: z.string().optional(),
    order: z.number().optional(),
    featured: z.boolean().optional(),
    heroMetric: metric.optional(),
    secondaryMetrics: z.array(metric).optional(),
    testimonial: z
      .object({
        quote: z.string(),
        author: z.string(),
        role: z.string().optional(),
      })
      .optional(),
    // Free-form image map — `hero` is the only special key (card/detail
    // background); all other keys render as labelled gallery items.
    images: z.record(z.string(), z.string()).optional(),
    // Descriptive alt text for the hero image (accessibility).
    imageAlt: z.string().optional(),
    // Per-image alt text + captions for the detail gallery, keyed to match
    // the `images` map keys.
    imageMeta: z.record(z.string(), z.object({ alt: z.string(), caption: z.string().optional() })).optional(),
  }),
});

export const collections = { blog, caseStudies };
