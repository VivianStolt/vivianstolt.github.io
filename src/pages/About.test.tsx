import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { about } from '../content/pages/about.ts'
import { site } from '../content/site.ts'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('About page', () => {
  it('has a title, the photo and the story', () => {
    renderAt('/about')
    expect(screen.getByRole('heading', { level: 1, name: 'About me' })).toBeTruthy()
    expect(screen.getByRole('img', { name: about.en.photoAlt })).toBeTruthy()
    expect(screen.getByText(/I started in industrial design/)).toBeTruthy()
  })

  it('shows the timeline from Aalto to Hive Helsinki, with links to case studies', () => {
    renderAt('/about')
    const timeline = screen.getByRole('region', { name: 'From industrial design to code' })
    const titles = within(timeline).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles[0]).toContain('MA')
    expect(titles[titles.length - 1]).toBe('Software engineering student')
    const links = within(timeline).getAllByRole('link', { name: /Read the case study/ })
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['/projects/wartsila', '/projects/kongsberg'])
  })

  it('lists design and code skills, publications and languages', () => {
    renderAt('/about')
    const skills = screen.getByRole('region', { name: 'Skills' })
    expect(within(skills).getByRole('heading', { name: 'Design' })).toBeTruthy()
    expect(within(skills).getByRole('heading', { name: 'Code' })).toBeTruthy()
    const publications = screen.getByRole('region', { name: 'Publications' })
    expect(within(publications).getByText('INTERACT 2023 · Design for Equality and Justice')).toBeTruthy()
    expect(screen.getByRole('region', { name: 'Languages' }).textContent).toContain('Finnish (native)')
  })

  it('links to the CV', () => {
    renderAt('/about')
    const cv = screen.getByRole('link', { name: /Download my CV/ })
    expect(cv.getAttribute('href')).toBe(site.cvUrl)
  })

  it('never shows the phone number', () => {
    const { container } = renderAt('/about')
    expect(container.textContent).not.toMatch(/\+358/)
  })
})
