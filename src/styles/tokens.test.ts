import css from './tokens.css?raw'
import { describe, expect, it } from 'vitest'

// Reads the colour tokens straight from tokens.css, so this test keeps working
// when the values change. See-through colours are blended over the page colour first.

type Rgb = [number, number, number]

const PAGE = 'color-surface'

function token(name: string): { rgb: Rgb; alpha: number } {
  const value = css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim()
  const hex = value?.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i)
  if (hex) return { rgb: [hex[1], hex[2], hex[3]].map((part) => parseInt(part, 16)) as Rgb, alpha: 1 }
  const rgba = value?.match(/^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/)
  if (rgba) return { rgb: [Number(rgba[1]), Number(rgba[2]), Number(rgba[3])], alpha: Number(rgba[4]) }
  throw new Error(`Colour token --${name} not found as a 6-digit hex or rgba() value`)
}

function blend(name: string, under: Rgb): Rgb {
  const { rgb, alpha } = token(name)
  return rgb.map((channel, i) => channel * alpha + under[i] * (1 - alpha)) as Rgb
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(foreground: string, background: string): number {
  const under = blend(background, token(PAGE).rgb)
  const [hi, lo] = [luminance(blend(foreground, under)), luminance(under)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// WCAG AA: 4.5:1 for normal text.
const TEXT_PAIRS: [foreground: string, background: string][] = [
  ['color-text', 'color-surface'],
  ['color-text-muted', 'color-surface'],
  ['color-primary', 'color-surface'],
  ['color-primary-hover', 'color-surface'],
  ['color-surface', 'color-primary'],
  ['color-surface', 'color-primary-cover'],
  ['color-text', 'color-primary-soft'],
  ['color-primary', 'color-primary-soft'],
  ['color-text-muted', 'color-placeholder'],
  ['color-text', 'color-todo'],
  ['color-error', 'color-surface'],
]

// WCAG AA: 3:1 for borders that show where a button or field is.
const BORDER_PAIRS: [border: string, background: string][] = [
  ['color-primary', 'color-surface'],
  ['color-primary-strong', 'color-surface'],
]

describe('design tokens', () => {
  it.each(TEXT_PAIRS)('%s on %s meets WCAG AA contrast (4.5:1)', (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5)
  })

  it.each(BORDER_PAIRS)('border %s on %s meets WCAG AA contrast (3:1)', (border, bg) => {
    expect(contrast(border, bg)).toBeGreaterThanOrEqual(3)
  })
})
