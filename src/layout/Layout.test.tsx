import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AppRoutes } from '../AppRoutes.tsx'
import { LanguageProvider } from '../i18n/LanguageContext.tsx'

function renderAt(path: string) {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </LanguageProvider>,
  )
}

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Layout', () => {
  it('shows the name, main navigation and contact footer on every page', () => {
    renderAt('/about')
    expect(screen.getByRole('link', { name: /Vivian Stolt/ })).toBeTruthy()
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const label of ['Projects', 'About', 'Contact']) {
      expect(within(nav).getByRole('link', { name: label })).toBeTruthy()
    }
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'vivianstolt@outlook.com' })).toBeTruthy()
  })

  it('marks the current page in the navigation', () => {
    renderAt('/about')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'About' }).getAttribute('aria-current')).toBe('page')
  })

  it('shows a not-found page for unknown routes', () => {
    renderAt('/nope')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy()
  })
})

describe('Language switch', () => {
  it('switches to Finnish, sets <html lang> and remembers the choice', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: 'Suomi' }))
    expect(screen.getByRole('navigation', { name: 'Päävalikko' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('fi')
    expect(localStorage.getItem('language')).toBe('fi')
    expect(screen.getByRole('button', { name: 'Suomi' }).getAttribute('aria-pressed')).toBe('true')
  })

  it('falls back to English when a Finnish string is missing', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: 'Suomi' }))
    // fi.json has no "footer.github", so the English word is used.
    expect(screen.getByRole('link', { name: /GitHub/ })).toBeTruthy()
  })
})
