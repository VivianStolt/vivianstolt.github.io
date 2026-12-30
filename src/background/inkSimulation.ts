import { coverScale, fullPowerTime, healPower, healRates } from './inkMath.ts'
import {
  carryShader,
  curlShader,
  divergenceShader,
  drawShader,
  flowShader,
  pressureShader,
  projectShader,
  stirShader,
  swirlShader,
  vertexShader,
} from './shaders.ts'

export interface InkOptions {
  imageUrl: string
  /** Colour behind the see-through parts of the picture, as a CSS `rgb(...)` value. */
  paper: string
  /** 1 = the water moves as fast as the mouse. */
  strength: number
  /** Size of the stirred area, as a share of the window height. */
  radius: number
  /** Seconds from the last stir until the picture is whole again. */
  healTime: number
  /** Called when the canvas should cover the still picture, and when it should not. */
  onActiveChange: (active: boolean) => void
}

export interface InkSimulation {
  /** Move the mouse from one point of the window to another, in CSS pixels. */
  stir: (from: Point, to: Point) => void
  /** Back to the still picture. The next stir starts with the new window size. */
  reset: () => void
  destroy: () => void
}

export interface Point {
  x: number
  y: number
}

/** Grid heights in cells. The water can be coarse; the offsets decide how sharp the ink is. */
const WATER_ROWS = 160
const OFFSET_ROWS = 720
const PRESSURE_ROUNDS = 24
const SWIRL = 10
const CALMING = 0.9
/** Extra calming while healing. Moving water would keep pushing the ink away from home. */
const HEAL_CALMING = 4
/** Fastest push, in window heights per second. */
const MAX_PUSH = 5
const MAX_STEP = 1 / 30
const MAX_PIXEL_RATIO = 2

interface Target {
  texture: WebGLTexture
  framebuffer: WebGLFramebuffer
  width: number
  height: number
}

interface Program {
  program: WebGLProgram
  uniform: (name: string) => WebGLUniformLocation | null
}

type Values = Record<string, number | readonly number[] | WebGLTexture>

/** Returns null when this browser or graphics card cannot run the effect. */
export async function createInkSimulation(
  canvas: HTMLCanvasElement,
  options: InkOptions,
): Promise<InkSimulation | null> {
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    // Without a real graphics card the effect would be slow, so keep the still picture.
    failIfMajorPerformanceCaveat: true,
  })
  if (!context) return null
  const gl = context
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) {
    return null
  }

  const image = new Image()
  image.src = options.imageUrl
  try {
    await image.decode()
  } catch {
    return null
  }
  if (gl.isContextLost() || Math.max(image.width, image.height) > gl.getParameter(gl.MAX_TEXTURE_SIZE)) {
    return null
  }

  const programs = {
    stir: createProgram(gl, stirShader),
    flow: createProgram(gl, flowShader),
    curl: createProgram(gl, curlShader),
    swirl: createProgram(gl, swirlShader),
    divergence: createProgram(gl, divergenceShader),
    pressure: createProgram(gl, pressureShader),
    project: createProgram(gl, projectShader),
    carry: createProgram(gl, carryShader),
    draw: createProgram(gl, drawShader),
  }
  const picture = createPicture(gl, image)
  const paper = (options.paper.match(/[\d.]+/g) ?? []).slice(0, 3).map((part) => Number(part) / 255)
  const vertexArray = gl.createVertexArray()
  gl.bindVertexArray(vertexArray)

  const { easeTime, creep } = healRates(options.healTime)
  const healTarget = fullPowerTime(options.healTime)

  let grids: ReturnType<typeof createGrids> | null = null
  let aspect = 1
  let cover: readonly number[] = [1, 1]
  let frame = 0
  let lastTime = 0
  let idle = 0
  let healed = 0
  let pending: { from: Point; to: Point } | null = null

  function createGrids() {
    const size = (rows: number) => [Math.max(1, Math.round(rows * aspect)), rows] as const
    const water = size(WATER_ROWS)
    const ink = size(Math.min(OFFSET_ROWS, canvas.height))
    return {
      velocity: createPair(gl, ...water),
      pressure: createPair(gl, ...water),
      curl: createTarget(gl, ...water),
      divergence: createTarget(gl, ...water),
      offsets: createPair(gl, ...ink),
    }
  }

  function deleteGrids() {
    if (!grids) return
    const { velocity, pressure, curl, divergence, offsets } = grids
    for (const target of [...velocity.both, ...pressure.both, curl, divergence, ...offsets.both]) {
      gl.deleteTexture(target.texture)
      gl.deleteFramebuffer(target.framebuffer)
    }
    grids = null
  }

  /** Fresh, still water at the current window size. New textures start as zeros. */
  function prepare(): boolean {
    const { clientWidth: width, clientHeight: height } = canvas
    if (width === 0 || height === 0) return false
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    aspect = width / height
    cover = coverScale(width, height, image.width, image.height)
    deleteGrids()
    grids = createGrids()
    return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
  }

  function run({ program, uniform }: Program, target: Target | null, values: Values) {
    gl.useProgram(program)
    let unit = 0
    for (const [name, value] of Object.entries(values)) {
      const location = uniform(name)
      if (typeof value === 'number') gl.uniform1f(location, value)
      else if (value instanceof WebGLTexture) {
        gl.activeTexture(gl.TEXTURE0 + unit)
        gl.bindTexture(gl.TEXTURE_2D, value)
        gl.uniform1i(location, unit++)
      } else if (Array.isArray(value)) {
        if (value.length === 2) gl.uniform2fv(location, value)
        else gl.uniform3fv(location, value)
      }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, target?.framebuffer ?? null)
    gl.viewport(0, 0, target?.width ?? canvas.width, target?.height ?? canvas.height)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  function step(now: number) {
    frame = 0
    if (!grids) return
    const elapsed = Math.max((now - lastTime) / 1000, 0.001)
    // A long pause (a hidden tab) must not make the ink jump.
    const dt = Math.min(elapsed, MAX_STEP)
    lastTime = now

    const { velocity, pressure, curl, divergence, offsets } = grids
    const texel = [1 / curl.width, 1 / curl.height]

    if (pending) {
      const { from, to } = pending
      pending = null
      const push = pushSpeed(from, to, dt)
      run(programs.stir, velocity.next, {
        velocity: velocity.now.texture,
        from: toUv(from),
        to: toUv(to),
        push,
        radius: options.radius,
        aspect,
      })
      velocity.swap()
      idle = 0
      healed = 0
    }

    const healing = healPower(idle, options.healTime)
    idle += dt
    healed += healing * dt

    run(programs.flow, velocity.next, {
      velocity: velocity.now.texture,
      aspect,
      dt,
      calming: CALMING + HEAL_CALMING * healing,
    })
    velocity.swap()
    run(programs.curl, curl, { velocity: velocity.now.texture, texel })
    run(programs.swirl, velocity.next, {
      velocity: velocity.now.texture,
      curl: curl.texture,
      texel,
      // Swirls feed themselves, so they must fade out for the water to come to rest.
      swirl: SWIRL * (1 - healing),
      dt,
    })
    velocity.swap()
    run(programs.divergence, divergence, { velocity: velocity.now.texture, texel })
    // Last frame's pressure is a good first guess, so fewer rounds are enough.
    for (let round = 0; round < PRESSURE_ROUNDS; round++) {
      run(programs.pressure, pressure.next, {
        pressure: pressure.now.texture,
        divergence: divergence.texture,
        texel,
      })
      pressure.swap()
    }
    run(programs.project, velocity.next, {
      velocity: velocity.now.texture,
      pressure: pressure.now.texture,
      texel,
    })
    velocity.swap()

    run(programs.carry, offsets.next, {
      velocity: velocity.now.texture,
      offsets: offsets.now.texture,
      aspect,
      dt,
      healing,
      easeTime,
      creep,
    })
    offsets.swap()
    run(programs.draw, null, { picture, offsets: offsets.now.texture, cover, aspect, paper })

    if (healed >= healTarget) {
      reset()
      return
    }
    frame = requestAnimationFrame(step)
  }

  function toUv({ x, y }: Point): number[] {
    return [x / canvas.clientWidth, 1 - y / canvas.clientHeight]
  }

  function pushSpeed(from: Point, to: Point, seconds: number): number[] {
    const perSecond = options.strength / (canvas.clientHeight * seconds)
    const x = (to.x - from.x) * perSecond
    const y = (from.y - to.y) * perSecond
    const slowDown = Math.min(1, MAX_PUSH / Math.max(Math.hypot(x, y), 1e-6))
    return [x * slowDown, y * slowDown]
  }

  function reset() {
    cancelAnimationFrame(frame)
    frame = 0
    pending = null
    deleteGrids()
    options.onActiveChange(false)
  }

  return {
    stir(from, to) {
      if (gl.isContextLost()) return
      if (!grids) {
        if (!prepare()) {
          deleteGrids()
          return
        }
        lastTime = performance.now()
        idle = 0
        healed = 0
        options.onActiveChange(true)
      }
      // Several mouse events can arrive between two frames: join them into one path.
      pending = { from: pending?.from ?? from, to }
      if (!frame) frame = requestAnimationFrame(step)
    },
    reset,
    destroy() {
      reset()
      gl.deleteTexture(picture)
      gl.deleteVertexArray(vertexArray)
      for (const { program } of Object.values(programs)) gl.deleteProgram(program)
    },
  }
}

function createProgram(gl: WebGL2RenderingContext, fragmentSource: string): Program {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    // Freed together with the program.
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    const logs = gl.getAttachedShaders(program)?.map((shader) => gl.getShaderInfoLog(shader))
    throw new Error(`Ink background shader failed: ${gl.getProgramInfoLog(program)} ${logs?.join(' ')}`)
  }
  const locations = new Map<string, WebGLUniformLocation | null>()
  return {
    program,
    uniform(name) {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name))
      return locations.get(name)!
    },
  }
}

function createPicture(gl: WebGL2RenderingContext, image: HTMLImageElement): WebGLTexture {
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  // Ink pulled in from outside the picture is a mirror image, not a stretched edge.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT)
  // Keeps long streaks sharp along their edges.
  const anisotropy = gl.getExtension('EXT_texture_filter_anisotropic')
  if (anisotropy) {
    const most = gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number
    gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, most))
  }
  return texture
}

/** A texture of number pairs (x, y) that a program can draw into. Starts as zeros. */
function createTarget(gl: WebGL2RenderingContext, width: number, height: number): Target {
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, width, height, 0, gl.RG, gl.HALF_FLOAT, null)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const framebuffer = gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
  return { texture, framebuffer, width, height }
}

/** Two textures: read from `now`, write to `next`, then swap. */
function createPair(gl: WebGL2RenderingContext, width: number, height: number) {
  const pair = {
    now: createTarget(gl, width, height),
    next: createTarget(gl, width, height),
    get both() {
      return [pair.now, pair.next]
    },
    swap() {
      ;[pair.now, pair.next] = [pair.next, pair.now]
    },
  }
  return pair
}
