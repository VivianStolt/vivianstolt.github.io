import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { getProjects } from '../content/projects.ts'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Case study page', () => {
  it('shows the header facts, the body and an "On this page" list', () => {
    renderAt('/projects/kongsberg')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Kongsberg')
    expect(screen.getByText('UX Researcher (master\'s thesis)')).toBeTruthy()
    const toc = screen.getByRole('navigation', { name: 'On this page' })
    expect(within(toc).getByRole('link', { name: 'The problem' })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: 'The problem' }).id).toBe('the-problem')
  })

  it('says when a project is confidential', () => {
    renderAt('/projects/kongsberg')
    expect(screen.getByText(/This project is confidential/)).toBeTruthy()
  })

  it('shows image placeholders for missing images', () => {
    const { container } = renderAt('/projects/kongsberg')
    expect(container.querySelectorAll('.image-placeholder').length).toBeGreaterThan(0)
  })

  it('shows GitHub and demo buttons only when the project has them', () => {
    renderAt('/projects/kongsberg')
    expect(screen.queryByRole('link', { name: /View on GitHub/ })).toBeNull()
    expect(screen.queryByRole('link', { name: /Try the demo/ })).toBeNull()
  })

  it('links to the next project, and the last one has no next link', () => {
    const projects = getProjects('en')
    renderAt(`/projects/${projects[0].slug}`)
    const pager = screen.getByRole('navigation', { name: 'Projects' })
    expect(within(pager).getByRole('link', { name: new RegExp(projects[1].title.slice(0, 10)) })).toBeTruthy()
    expect(within(pager).queryByRole('link', { name: /Previous project/ })).toBeNull()
    cleanup()

    renderAt(`/projects/${projects[projects.length - 1].slug}`)
    const lastPager = screen.getByRole('navigation', { name: 'Projects' })
    expect(within(lastPager).queryByRole('link', { name: /Next project/ })).toBeNull()
  })

  it('tells Finnish readers when the page is still in English', () => {
    localStorage.setItem('language', 'fi')
    renderAt('/projects/racetrack')
    expect(screen.getByText(/ei ole vielä käännetty/)).toBeTruthy()
  })

  it('shows not found for an unknown project', () => {
    renderAt('/projects/does-not-exist')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeTruthy()
  })
})
