import styles from './LinkTags.module.css'

type LinkTagsProps = {
  links: { href: string; label: string; newTab?: boolean }[]
  /** Screen-reader text for links that open a new tab. */
  newTabLabel: string
}

/** A row of links that look like tags. */
export function LinkTags({ links, newTabLabel }: LinkTagsProps) {
  return (
    <ul className={styles.list}>
      {links.map(({ href, label, newTab }) => (
        <li key={href}>
          <a
            href={href}
            className={styles.link}
            {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {label}
            {newTab && <span className="visually-hidden"> {newTabLabel}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
