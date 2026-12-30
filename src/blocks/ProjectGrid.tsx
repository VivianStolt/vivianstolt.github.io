import { ProjectCard, type ProjectCardData } from './ProjectCard.tsx'
import styles from './ProjectGrid.module.css'

type ProjectGridProps = {
  projects: ProjectCardData[]
  placeholderLabel: string
  headingLevel?: 'h2' | 'h3'
  /** "auto" fits as many columns as there is room for; "two" keeps two columns on wide screens (good for 4 items). */
  columns?: 'auto' | 'two'
}

export function ProjectGrid({ projects, placeholderLabel, headingLevel, columns = 'auto' }: ProjectGridProps) {
  return (
    <ul className={`${styles.grid} ${columns === 'two' ? styles.two : ''}`}>
      {projects.map((project) => (
        <li key={project.href}>
          <ProjectCard project={project} placeholderLabel={placeholderLabel} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
