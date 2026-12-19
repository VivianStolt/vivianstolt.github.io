import styles from './PublicationList.module.css'

export type PublicationItem = {
  title: string
  authors: string
  venue: string
  url?: string
}

/** Academic publications: title (linked when there is an address), authors and venue. */
export function PublicationList({ items, newTabLabel }: { items: PublicationItem[]; newTabLabel: string }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.title} className={styles.item}>
          <p className={styles.title}>
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
                <span className="visually-hidden"> {newTabLabel}</span>
              </a>
            ) : (
              item.title
            )}
          </p>
          <p className={styles.details}>
            {item.authors} <span aria-hidden="true">·</span> {item.venue}
          </p>
        </li>
      ))}
    </ul>
  )
}
