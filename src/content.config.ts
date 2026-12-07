import { defineCollection, reference } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'
import { POST_METADATA } from './consts'

const authors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    avatar: z.string().optional(),
    occupation: z.string().optional(),
    shortBio: z.string(),
    company: z.string().optional(),
    email: z.string().email(),
    twitter: z.string().url().optional(),
    linkedin: z.string().url().optional(),
    github: z.string().url().optional(),
    layout: z.string().url().optional(),
  }),
})

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      cover: image().optional(),
      date: z.coerce.date(),
      // No fallback tag. The starter shipped one that defaulted to a "Default"
      // tag entry, which then showed up in the sidebar with a count of zero and
      // published an empty /tags/default/ page. An untagged post is simply
      // untagged. Note the `authors` default below looks identical but points at
      // a different collection, where `default` is the real author entry.
      tags: z.array(reference('tags')).default([]),
      lastmod: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      summary: z.string(),
      images: z.string().optional(),
      authors: z.array(reference('authors')).prefault(['default']),
      postLayout: z
        .enum(['simple', 'column'])
        .default(POST_METADATA.defaultLayout as 'simple' | 'column'),
      canonicalUrl: z.string().optional(),
      related: z.array(reference('blog')).default([]),
      // External blog support
      isExternal: z.boolean().default(false),
      externalLinks: z
        .array(
          z.object({
            platform: z.enum([
              'note',
              'zenn',
              'medium',
              'substack',
              'dev.to',
              'qiita',
              'hatena',
              'other',
            ]),
            url: z.string().url(),
            language: z.enum(['ja', 'en', 'other']),
          })
        )
        .optional(),
    }),
})

const tags = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tags' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
  }),
})

const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      authors: z.string(),
      venue: z.string(),
      year: z.number(),
      category: z.enum(['preprint', 'journal', 'international', 'domestic-reviewed', 'domestic']),
      image: image().optional(),
      links: z
        .array(
          z.object({
            type: z.enum(['arxiv', 'pdf', 'project', 'github', 'doi', 'model', 'dataset', 'video']),
            url: z.string().url(),
          })
        )
        .optional(),
      notes: z.string().optional(),
    }),
})

const positions = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/positions' }),
  schema: z.object({
    startDate: z.string(),
    endDate: z.string().optional(),
    title: z.string(),
    organization: z.string(),
    organizationUrl: z.string().url().optional(),
    type: z.enum(['work', 'education', 'fellowship', 'internship']),
    notes: z.array(z.string()).optional(),
  }),
})

const talks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/talks' }),
  schema: ({ image }) =>
    z.object({
      date: z.string(),
      title: z.string(),
      venue: z.string(),
      venueUrl: z.string().url().optional(),
      type: z.enum(['invited', 'tutorial', 'conference']),
      coverImage: image().optional(),
      slides: z.string().url().optional(),
      video: z.string().url().optional(),
    }),
})

const awards = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/awards' }),
  schema: z.object({
    date: z.string(),
    title: z.string(),
    organization: z.string(),
    description: z.string().optional(),
  }),
})

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    date: z.string(),
    title: z.string(),
    pages: z.string().optional(),
    chapter: z.string().optional(),
    url: z.string().url().optional(),
  }),
})

const certifications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/certifications' }),
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    date: z.string().optional(),
  }),
})

/**
 * Standing affiliations: research communities and labs, as opposed to the dated
 * events in `organizing`.
 *
 * Deliberately a separate collection rather than another `type` on `organizing`.
 * These have no date - they are ongoing memberships, not things that happened on
 * a day - and `organizing.date` is required and drives its sorting. Folding them
 * in would have meant making that optional for every entry.
 */
const organizations = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/organizations' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      url: z.string().url().optional(),
      description: z.string().optional(),
      /**
       * Wordmark or logo, shown contained rather than cropped.
       *
       * Logos are usually single-colour, so one file cannot serve both themes -
       * a white wordmark vanishes on white. `logo` is the version for light
       * backgrounds (dark ink); `logoDark` is the light-ink version used when
       * the dark theme is active. Supply only `logo` if the artwork works on
       * both, and it will be used everywhere.
       */
      logo: image().optional(),
      logoDark: image().optional(),
      /** With no date to sort on, order is explicit. Lower comes first. */
      order: z.number().default(0),
    }),
})

const organizing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/organizing' }),
  schema: ({ image }) =>
    z.object({
      date: z.string(),
      title: z.string(),
      role: z.string(),
      venue: z.string(),
      type: z.enum(['workshop', 'conference', 'symposium', 'session', 'other']),
      url: z.string().url().optional(),
      description: z.string().optional(),
      image: image().optional(),
      /** Lead organiser rather than one of the organising committee. */
      isPrimary: z.boolean().default(false),
    }),
})

export const collections = {
  blog,
  authors,
  tags,
  publications,
  positions,
  talks,
  awards,
  books,
  certifications,
  organizing,
  organizations,
}
