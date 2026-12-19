import type { ReactNode } from 'react'
import styles from './Hero.module.css'

type HeroProps = {
  /** Small line above the title, e.g. the role line. */
  eyebrow?: string
  title: string
  paragraphs: string[]
  /** width and height are the image file's size in pixels; they prevent layout jumps while loading. */
  image?: { src: string; alt: string; width: number; height: number }
  /** Buttons or links under the text. */
  actions?: ReactNode
}

/** The opening panel of a page: photo on the left and text on the right, as in the CV. */
export function Hero({ eyebrow, title, paragraphs, image, actions }: HeroProps) {
  return (
    <section className={`${styles.hero} ${image ? styles.withImage : ''}`} aria-labelledby="hero-title">
      {image && (
        <img
          className={styles.image}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
        />
      )}
      <div className={styles.text}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1 id="hero-title" className={styles.title}>
          {title}
        </h1>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  )
}
