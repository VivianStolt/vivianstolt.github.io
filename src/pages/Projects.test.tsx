import { cleanup, fireEvent, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

const cardTitles = () =>
  screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)

describe('Projects page', () => {
  it('lists projects as cards with links to their pages', () => {
    renderAt('/projects')
    expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeTruthy()
    const link = screen.getByRole('link', { name: /Racetrack Info-Screens/ })
    expect(link.getAttribute('href')).toBe('/projects/racetrack')
  })

  it('shows "both" projects under Design and under Code', () => {
    renderAt('/projects')
    fireEvent.click(screen.getByRole('button', { name: 'Design' }))
    expect(cardTitles().some((t) => t?.startsWith('Racetrack'))).toBe(true)
    expect(cardTitles().some((t) => t?.startsWith('Movies API'))).toBe(false)

    fireEvent.click(screen.getByRole('button', { name: 'Code' }))
    expect(cardTitles().some((t) => t?.startsWith('Racetrack'))).toBe(true)
    expect(cardTitles().some((t) => t?.startsWith('Kongsberg'))).toBe(false)
    expect(screen.getByRole('button', { name: 'Code' }).getAttribute('aria-pressed')).toBe('true')
  })

  it('reads the filter from the address', () => {
    renderAt('/projects?type=code')
    expect(screen.getByRole('button', { name: 'Code' }).getAttribute('aria-pressed')).toBe('true')
    expect(cardTitles().some((t) => t?.startsWith('Wärtsilä'))).toBe(false)
  })

  it('announces how many projects are shown', () => {
    renderAt('/projects')
    expect(screen.getByText(/^\d+ projects$/)).toBeTruthy()
  })
})
