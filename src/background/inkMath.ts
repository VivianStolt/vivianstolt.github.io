// Pure helpers for the ink background. No WebGL or DOM here, so they are easy to test.

/**
 * How much of the image is visible in each direction with `background-size: cover`
 * and `background-position: center`. 1 = the whole side, 0.5 = the middle half.
 */
export function coverScale(
  viewWidth: number,
  viewHeight: number,
  imageWidth: number,
  imageHeight: number,
): [x: number, y: number] {
  const scale = Math.max(viewWidth / imageWidth, viewHeight / imageHeight)
  return [viewWidth / (imageWidth * scale), viewHeight / (imageHeight * scale)]
}

/** The address inside a CSS `url("...")` value, or null when there is none (e.g. a gradient). */
export function parseCssUrl(value: string): string | null {
  const match = value.match(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/)
  return match?.[1] || match?.[2] || match?.[3] || null
}

/** A CSS time such as `25s` or `800ms` in seconds. */
export function parseSeconds(value: string, fallback: number): number {
  const match = value.trim().match(/^(\d*\.?\d+)(ms|s)$/)
  if (!match) return fallback
  const seconds = Number(match[1]) / (match[2] === 'ms' ? 1000 : 1)
  return seconds > 0 ? seconds : fallback
}

/** A plain positive CSS number such as `0.07`. */
export function parsePositive(value: string, fallback: number): number {
  const number = Number(value)
  return number > 0 && Number.isFinite(number) ? number : fallback
}

/**
 * Healing: the ink moves back at `offset / easeTime + creep` per second.
 * The first part is fast far away and slow near home. The creep makes sure it really arrives.
 */
export interface HealRates {
  easeTime: number
  creep: number
}

/** Share of the healing time during which the healing speeds up after the last stir. */
const RAMP_SHARE = 0.4
/** Healing never stops fully, so endless stirring cannot turn the picture into noise. */
const HEAL_WHILE_STIRRING = 0.12
/** How many ease times fit in one healing. Higher = quicker start, gentler end. */
const EASE_STEPS = 5

/** Healing that, at full power, brings ink from one window height away back home in time. */
export function healRates(healTime: number): HealRates {
  const easeTime = fullPowerTime(healTime) / EASE_STEPS
  return { easeTime, creep: 1 / (easeTime * Math.expm1(EASE_STEPS)) }
}

/** Healing power (0 to 1) when the last stir was `idle` seconds ago. */
export function healPower(idle: number, healTime: number): number {
  const t = Math.min(Math.max(idle / (healTime * RAMP_SHARE), 0), 1)
  return Math.max(HEAL_WHILE_STIRRING, t * t * (3 - 2 * t))
}

/** Seconds of full-power healing after which the picture is whole again. */
export function fullPowerTime(healTime: number): number {
  return healTime * (1 - RAMP_SHARE / 2)
}
