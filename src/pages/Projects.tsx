import { useSearchParams } from 'react-router'
import { Panel } from '../blocks/Panel.tsx'
import { ProjectGrid } from '../blocks/ProjectGrid.tsx'
import { TypeFilter } from '../blocks/TypeFilter.tsx'
import { getProjects, matchesType, type TypeFilter as Filter } from '../content/projects.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { toCardData } from './projectCards.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'
import styles from './Projects.module.css'

const FILTERS: Filter[] = ['all', 'design', 'code']

function readFilter(value: string | null): Filter {
  return FILTERS.includes(value as Filter) ? (value as Filter) : 'all'
}

export function Projects() {
  const { lang, t } = useLanguage()
  useDocumentTitle(t('projects.title'))
  const [params, setParams] = useSearchParams()
  const filter = readFilter(params.get('type'))

  const projects = getProjects(lang).filter((project) => matchesType(project, filter))
  const count =
    projects.length === 1 ? t('projects.count.one') : t('projects.count.many').replace('{count}', String(projects.length))

  // The filter lives in the address (e.g. /#/projects?type=code), so a filtered list can be shared.
  const setFilter = (next: Filter) => {
    setParams(next === 'all' ? {} : { type: next }, { replace: true })
  }

  return (
    <div className={styles.page}>
      <Panel as="header" className={styles.intro}>
        <h1>{t('projects.title')}</h1>
        <p>{t('projects.intro')}</p>
        <div className={styles.controls}>
          <TypeFilter
            label={t('filter.label')}
            options={FILTERS.map((value) => ({ value, label: t(`filter.${value}`) }))}
            value={filter}
            onChange={setFilter}
          />
          <p className={styles.count} aria-live="polite">
            {count}
          </p>
        </div>
      </Panel>

      {projects.length > 0 ? (
        <ProjectGrid projects={projects.map((p) => toCardData(p, t))} placeholderLabel={t('image.coming')} />
      ) : (
        <Panel>
          <p>{t('projects.empty')}</p>
        </Panel>
      )}
    </div>
  )
}
