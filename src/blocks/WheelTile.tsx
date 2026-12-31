import { useId } from 'react'
import { Link } from 'react-router'
import type { ProjectCardData } from './ProjectCard.tsx'
import styles from './ProjectWheel.module.css'

/** A 420 px square with a round cut in the bottom right corner, from Figma. */
const TILE_SIZE = 420
const TILE_SHAPE = 'M420 333.78C377.832 344.634 344.635 377.832 333.781 420H0V0H420V333.78Z'

type WheelTileProps = {
  project: Pick<ProjectCardData, 'href' | 'title' | 'coverUrl' | 'coverAlt'>
  /** Degrees to turn the shape. Only the shape turns: the picture is always upright and never mirrored. */
  turn: 0 | 90 | 180 | 270
  placeholderLabel: string
}

/** One project in the wheel: a blue picture. The name shows on hover and keyboard focus. */
export function WheelTile({ project, turn, placeholderLabel }: WheelTileProps) {
  const shapeId = useId()
  const rotate = `rotate(${turn} ${TILE_SIZE / 2} ${TILE_SIZE / 2})`
  return (
    <Link to={project.href} className={styles.tile} style={{ clipPath: `url("#${shapeId}")` }}>
      {project.coverUrl ? (
        <span className={styles.picture}>
          <img src={project.coverUrl} alt={project.coverAlt} loading="lazy" decoding="async" />
        </span>
      ) : (
        <span className={styles.placeholder} aria-hidden="true">
          {placeholderLabel}
        </span>
      )}
      <span className={styles.name}>{project.title}</span>
      <svg className={styles.frame} viewBox={`0 0 ${TILE_SIZE} ${TILE_SIZE}`} aria-hidden="true">
        <clipPath id={shapeId} clipPathUnits="objectBoundingBox">
          <path d={TILE_SHAPE} transform={`scale(${1 / TILE_SIZE}) ${rotate}`} />
        </clipPath>
        <path d={TILE_SHAPE} transform={rotate} />
      </svg>
    </Link>
  )
}
