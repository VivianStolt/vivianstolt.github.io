import { Panel } from '../blocks/Panel.tsx'
import { site } from '../content/site.ts'
import { useLanguage } from '../i18n/useLanguage.ts'

// Step 2 placeholder. The real hero and featured projects come in step 5.
export function Home() {
  const { t } = useLanguage()
  return (
    <Panel as="section">
      <h1>{site.name}</h1>
      <p>{site.roleLine}</p>
      <p>{t('page.comingSoon')}</p>
    </Panel>
  )
}
