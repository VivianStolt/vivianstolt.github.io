import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { home } from '../content/pages/home.ts'
import { localize } from '../content/pages/localized.ts'
import { site } from '../content/site.ts'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Home page', () => {
  it('has the name as a real heading, although it is drawn as pictures', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Vivian Stolt' })).toBeTruthy()
    expect(screen.getAllByText('UX/UI Web Developer').length).toBeGreaterThan(0)
  })

  it('describes the portrait once and keeps the letter pictures silent', () => {
    renderAt('/')
    const hero = screen.getByRole('region', { name: 'Vivian Stolt' })
    expect(within(hero).getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
      home.en.portraitAlt,
    ])
  })

  it('shows the four featured projects in order', () => {
    renderAt('/')
    const section = screen.getByRole('region', { name: 'Featured projects' })
    const titles = within(section)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent ?? '')
    expect(titles.map((t) => t.split(':')[0])).toEqual([
      'Kongsberg Maritime',
      'Racetrack Info-Screens',
      'Literary Lions Forum',
      'Wärtsilä Marine',
    ])
  })

  it('introduces her in the About section, with links to About and the CV', () => {
    renderAt('/')
    const section = screen.getByRole('region', { name: 'About' })
    for (const paragraph of home.en.intro) expect(within(section).getByText(paragraph)).toBeTruthy()
    expect(within(section).getByRole('link', { name: 'Read more' }).getAttribute('href')).toBe('/about')
    const cv = within(section).getByRole('link', { name: /My CV/ })
    expect(cv.getAttribute('href')).toBe(site.cvUrl)
    expect(cv.getAttribute('target')).toBe('_blank')
  })

  it('has a CV file behind the CV link', () => {
    expect(Object.keys(import.meta.glob('/public/*.pdf'))).toContain(`/public${site.cvUrl}`)
  })

  it('no longer advertises website work', () => {
    renderAt('/')
    expect(screen.queryByText('Need a website?')).toBeNull()
  })
})

describe('localize', () => {
  it('uses Finnish where it exists and English for the rest', () => {
    const content = { en: { a: 'A', b: 'B' }, fi: { a: 'Ä' } }
    expect(localize(content, 'fi')).toEqual({ a: 'Ä', b: 'B' })
    expect(localize(content, 'en')).toEqual({ a: 'A', b: 'B' })
  })
})
