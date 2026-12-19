import type { MouseEvent } from 'react'
import { Link, useParams } from 'react-router'
import { Cover } from '../blocks/Cover.tsx'
import { Panel } from '../blocks/Panel.tsx'
import { SectionLabel } from '../blocks/SectionLabel.tsx'
import { Tag } from '../blocks/Tag.tsx'
import { getProjects } from '../content/projects.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { NotFound } from './NotFound.tsx'
import { projectHref } from './projectCards.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'
import styles from './CaseStudy.module.css'

/**
 * The hash router uses the # part of the address for pages, so "On this page" links
 * scroll with JavaScript instead of jumping to #id.
 */
function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView?.({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

export function CaseStudy() {
  const { slug = '' } = useParams()
  const { lang, t } = useLanguage()
  const projects = getProjects(lang)
  const index = projects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? projects[index] : undefined
  useDocumentTitle(project?.title ?? t('caseStudy.notFound'))

  if (!project) return <NotFound />

  const previous = projects[index - 1]
  const next = projects[index + 1]
  const facts = [
    { label: t('caseStudy.role'), value: project.role },
    { label: t('caseStudy.team'), value: project.team },
    { label: t('caseStudy.timeline'), value: project.timeline ?? String(project.year) },
    ...(project.client ? [{ label: t('caseStudy.client'), value: project.client }] : []),
  ]

  return (
    <article className={styles.page}>
      <Panel as="header" className={styles.header}>
        <Link to="/projects" className={styles.back}>
          <span aria-hidden="true">←</span>
          {t('caseStudy.allProjects')}
        </Link>
        <p className={styles.meta}>
          {project.year} <span aria-hidden="true">·</span> {t(`type.${project.type}`)}
        </p>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.summary}>{project.summary}</p>

        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          {project.tools.length > 0 && (
            <div className={styles.wide}>
              <dt>{t('caseStudy.tools')}</dt>
              <dd>
                <ul className={styles.tags}>
                  {project.tools.map((tool) => (
                    <li key={tool}>
                      <Tag>{tool}</Tag>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        {(project.repo || project.demo) && (
          <div className={styles.actions}>
            {project.repo && (
              <a className={styles.button} href={project.repo} target="_blank" rel="noopener noreferrer">
                {t('caseStudy.viewOnGitHub')}
                <span className="visually-hidden"> {t('footer.opensNewTab')}</span>
              </a>
            )}
            {project.demo && (
              <a className={styles.buttonSecondary} href={project.demo} target="_blank" rel="noopener noreferrer">
                {t('caseStudy.tryDemo')}
                <span className="visually-hidden"> {t('footer.opensNewTab')}</span>
              </a>
            )}
          </div>
        )}

        {project.draft && <p className={styles.notice}>{t('caseStudy.draftNotice')}</p>}
        {project.confidential && <p className={styles.notice}>{t('caseStudy.confidential')}</p>}
        {lang !== project.contentLang && <p className={styles.notice}>{t('caseStudy.notTranslated')}</p>}
      </Panel>

      <div className={styles.layout}>
        {project.toc.length > 1 && (
          <nav className={styles.toc} aria-labelledby="on-this-page">
            <SectionLabel as="h2" id="on-this-page">
              {t('caseStudy.onThisPage')}
            </SectionLabel>
            <ol>
              {project.toc.map((entry) => (
                <li key={entry.id}>
                  <a href={`#${entry.id}`} onClick={(event) => scrollToSection(event, entry.id)}>
                    {entry.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <Panel className={styles.body}>
          <Cover
            src={project.coverUrl}
            alt={project.coverAlt ?? ''}
            placeholderLabel={t('image.coming')}
            eager
          />
          {/* Vivian's own markdown, compiled and checked at build time (build/markdownContent.ts). */}
          <div
            className={styles.prose}
            lang={project.contentLang}
            dangerouslySetInnerHTML={{ __html: project.html }}
          />
        </Panel>
      </div>

      {(previous || next) && (
        <nav className={styles.pager} aria-label={t('projects.title')}>
          {previous ? (
            <Link to={projectHref(previous.slug)} className={styles.pagerLink} rel="prev">
              <span className={styles.pagerLabel}>
                <span aria-hidden="true">← </span>
                {t('caseStudy.previous')}
              </span>
              <span className={styles.pagerTitle}>{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={projectHref(next.slug)} className={`${styles.pagerLink} ${styles.pagerNext}`} rel="next">
              <span className={styles.pagerLabel}>
                {t('caseStudy.next')}
                <span aria-hidden="true"> →</span>
              </span>
              <span className={styles.pagerTitle}>{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  )
}
