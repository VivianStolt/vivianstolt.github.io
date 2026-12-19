import { Link } from 'react-router'
import { Panel } from '../blocks/Panel.tsx'
import { useLanguage } from '../i18n/useLanguage.ts'

export function NotFound() {
  const { t } = useLanguage()
  return (
    <Panel as="section">
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.body')}</p>
      <Link to="/">{t('notFound.backHome')}</Link>
    </Panel>
  )
}
