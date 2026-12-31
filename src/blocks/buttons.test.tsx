import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from './Button.tsx'
import { ButtonLink } from './ButtonLink.tsx'
import { StencilHeading } from './StencilHeading.tsx'

afterEach(cleanup)

describe('Button', () => {
  it('is a real button that does not submit a form by accident', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Open</Button>)
    const button = screen.getByRole('button', { name: 'Open' })
    fireEvent.click(button)
    expect(button.getAttribute('type')).toBe('button')
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('can submit a form when asked to', () => {
    render(<Button type="submit">Send message</Button>)
    expect(screen.getByRole('button', { name: 'Send message' }).getAttribute('type')).toBe('submit')
  })
})

describe('ButtonLink', () => {
  it('is a link, not a button', () => {
    render(
      <MemoryRouter>
        <ButtonLink to="/about">Read more</ButtonLink>
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Read more' }).getAttribute('href')).toBe('/about')
  })
})

describe('StencilHeading', () => {
  it('keeps the text as written, so screen readers do not hear capitals', () => {
    render(<StencilHeading>Projects</StencilHeading>)
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('Projects')
  })
})
