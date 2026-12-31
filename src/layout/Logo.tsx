import { Link } from 'react-router'
import mark from '../assets/logo.svg'
import { site } from '../content/site.ts'
import styles from './Logo.module.css'

/** The triangle mark with the name and role line. Links to the front page. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={[styles.logo, className].filter(Boolean).join(' ')}>
      <img src={mark} alt="" width="57" height="58" className={styles.mark} />
      <span className={styles.text}>
        <span className={styles.name}>{site.name}</span>{' '}
        <span className={styles.role}>{site.roleLine}</span>
      </span>
    </Link>
  )
}
