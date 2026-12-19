import { Panel } from '../blocks/Panel.tsx'
import { useLanguage } from '../i18n/useLanguage.ts'
import type { StringKey } from '../i18n/strings.ts'
import { useDocumentTitle } from './useDocumentTitle.ts'

/** Temporary page body until the real page is built in a later step. */
export function PlaceholderPage({ title }: { title: StringKey }) {
  const { t } = useLanguage()
  useDocumentTitle(t(title))
  return (
    <Panel as="section">
      <h1>{t(title)}</h1>
      <p>{t('page.comingSoon')}</p>
    </Panel>
  )
}
