import css from './tokens.css?raw'
import { describe, expect, it } from 'vitest'

// Reads the colour tokens straight from tokens.css, so this test keeps working
// when the values change to Vivian's Figma design.

function token(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))
  if (!match) throw new Error(`Colour token --${name} not found as a 6-digit hex value`)
  return match[1]
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// WCAG AA: 4.5:1 for normal text.
const PAIRS: [foreground: string, background: string][] = [
  ['color-text', 'color-surface'],
  ['color-text-muted', 'color-surface'],
  ['color-accent', 'color-surface'],
  ['color-accent-hover', 'color-surface'],
  ['color-surface', 'color-accent'],
  ['color-text', 'color-accent-soft'],
  ['color-text-muted', 'color-placeholder'],
  ['color-text', 'color-todo'],
]

describe('design tokens', () => {
  it.each(PAIRS)('%s on %s meets WCAG AA contrast (4.5:1)', (fg, bg) => {
    expect(contrast(token(fg), token(bg))).toBeGreaterThanOrEqual(4.5)
  })
})
