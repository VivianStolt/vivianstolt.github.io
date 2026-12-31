import { Fragment } from 'react'
import styles from './PublicationList.module.css'

export type PublicationItem = {
  year: number
  title: string
  url: string
  venue: string
  authors: string[]
  /** The full reference. A text that starts with "[TODO" is marked in yellow. */
  citation: string
}

type PublicationListProps = {
  items: PublicationItem[]
  /** This author's name is written in bold. */
  highlightAuthor: string
  labels: { newTab: string; showCitation: string; hideCitation: string }
}

/** Academic publications by year, each with a full reference that opens on click. */
export function PublicationList({ items, highlightAuthor, labels }: PublicationListProps) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.url} className={styles.item}>
          <p className={styles.year}>{item.year}</p>
          <div className={styles.body}>
            <p className={styles.title}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
                <span className="visually-hidden"> {labels.newTab}</span>
              </a>
            </p>
            <p>{item.venue}</p>
            <p>
              {item.authors.map((author, i) => (
                <Fragment key={author}>
                  {i > 0 && ', '}
                  {author === highlightAuthor ? <strong>{author}</strong> : author}
                </Fragment>
              ))}
            </p>
            <details className={styles.citation}>
              <summary>
                <span className={styles.show}>{labels.showCitation}</span>
                <span className={styles.hide}>{labels.hideCitation}</span>
                <span className="visually-hidden">: {item.title}</span>
              </summary>
              <p>
                {item.citation.startsWith('[TODO') ? (
                  <mark className="todo">{item.citation}</mark>
                ) : (
                  item.citation
                )}
              </p>
            </details>
          </div>
        </li>
      ))}
    </ul>
  )
}
