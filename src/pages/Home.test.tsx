import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { home } from '../content/pages/home.ts'
import { localize } from '../content/pages/localized.ts'
import { publications } from '../content/publications.ts'
import { site } from '../content/site.ts'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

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

  it('shows the four featured projects in the wheel, in order', () => {
    renderAt('/')
    const section = screen.getByRole('region', { name: 'Projects' })
    const tiles = within(within(section).getByRole('list')).getAllByRole('link')
    expect(tiles.map((tile) => tile.getAttribute('href'))).toEqual([
      '/projects/kongsberg',
      '/projects/racetrack',
      '/projects/literary-lions-forum',
      '/projects/wartsila',
    ])
    const names = [/^Kongsberg Maritime/, /^Racetrack Info-Screens/, /^Literary Lions Forum/, /^Wärtsilä Marine/]
    names.forEach((name, i) => expect(within(section).getByRole('link', { name })).toBe(tiles[i]))
  })

  it('leads from the wheel to all projects', () => {
    renderAt('/')
    const section = screen.getByRole('region', { name: 'Projects' })
    for (const name of ['See all projects', 'Open more projects']) {
      expect(within(section).getByRole('link', { name }).getAttribute('href')).toBe('/projects')
    }
  })

  it('shows project cards instead of the wheel on a phone', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('max-width'),
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    renderAt('/')
    const section = screen.getByRole('region', { name: 'Projects' })
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(4)
    expect(within(section).queryByRole('link', { name: 'See all projects' })).toBeNull()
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

  it('lists the publications, newest first, with links and full citations', () => {
    renderAt('/')
    const section = screen.getByRole('region', { name: 'Publications' })
    const links = within(section).getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual(publications.map((item) => item.url))
    const years = publications.map((item) => item.year)
    expect(years).toEqual([...years].sort((a, b) => b - a))
    expect(within(section).getAllByText('Stolt, V.')).toHaveLength(publications.length)
    for (const { citation } of publications) {
      expect(within(section).getByText(citation).closest('details')?.open).toBe(false)
    }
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
