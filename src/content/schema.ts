/**
 * The front matter schema for project pages (CLAUDE.md, Section 4).
 * The build checks every project's en.md and fi.md against it and fails with a
 * clear message if a field is missing or wrong.
 *
 * This file is used both by the build (build/markdownContent.ts) and by the app,
 * so it must not import anything browser- or Vite-specific.
 */
import { z } from 'zod'

/** Write TODO as an image path when the image does not exist yet. */
export const IMAGE_TODO = 'TODO'

export const PROJECT_TYPES = ['design', 'code', 'both'] as const
export type ProjectType = (typeof PROJECT_TYPES)[number]

const nonEmpty = z.string().trim().min(1, 'must not be empty')

const projectFields = z
  .object({
    // Required
    title: nonEmpty,
    slug: z
      .string()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase letters, numbers and dashes, e.g. "my-project"'),
    type: z.enum(PROJECT_TYPES),
    year: z.number().int().min(2000).max(2100),
    role: nonEmpty,
    team: nonEmpty,
    tools: z.array(nonEmpty),
    summary: nonEmpty,
    /** Path like ./images/cover.png, or TODO for a placeholder. */
    cover: nonEmpty,
    /** Describes the cover image for screen readers. Required unless cover is TODO. */
    coverAlt: z.string().optional(),
    featured: z.boolean(),
    order: z.number(),

    // Optional
    /** Longer time description for the case study header, e.g. "Sep 2022 to May 2023". */
    timeline: z.string().optional(),
    skills: z.array(nonEmpty).optional(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    client: z.string().optional(),
    /** When true, the page must not show designs, screenshots or data. */
    confidential: z.boolean().optional(),
    /** When true, the project shows only in `npm run dev`, not on the live site. */
    draft: z.boolean().optional(),
  })
  .strict()

export const projectSchema = projectFields.refine(
  (p) => p.cover === IMAGE_TODO || Boolean(p.coverAlt?.trim()),
  {
    message: 'coverAlt is required when cover is an image (describe the image in one sentence)',
    path: ['coverAlt'],
  },
)

/** A translation (fi.md) may override any field except slug; missing fields come from en.md. */
export const translationSchema = projectFields
  .omit({ slug: true })
  .partial()
  .strict()

export type ProjectMeta = z.infer<typeof projectSchema>
export type TranslationMeta = z.infer<typeof translationSchema>

export type TocEntry = { id: string; text: string }

/** What one compiled markdown file (en.md or fi.md) looks like in the app. */
export type ProjectFile<M = ProjectMeta> = {
  folder: string
  lang: string
  meta: M
  /** The cover's final URL, or null when the cover is TODO. */
  coverUrl: string | null
  html: string
  toc: TocEntry[]
}
