import { cleanup, render, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { InkBackground } from './InkBackground.tsx'
import { createInkSimulation } from './inkSimulation.ts'

vi.mock('./inkSimulation.ts', { spy: true })

const create = vi.mocked(createInkSimulation)
const simulation = { stir: vi.fn(), reset: vi.fn(), destroy: vi.fn() }

function setUp({ background = 'url("/picture.webp")' } = {}) {
  // jsdom does not know ::before, so hand the component the background directly.
  vi.spyOn(window, 'getComputedStyle').mockReturnValue({
    backgroundImage: background,
    backgroundColor: 'rgb(255, 255, 255)',
    getPropertyValue: () => '',
  } as unknown as CSSStyleDeclaration)
  return render(<InkBackground />)
}

function move(x: number, pointerType = 'mouse') {
  window.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: 10, pointerType }))
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 20))

beforeEach(() => {
  create.mockResolvedValue(simulation)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})

describe('InkBackground', () => {
  it('is hidden from screen readers', () => {
    const { container } = setUp()
    expect(container.querySelector('canvas')?.getAttribute('aria-hidden')).toBe('true')
  })

  it('starts on the first mouse move and stirs along the path', async () => {
    setUp()
    expect(create).not.toHaveBeenCalled()
    move(10)
    await waitFor(() => expect(create).toHaveBeenCalledTimes(1))
    expect(create.mock.calls[0][1].imageUrl).toBe('/picture.webp')
    await settle()
    move(20)
    move(30)
    expect(simulation.stir).toHaveBeenCalledWith(
      expect.objectContaining({ x: 20, y: 10 }),
      expect.objectContaining({ x: 30, y: 10 }),
    )
    expect(create).toHaveBeenCalledTimes(1)
  })

  it('goes back to the still picture when the window size changes', async () => {
    setUp()
    move(10)
    await waitFor(() => expect(create).toHaveBeenCalled())
    await settle()
    window.dispatchEvent(new Event('resize'))
    expect(simulation.reset).toHaveBeenCalled()
  })

  it('cleans up when it is removed', async () => {
    const { unmount } = setUp()
    move(10)
    await waitFor(() => expect(create).toHaveBeenCalled())
    await settle()
    unmount()
    expect(simulation.destroy).toHaveBeenCalledTimes(1)
  })

  it('stays a still picture on touch', async () => {
    setUp()
    move(10, 'touch')
    move(20, 'touch')
    await settle()
    expect(create).not.toHaveBeenCalled()
  })

  it('also starts with reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    setUp()
    move(10)
    await waitFor(() => expect(create).toHaveBeenCalledTimes(1))
  })

  it('stays off when the background token is not a picture', async () => {
    setUp({ background: 'none' })
    move(10)
    await settle()
    expect(create).not.toHaveBeenCalled()
  })

  it('stays a still picture without WebGL2', async () => {
    create.mockRestore()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    const { container } = setUp()
    move(10)
    await settle()
    move(20)
    await settle()
    expect(container.querySelector('canvas')?.dataset.active).toBeUndefined()
  })
})
