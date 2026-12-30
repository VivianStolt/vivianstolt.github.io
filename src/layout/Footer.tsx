import { site } from '../content/site.ts'
import { SectionLabel } from '../blocks/SectionLabel.tsx'
import { useLanguage } from '../i18n/useLanguage.ts'
import styles from './Footer.module.css'

// Read once when the site loads; good enough for a copyright year.
const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  const external = [
    { href: site.contact.linkedin, label: t('footer.linkedin') },
    { href: site.contact.github, label: t('footer.github') },
    { href: site.contact.dribbble, label: t('footer.dribbble') },
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.panel}>
        <SectionLabel as="h2">{t('footer.contact')}</SectionLabel>
        <ul className={styles.links}>
          <li>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </li>
          {external.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="visually-hidden"> {t('footer.opensNewTab')}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.small}>
          © {YEAR} {site.name} · {t('site.location')}
        </p>
      </div>
    </footer>
  )
}
