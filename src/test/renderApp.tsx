import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../AppRoutes.tsx'
import { LanguageProvider } from '../i18n/LanguageContext.tsx'

/** Render the whole app at a route, e.g. renderAt('/projects?type=code'). */
export function renderAt(path: string) {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </LanguageProvider>,
  )
}
