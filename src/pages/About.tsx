import { Link } from 'react-router'
import { ButtonLink } from '../blocks/ButtonLink.tsx'
import { Panel } from '../blocks/Panel.tsx'
import { PublicationList } from '../blocks/PublicationList.tsx'
import { SectionLabel } from '../blocks/SectionLabel.tsx'
import { TagGroup } from '../blocks/TagGroup.tsx'
import { Timeline } from '../blocks/Timeline.tsx'
import { about } from '../content/pages/about.ts'
import { localize } from '../content/pages/localized.ts'
import { profilePhoto } from '../content/pages/photo.ts'
import { publications, VIVIAN_AS_AUTHOR } from '../content/publications.ts'
import { site } from '../content/site.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'
import styles from './About.module.css'

/**
 * Two columns as in the CV: photo, skills and languages on the side; story, timeline
 * and publications in the main column. On phones the panels stack in reading order.
 */
export function About() {
  const { lang, t } = useLanguage()
  const content = localize(about, lang)
  useDocumentTitle(content.title)

  return (
    <div className={styles.columns}>
      <div className={styles.side}>
        <Panel className={styles.photo}>
          <img
            src={profilePhoto.src}
            width={profilePhoto.width}
            height={profilePhoto.height}
            alt={content.photoAlt}
            className={styles.image}
          />
          <div className={styles.cv}>
            <ButtonLink href={site.cvUrl} newTabLabel={t('footer.opensNewTab')}>
              {content.cvLabel}
            </ButtonLink>
          </div>
        </Panel>

        <Panel as="section" className={styles.skills} aria-labelledby="skills-title">
          <SectionLabel id="skills-title">{content.skillsLabel}</SectionLabel>
          {content.skillGroups.map((group) => (
            <TagGroup key={group.label} label={group.label} tags={group.skills} />
          ))}
        </Panel>

        <Panel as="section" className={styles.languages} aria-labelledby="languages-title">
          <SectionLabel id="languages-title">{content.languagesLabel}</SectionLabel>
          <ul className={styles.plainList}>
            {content.languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className={styles.main}>
        <Panel as="section" className={styles.story}>
          <h1>{content.title}</h1>
          {content.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Panel>

        <Panel as="section" className={styles.timeline} aria-labelledby="timeline-title">
          <SectionLabel id="timeline-title">{content.timelineLabel}</SectionLabel>
          <Timeline
            entries={content.timeline.map((item) => ({
              ...item,
              extra: item.projectHref ? (
                <Link to={item.projectHref} className={styles.projectLink}>
                  {content.viewProject}
                  <span aria-hidden="true">→</span>
                </Link>
              ) : undefined,
            }))}
          />
        </Panel>

        <Panel as="section" className={styles.publications} aria-labelledby="publications-title">
          <SectionLabel id="publications-title">{content.publicationsLabel}</SectionLabel>
          <PublicationList
            items={publications}
            highlightAuthor={VIVIAN_AS_AUTHOR}
            labels={{
              newTab: t('footer.opensNewTab'),
              showCitation: t('publications.showCitation'),
              hideCitation: t('publications.hideCitation'),
            }}
          />
        </Panel>
      </div>
    </div>
  )
}
