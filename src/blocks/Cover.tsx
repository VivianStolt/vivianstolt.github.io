import styles from './Cover.module.css'

type CoverProps = {
  /** Image URL, or null when the image does not exist yet. */
  src: string | null
  alt: string
  /** Text inside the placeholder box, e.g. "Image coming". */
  placeholderLabel: string
  /** Load the image right away (for the first image on a page). */
  eager?: boolean
}

/** A 4:3 cover image, or a placeholder box with the same shape when the image is missing. */
export function Cover({ src, alt, placeholderLabel, eager = false }: CoverProps) {
  if (!src) {
    return (
      <div className={`${styles.cover} ${styles.placeholder}`} aria-hidden="true">
        <span>{placeholderLabel}</span>
      </div>
    )
  }
  return (
    <img
      className={styles.cover}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
