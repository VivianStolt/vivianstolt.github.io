import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { site } from '../content/site.ts'
import { renderAt } from '../test/renderApp.tsx'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Contact page', () => {
  it('shows the email as a mailto link', () => {
    renderAt('/contact')
    const main = screen.getByRole('main')
    const email = within(main).getByRole('link', { name: site.contact.email })
    expect(email.getAttribute('href')).toBe(`mailto:${site.contact.email}`)
  })

  it('links to LinkedIn, GitHub and Dribbble in a new tab', () => {
    renderAt('/contact')
    const elsewhere = screen.getByRole('region', { name: 'Elsewhere' })
    for (const [name, href] of [
      ['LinkedIn', site.contact.linkedin],
      ['GitHub', site.contact.github],
      ['Dribbble', site.contact.dribbble],
    ]) {
      const link = within(elsewhere).getByRole('link', { name: new RegExp(name) })
      expect(link.getAttribute('href')).toBe(href)
      expect(link.getAttribute('target')).toBe('_blank')
    }
  })
})
