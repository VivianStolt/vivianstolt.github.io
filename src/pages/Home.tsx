import { Link } from 'react-router'
import { ButtonLink } from '../blocks/ButtonLink.tsx'
import { CtaBand } from '../blocks/CtaBand.tsx'
import { NameHero } from '../blocks/NameHero.tsx'
import { Panel } from '../blocks/Panel.tsx'
import { ProjectGrid } from '../blocks/ProjectGrid.tsx'
import { StencilHeading } from '../blocks/StencilHeading.tsx'
import { heroLetters, heroPortrait } from '../content/pages/heroImages.ts'
import { home } from '../content/pages/home.ts'
import { localize } from '../content/pages/localized.ts'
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
    <>
      <NameHero
        title={site.name}
        portrait={{ ...heroPortrait, alt: content.portraitAlt }}
        letters={heroLetters}
      />

      <div className={styles.content}>
        <Panel>
          {content.intro.map((paragraph) => (
            <p key={paragraph} className={styles.intro}>
              {paragraph}
            </p>
          ))}
          <div className={styles.actions}>
            <ButtonLink to="/projects">{content.primaryAction}</ButtonLink>
            <ButtonLink to="/about" variant="secondary">
              {content.secondaryAction}
            </ButtonLink>
          </div>
        </Panel>

        <section aria-labelledby="featured-title" className={styles.featured}>
          <div className={styles.sectionHead}>
            <StencilHeading id="featured-title">{content.featuredLabel}</StencilHeading>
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
    </>
  )
}
