import { useEffect, useRef } from 'react'
import { parseCssUrl, parsePositive, parseSeconds } from './inkMath.ts'
import type { InkOptions, InkSimulation, Point } from './inkSimulation.ts'
import styles from './InkBackground.module.css'

/** After a pause this long the mouse may be somewhere else, so start a new path. */
const NEW_PATH_MS = 100

export function InkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let simulation: InkSimulation | null = null
    let status: 'waiting' | 'loading' | 'ready' | 'off' = 'waiting'
    let removed = false
    let last: (Point & { time: number }) | null = null

    const setActive = (active: boolean) => {
      canvas.dataset.active = String(active)
    }

    async function load(target: HTMLCanvasElement) {
      status = 'loading'
      try {
        const options = readOptions(setActive)
        if (options) {
          const { createInkSimulation } = await import('./inkSimulation.ts')
          if (removed) return
          simulation = await createInkSimulation(target, options)
        }
      } catch (error) {
        console.warn('Ink background is off:', error)
      }
      if (removed) simulation?.destroy()
      status = simulation ? 'ready' : 'off'
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || status === 'off') return
      const from = last
      const to = { x: event.clientX, y: event.clientY, time: event.timeStamp }
      last = to
      if (status === 'waiting') void load(canvas)
      if (from && to.time - from.time < NEW_PATH_MS) simulation?.stir(from, to)
    }
    const backToPicture = () => simulation?.reset()
    const onContextLost = () => {
      status = 'off'
      simulation?.reset()
      simulation = null
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', backToPicture)
    canvas.addEventListener('webglcontextlost', onContextLost)
    return () => {
      removed = true
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', backToPicture)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      simulation?.destroy()
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}

/** Picture and feel come from the design tokens. Null when the background is not a picture. */
function readOptions(onActiveChange: InkOptions['onActiveChange']): InkOptions | null {
  const tokens = getComputedStyle(document.documentElement)
  const imageUrl = parseCssUrl(getComputedStyle(document.body, '::before').backgroundImage)
  if (!imageUrl) return null
  return {
    imageUrl,
    paper: getComputedStyle(document.body).backgroundColor,
    strength: parsePositive(tokens.getPropertyValue('--ink-strength'), 1),
    radius: parsePositive(tokens.getPropertyValue('--ink-radius'), 0.06),
    healTime: parseSeconds(tokens.getPropertyValue('--ink-heal-time'), 25),
    onActiveChange,
  }
}
