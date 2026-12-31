import { ButtonLink } from '../blocks/ButtonLink.tsx'
import { ContactForm } from '../blocks/ContactForm.tsx'
import { IntroSection } from '../blocks/IntroSection.tsx'
import { LinkTags } from '../blocks/LinkTags.tsx'
import { NameHero } from '../blocks/NameHero.tsx'
import { ProjectGrid } from '../blocks/ProjectGrid.tsx'
import { ProjectWheel } from '../blocks/ProjectWheel.tsx'
import { PublicationList } from '../blocks/PublicationList.tsx'
import { StencilHeading } from '../blocks/StencilHeading.tsx'
import { contact } from '../content/pages/contact.ts'
import { heroLetters, heroPortrait } from '../content/pages/heroImages.ts'
import { home } from '../content/pages/home.ts'
import { localize } from '../content/pages/localized.ts'
import { getFeaturedProjects } from '../content/projects.ts'
import { publications, VIVIAN_AS_AUTHOR } from '../content/publications.ts'
import { site } from '../content/site.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { toCardData } from './projectCards.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'
import { useMediaQuery } from './useMediaQuery.ts'
import styles from './Home.module.css'

// Phones get a plain list of cards instead of the wheel, until Vivian decides the phone version.
const PHONE = '(max-width: 47.99rem)'

export function Home() {
  const { lang, t } = useLanguage()
  useDocumentTitle()
  const content = localize(home, lang)
  const featured = getFeaturedProjects(lang).map((project) => toCardData(project, t))
  const isPhone = useMediaQuery(PHONE)

  return (
    <>
      <NameHero
        title={site.name}
        portrait={{ ...heroPortrait, alt: content.portraitAlt }}
        letters={heroLetters}
      />

      <div className={styles.content}>
        <IntroSection
          id="about-title"
          title={content.aboutTitle}
          paragraphs={content.intro}
          actions={
            <>
              <ButtonLink to="/about">{content.readMore}</ButtonLink>
              <ButtonLink href={site.cvUrl} variant="secondary" newTabLabel={t('footer.opensNewTab')}>
                {content.cvLabel}
              </ButtonLink>
            </>
          }
        />

        <section aria-labelledby="projects-title" className={styles.stack}>
          <StencilHeading id="projects-title">{content.projectsTitle}</StencilHeading>
          {isPhone ? (
            <ProjectGrid
              projects={featured}
              placeholderLabel={t('image.coming')}
              headingLevel="h3"
              columns="two"
            />
          ) : (
            <ProjectWheel
              projects={featured}
              placeholderLabel={t('image.coming')}
              centre={{ to: '/projects', label: content.wheelButton }}
            />
          )}
          <ButtonLink to="/projects">{content.moreProjects}</ButtonLink>
        </section>

        <section aria-labelledby="publications-title" className={styles.stack}>
          <StencilHeading id="publications-title">{content.publicationsTitle}</StencilHeading>
          <PublicationList
            items={publications}
            highlightAuthor={VIVIAN_AS_AUTHOR}
            labels={{
              newTab: t('footer.opensNewTab'),
              showCitation: t('publications.showCitation'),
              hideCitation: t('publications.hideCitation'),
            }}
          />
        </section>

        <section aria-labelledby="contact-title" className={styles.stack}>
          <StencilHeading id="contact-title">{content.contactTitle}</StencilHeading>
          <div className={styles.contact}>
            <LinkTags
              links={[
                { href: `mailto:${site.contact.email}`, label: site.contact.email },
                { href: site.contact.linkedin, label: t('footer.linkedin'), newTab: true },
                { href: site.contact.github, label: t('footer.github'), newTab: true },
              ]}
              newTabLabel={t('footer.opensNewTab')}
            />
            <ContactForm action={site.contact.formUrl} labels={localize(contact, lang).form} />
          </div>
        </section>
      </div>
    </>
  )
}
