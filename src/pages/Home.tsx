import { Link } from 'react-router'
import { ButtonLink } from '../blocks/ButtonLink.tsx'
import { IntroSection } from '../blocks/IntroSection.tsx'
import { NameHero } from '../blocks/NameHero.tsx'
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
      </div>
    </>
  )
}
