import type { ElementType } from 'react'
import { Link } from 'react-router'
import { Cover } from './Cover.tsx'
import { Tag } from './Tag.tsx'
import styles from './ProjectCard.module.css'

export type ProjectCardData = {
  href: string
  title: string
  summary: string
  year: number
  typeLabel: string
  tags: string[]
  coverUrl: string | null
  coverAlt: string
  /** Shown as a small badge, e.g. "Draft". */
  badge?: string
}

type ProjectCardProps = {
  project: ProjectCardData
  placeholderLabel: string
  /** Heading level of the card title; defaults to h2. */
  headingLevel?: 'h2' | 'h3'
}

/** One project in a grid. The whole card is clickable; the title is the real link. */
export function ProjectCard({ project, placeholderLabel, headingLevel = 'h2' }: ProjectCardProps) {
  const Heading: ElementType = headingLevel
  return (
    <article className={styles.card}>
      <Cover src={project.coverUrl} alt={project.coverAlt} placeholderLabel={placeholderLabel} />
      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.typeLabel}</span>
          {project.badge && <span className={styles.badge}>{project.badge}</span>}
        </p>
        <Heading className={styles.title}>
          <Link to={project.href} className={styles.link}>
            {project.title}
          </Link>
        </Heading>
        <p className={styles.summary}>{project.summary}</p>
        {project.tags.length > 0 && (
          <ul className={styles.tags}>
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
