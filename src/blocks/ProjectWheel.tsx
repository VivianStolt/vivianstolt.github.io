import type { ProjectCardData } from './ProjectCard.tsx'
import { WheelCentre } from './WheelCentre.tsx'
import { WheelTile } from './WheelTile.tsx'
import styles from './ProjectWheel.module.css'

type ProjectWheelProps = {
  /** Up to four projects: top left, top right, bottom left, bottom right. */
  projects: ProjectCardData[]
  placeholderLabel: string
  /** Where the round button in the middle goes, and its name for screen readers. */
  centre: { to: string; label: string }
}

/** Turns the shape of the top left tile so that the round cut always faces the middle. */
const TILE_TURNS = [0, 90, 270, 180] as const

/**
 * The project wheel in its closed state: four tiles around a round button.
 * Opening and turning the wheel comes later as its own step (docs/WHEEL_SPEC.md).
 */
export function ProjectWheel({ projects, placeholderLabel, centre }: ProjectWheelProps) {
  return (
    <div className={styles.wheel}>
      <ul className={styles.tiles}>
        {projects.slice(0, TILE_TURNS.length).map((project, i) => (
          <li key={project.href}>
            <WheelTile project={project} turn={TILE_TURNS[i]} placeholderLabel={placeholderLabel} />
          </li>
        ))}
      </ul>
      <WheelCentre {...centre} />
    </div>
  )
}
