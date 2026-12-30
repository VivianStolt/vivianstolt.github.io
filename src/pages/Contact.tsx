import { Panel } from '../blocks/Panel.tsx'
import { SectionLabel } from '../blocks/SectionLabel.tsx'
import { contact } from '../content/pages/contact.ts'
import { localize } from '../content/pages/localized.ts'
import { site } from '../content/site.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'
import styles from './Contact.module.css'

export function Contact() {
  const { lang, t } = useLanguage()
  const content = localize(contact, lang)
  useDocumentTitle(content.title)

  const elsewhere = [
    { name: t('footer.linkedin'), href: site.contact.linkedin, text: content.linkedinText },
    { name: t('footer.github'), href: site.contact.github, text: content.githubText },
    { name: t('footer.dribbble'), href: site.contact.dribbble, text: content.dribbbleText },
  ]

  return (
    <div className={styles.page}>
      <Panel as="section" aria-labelledby="contact-title">
        <h1 id="contact-title">{content.title}</h1>
        {content.intro.map((paragraph) => (
          <p key={paragraph} className={styles.intro}>
            {paragraph}
          </p>
        ))}
        <SectionLabel as="h2">{content.emailLabel}</SectionLabel>
        <a className={styles.email} href={`mailto:${site.contact.email}`}>
          {site.contact.email}
        </a>
      </Panel>

      <section aria-labelledby="elsewhere-title" className={styles.elsewhere}>
        <h2 id="elsewhere-title" className="visually-hidden">
          {content.elsewhereLabel}
        </h2>
        <ul className={styles.cards}>
          {elsewhere.map((link) => (
            <li key={link.href}>
              <a className={styles.card} href={link.href} target="_blank" rel="noopener noreferrer">
                <span className={styles.cardName}>{link.name}</span>
                <span className={styles.cardText}>{link.text}</span>
                <span className="visually-hidden"> {t('footer.opensNewTab')}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
