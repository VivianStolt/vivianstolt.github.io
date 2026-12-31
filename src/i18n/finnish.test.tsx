import { cleanup, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { renderAt } from '../test/renderApp.tsx'
import en from './en.json'
import fi from './fi.json'

beforeEach(() => localStorage.setItem('language', 'fi'))
afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('Finnish version', () => {
  it('has every UI string translated', () => {
    expect(Object.keys(en).filter((key) => !(key in fi))).toEqual([])
  })

  it('shows the front page in Finnish', () => {
    renderAt('/')
    const about = screen.getByRole('region', { name: 'Minusta' })
    expect(within(about).getByRole('link', { name: 'Lue lisää' })).toBeTruthy()
    expect(within(about).getByRole('link', { name: /Oma CV/ })).toBeTruthy()
    expect(screen.getByRole('region', { name: 'Nostetut projektit' })).toBeTruthy()
  })

  it('shows About and Contact in Finnish', () => {
    renderAt('/about')
    expect(screen.getByRole('heading', { level: 1, name: 'Minusta' })).toBeTruthy()
    expect(screen.getByRole('region', { name: 'Teollisesta muotoilusta koodiin' })).toBeTruthy()
    cleanup()
    renderAt('/contact')
    expect(screen.getByRole('heading', { level: 1, name: 'Yhteystiedot' })).toBeTruthy()
  })

  it('uses the Finnish place name in the footer', () => {
    renderAt('/')
    expect(within(screen.getByRole('contentinfo')).getByText(/· Espoo$/)).toBeTruthy()
  })
})
