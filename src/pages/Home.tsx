import { Link } from 'react-router'
import { ButtonLink } from '../blocks/ButtonLink.tsx'
import { CtaBand } from '../blocks/CtaBand.tsx'
import { Hero } from '../blocks/Hero.tsx'
import { ProjectGrid } from '../blocks/ProjectGrid.tsx'
import { SectionLabel } from '../blocks/SectionLabel.tsx'
import { home } from '../content/pages/home.ts'
import { localize } from '../content/pages/localized.ts'
import { profilePhoto } from '../content/pages/photo.ts'
import { getFeaturedProjects } from '../content/projects.ts'
import { site } from '../content/site.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { toCardData } from './projectCards.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'
import styles from './Home.module.css'

// The featured projects are a plain grid for v1. The radial "wheel" comes later as its own step.
export function Home() {
  const { lang, t } = useLanguage()
  useDocumentTitle()
  const content = localize(home, lang)
  const featured = getFeaturedProjects(lang)

  return (
    <div className={styles.page}>
      <Hero
        eyebrow={site.roleLine}
        title={site.name}
        paragraphs={content.intro}
        image={{ ...profilePhoto, alt: content.photoAlt }}
        actions={
          <>
            <ButtonLink to="/projects">{content.primaryAction}</ButtonLink>
            <ButtonLink to="/about" variant="secondary">
              {content.secondaryAction}
            </ButtonLink>
          </>
        }
      />

      <section aria-labelledby="featured-title" className={styles.featured}>
        <div className={styles.sectionHead}>
          <SectionLabel id="featured-title">{content.featuredLabel}</SectionLabel>
          <Link to="/projects" className={styles.allLink}>
            {content.allProjects}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ProjectGrid
          projects={featured.map((project) => toCardData(project, t))}
          placeholderLabel={t('image.coming')}
          headingLevel="h3"
          columns="two"
        />
      </section>

      <CtaBand
        title={content.ctaTitle}
        text={content.ctaText}
        action={<ButtonLink to="/contact">{content.ctaAction}</ButtonLink>}
      />
    </div>
  )
}
