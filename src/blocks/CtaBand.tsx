import type { ReactNode } from 'react'
import styles from './CtaBand.module.css'

type CtaBandProps = {
  title: string
  text: string
  /** A button or link. */
  action: ReactNode
}

/** A call-to-action strip, e.g. "Need a website?" at the end of the front page. */
export function CtaBand({ title, text, action }: CtaBandProps) {
  return (
    <section className={styles.band} aria-labelledby="cta-title">
      <div>
        <h2 id="cta-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.text}>{text}</p>
      </div>
      <div className={styles.action}>{action}</div>
    </section>
  )
}
