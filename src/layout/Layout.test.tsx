import { cleanup, fireEvent, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Layout', () => {
  it('shows the name, main navigation and contact footer', () => {
    renderAt('/about')
    expect(screen.getByRole('link', { name: /Vivian Stolt/ })).toBeTruthy()
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const label of ['Projects', 'About', 'Contact']) {
      expect(within(nav).getByRole('link', { name: label })).toBeTruthy()
    }
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'vivianstolt@outlook.com' })).toBeTruthy()
  })

  it('has no footer on the front page, which has its own Contact section', () => {
    renderAt('/')
    expect(screen.queryByRole('contentinfo')).toBeNull()
    const section = screen.getByRole('region', { name: 'Contact' })
    expect(within(section).getByRole('link', { name: 'vivianstolt@outlook.com' })).toBeTruthy()
  })

  it('marks the current page in the navigation', () => {
    renderAt('/about')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'About' }).getAttribute('aria-current')).toBe('page')
  })

  it('links the logo to the front page, with the name and role line', () => {
    renderAt('/about')
    const logo = within(screen.getByRole('banner')).getByRole('link', {
      name: 'Vivian Stolt UX/UI Web Developer',
    })
    expect(logo.getAttribute('href')).toBe('/')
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

  it('keeps brand names such as GitHub in Finnish', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: 'Suomi' }))
    expect(screen.getByRole('link', { name: /GitHub/ })).toBeTruthy()
  })
})
