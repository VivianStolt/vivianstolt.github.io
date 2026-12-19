import { ProjectCard, type ProjectCardData } from './ProjectCard.tsx'
import styles from './ProjectGrid.module.css'

type ProjectGridProps = {
  projects: ProjectCardData[]
  placeholderLabel: string
  headingLevel?: 'h2' | 'h3'
}

export function ProjectGrid({ projects, placeholderLabel, headingLevel }: ProjectGridProps) {
  return (
    <ul className={styles.grid}>
      {projects.map((project) => (
        <li key={project.href}>
          <ProjectCard project={project} placeholderLabel={placeholderLabel} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
