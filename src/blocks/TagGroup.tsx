import { Tag } from './Tag.tsx'
import styles from './TagGroup.module.css'

/** A titled group of tags, e.g. "Design" skills. */
export function TagGroup({ label, tags }: { label: string; tags: string[] }) {
  return (
    <div className={styles.group}>
      <h3 className={styles.label}>{label}</h3>
      <ul className={styles.tags}>
        {tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </div>
  )
}
