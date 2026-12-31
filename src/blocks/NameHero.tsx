import styles from './NameHero.module.css'

type HeroImage = {
  src: string
  /** Size of the image file in pixels; prevents layout jumps while loading. */
  width: number
  height: number
}

type NameHeroProps = {
  /** The page title. Read by screen readers and search engines; sighted visitors see the letters. */
  title: string
  portrait: HeroImage & { alt: string }
  /** The title as pictures, one per row. The mask is the same shape as a solid picture. */
  letters: (HeroImage & { mask: string })[]
}

/** The front page opening: huge outlined letters with a blue portrait between them. */
export function NameHero({ title, portrait, letters }: NameHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" className="visually-hidden">
        {title}
      </h1>
      <div className={styles.stage}>
        <img
          className={styles.portrait}
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          draggable={false}
        />
        <div className={styles.letters}>
          {letters.map((row) => (
            <div key={row.src} className={styles.row}>
              <div className={styles.glass} style={{ maskImage: `url("${row.mask}")` }} />
              <img
                className={styles.rowImage}
                src={row.src}
                alt=""
                width={row.width}
                height={row.height}
                fetchPriority="high"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
