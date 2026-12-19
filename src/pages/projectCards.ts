import type { ProjectCardData } from '../blocks/ProjectCard.tsx'
import type { Project } from '../content/projects.ts'
import type { StringKey } from '../i18n/strings.ts'

const MAX_TAGS = 4

export function projectHref(slug: string): string {
  return `/projects/${slug}`
}

/** Turns a project into what a card shows. */
export function toCardData(project: Project, t: (key: StringKey) => string): ProjectCardData {
  return {
    href: projectHref(project.slug),
    title: project.title,
    summary: project.summary,
    year: project.year,
    typeLabel: t(`type.${project.type}`),
    tags: project.tools.slice(0, MAX_TAGS),
    coverUrl: project.coverUrl,
    coverAlt: project.coverAlt ?? '',
    badge: project.draft ? t('draft.badge') : undefined,
  }
}
