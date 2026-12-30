import { describe, expect, it } from 'vitest'
import {
  coverScale,
  fullPowerTime,
  healPower,
  healRates,
  parseCssUrl,
  parsePositive,
  parseSeconds,
} from './inkMath.ts'

describe('coverScale', () => {
  it('shows the full width and crops the height on a wide window', () => {
    const [x, y] = coverScale(1000, 500, 500, 1000)
    expect(x).toBe(1)
    expect(y).toBe(0.25)
  })

  it('shows the full height and crops the width on a tall window', () => {
    const [x, y] = coverScale(500, 2000, 1000, 1000)
    expect(x).toBe(0.25)
    expect(y).toBe(1)
  })
})

describe('reading CSS values', () => {
  it.each([
    ['url("http://localhost/a.webp")', 'http://localhost/a.webp'],
    ["url('/a (1).webp')", '/a (1).webp'],
    ['url(/a.webp)', '/a.webp'],
    ['none', null],
    ['linear-gradient(red, blue)', null],
  ])('finds the picture in %s', (value, expected) => {
    expect(parseCssUrl(value)).toBe(expected)
  })

  it('reads times, and falls back when the token is missing or wrong', () => {
    expect(parseSeconds(' 25s', 1)).toBe(25)
    expect(parseSeconds('800ms', 1)).toBe(0.8)
    expect(parseSeconds('', 7)).toBe(7)
    expect(parseSeconds('0s', 7)).toBe(7)
  })

  it('reads positive numbers, and falls back when the token is missing or wrong', () => {
    expect(parsePositive(' 0.06', 1)).toBe(0.06)
    expect(parsePositive('', 1)).toBe(1)
    expect(parsePositive('-2', 1)).toBe(1)
    expect(parsePositive('big', 1)).toBe(1)
  })
})

describe('healing', () => {
  it.each([5, 25, 60])('brings the farthest ink home in the promised %i seconds', (healTime) => {
    const { easeTime, creep } = healRates(healTime)
    const dt = 1 / 120
    let far = 1
    let healed = 0
    let time = 0
    while (healed < fullPowerTime(healTime)) {
      const power = healPower(time, healTime)
      far = Math.max(0, far - power * dt * (far / easeTime + creep))
      healed += power * dt
      time += dt
    }
    expect(far).toBeLessThan(0.0005)
    expect(time).toBeGreaterThan(healTime * 0.9)
    expect(time).toBeLessThan(healTime * 1.05)
  })

  it('starts gently after a stir and reaches full power', () => {
    expect(healPower(0, 25)).toBeLessThan(0.2)
    expect(healPower(25, 25)).toBe(1)
  })
})
