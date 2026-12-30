import type { ReactNode } from 'react'
import styles from './Timeline.module.css'

export type TimelineEntry = {
  when: string
  title: string
  place: string
  text: string
  /** Optional extra content under the text, e.g. a link. */
  extra?: ReactNode
}

/** A vertical timeline, oldest first. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry) => (
        <li key={`${entry.when}-${entry.title}`} className={styles.item}>
          <p className={styles.when}>{entry.when}</p>
          <h3 className={styles.title}>{entry.title}</h3>
          <p className={styles.place}>{entry.place}</p>
          <p className={styles.text}>{entry.text}</p>
          {entry.extra}
        </li>
      ))}
    </ol>
  )
}
