import type { ReactNode } from 'react'
import { Link } from 'react-router'
import styles from './Button.module.css'

type ButtonLinkProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  /** Internal page, e.g. "/projects". */
  to?: string
  /** External address; opens in a new tab. */
  href?: string
  /** Screen-reader text for links that open a new tab, e.g. "(opens in a new tab)". */
  newTabLabel?: string
}

/** A link that looks like a button. Use `to` for pages on this site and `href` for other sites. */
export function ButtonLink({ children, variant = 'primary', to, href, newTabLabel }: ButtonLinkProps) {
  const className = variant === 'secondary' ? `${styles.button} ${styles.secondary}` : styles.button
  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      {newTabLabel && <span className="visually-hidden"> {newTabLabel}</span>}
    </a>
  )
}
