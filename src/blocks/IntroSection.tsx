import type { ReactNode } from 'react'
import { StencilHeading } from './StencilHeading.tsx'
import styles from './IntroSection.module.css'

type IntroSectionProps = {
  /** Used for the heading's id; must be unique on the page. */
  id: string
  title: string
  paragraphs: string[]
  /** Buttons under the text. */
  actions?: ReactNode
}

/** A stencil heading with a column of text and buttons, moved to the right on wide screens. */
export function IntroSection({ id, title, paragraphs, actions }: IntroSectionProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <StencilHeading id={id}>{title}</StencilHeading>
      <div className={styles.text}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </section>
  )
}
