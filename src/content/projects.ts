/**
 * All projects, read from src/content/projects/<slug>/en.md (and fi.md when it exists).
 * A new folder shows up here automatically: no code changes needed.
 * The _template folder is skipped.
 */
import type { Language } from '../i18n/strings.ts'
import type { ProjectFile, ProjectMeta, ProjectType, TocEntry } from './schema.ts'

type RawFile = ProjectFile<Record<string, unknown>>

const englishFiles = import.meta.glob<RawFile>(
  ['./projects/*/en.md', '!./projects/_template/**'],
  { eager: true, import: 'default' },
)
const finnishFiles = import.meta.glob<RawFile>(
  ['./projects/*/fi.md', '!./projects/_template/**'],
  { eager: true, import: 'default' },
)

export type Project = ProjectMeta & {
  coverUrl: string | null
  html: string
  toc: TocEntry[]
  /** The language the body text is in (English when no translation exists yet). */
  contentLang: Language
}

function byFolder(files: Record<string, RawFile>): Map<string, RawFile> {
  return new Map(Object.values(files).map((file) => [file.folder, file]))
}

/** Combine en.md with fi.md: Finnish fields and body win where they exist. */
export function mergeTranslation(base: RawFile, translation: RawFile | undefined): Project {
  const meta = { ...base.meta, ...(translation?.meta ?? {}) } as ProjectMeta
  const hasBody = Boolean(translation?.html.trim())
  return {
    ...meta,
    coverUrl: base.coverUrl,
    html: hasBody ? translation!.html : base.html,
    toc: hasBody ? translation!.toc : base.toc,
    contentLang: hasBody ? 'fi' : 'en',
  }
}

/** Newest first within the same order number. */
export function sortProjects<T extends Pick<ProjectMeta, 'order' | 'year' | 'title'>>(projects: T[]): T[] {
  return [...projects].sort((a, b) => a.order - b.order || b.year - a.year || a.title.localeCompare(b.title))
}

export type TypeFilter = 'all' | Exclude<ProjectType, 'both'>

/** "both" projects appear under Design and under Code. */
export function matchesType(project: Pick<ProjectMeta, 'type'>, filter: TypeFilter): boolean {
  return filter === 'all' || project.type === filter || project.type === 'both'
}

const english = byFolder(englishFiles)
const finnish = byFolder(finnishFiles)

type Options = {
  /** Drafts are shown in `npm run dev` and hidden on the live site. */
  includeDrafts?: boolean
}

export function getProjects(lang: Language, { includeDrafts = import.meta.env.DEV }: Options = {}): Project[] {
  const projects = [...english.values()]
    .map((file) => mergeTranslation(file, lang === 'fi' ? finnish.get(file.folder) : undefined))
    .filter((project) => includeDrafts || !project.draft)
  return sortProjects(projects)
}

export function getProject(slug: string, lang: Language, options?: Options): Project | undefined {
  return getProjects(lang, options).find((project) => project.slug === slug)
}

export function getFeaturedProjects(lang: Language, options?: Options): Project[] {
  return getProjects(lang, options).filter((project) => project.featured)
}
