import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { home } from '../content/pages/home.ts'
import { localize } from '../content/pages/localized.ts'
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

  it('links to Projects, About and Contact', () => {
    renderAt('/')
    expect(screen.getByRole('link', { name: 'See my projects' }).getAttribute('href')).toBe('/projects')
    expect(screen.getByRole('link', { name: 'About me' }).getAttribute('href')).toBe('/about')
    const cta = screen.getByRole('region', { name: 'Need a website?' })
    expect(within(cta).getByRole('link', { name: 'Get in touch' }).getAttribute('href')).toBe('/contact')
  })
})

describe('localize', () => {
  it('uses Finnish where it exists and English for the rest', () => {
    const content = { en: { a: 'A', b: 'B' }, fi: { a: 'Ä' } }
    expect(localize(content, 'fi')).toEqual({ a: 'Ä', b: 'B' })
    expect(localize(content, 'en')).toEqual({ a: 'A', b: 'B' })
  })
})
