type RGB = [number, number, number]
type Star = [x: number, y: number, z: number, ...rgb: RGB]
type Shape = 0 | 1 | 2
type Blend = [galaxy: number, knot: number, flower: number]
const TAU = Math.PI * 2
const { sin, cos, sqrt, pow, min, max } = Math

// Deterministic sampling keeps the sky and every fine filament stable across frames.
function randomSource() {
  let seed = 73197
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function mix(a: RGB, b: RGB, t: number): RGB {
  const s = min(1, max(0, t))
  return [a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1]), a[2] + s * (b[2] - a[2])]
}

function sampleCloud(count: number) {
  const rand = randomSource()
  const bell = () => (rand() + rand() + rand() + rand() - 2) * 1.73
  const silver: RGB = [0.76, 0.84, 0.95]
  const mist: RGB = [0.44, 0.59, 0.8]
  const ice: RGB = [0.57, 0.76, 1]
  const slate: RGB = [0.31, 0.44, 0.65]
  const pearl: RGB = [1, 0.94, 0.85]

  function galaxy(): Star {
    const core = rand() < 0.105
    const r = core ? Math.abs(bell()) * 0.079 : 0.026 + 0.97 * pow(rand(), 1.29)
    const arm = Math.floor(rand() * 4)
    const lane = rand()
    const scatter = core ? 2 : lane < 0.15 ? 0.68 : lane < 0.4 ? 0.23 : 0.065
    const a =
      (TAU * arm) / 4 - 4.1 * Math.log(1 + r * 2.8) + 0.15 * sin(arm + r * 14) + bell() * scatter
    const radius = r + bell() * (0.006 + scatter * 0.09)
    const z = bell() * (core ? 0.04 : 0.012 + scatter * 0.075)
    const shade = rand()
    let hue = shade < 0.36 ? mist : shade < 0.62 ? slate : shade < 0.84 ? ice : silver
    if (lane < 0.035) hue = pearl
    hue = mix(mix(pearl, silver, r * 6), hue, (r - 0.05) * 4.7)
    const light = (core ? 0.31 : 0.83 - 0.38 * r * r) * (0.94 + 0.26 * sin(r * 76 + arm * 12))
    return [radius * cos(a), radius * sin(a), z, hue[0] * light, hue[1] * light, hue[2] * light]
  }

  function trefoil(): Star {
    const t = TAU * rand()
    const thread = Math.floor(rand() * 18)
    const cloud = rand() < 0.21
    const phi = (thread * TAU) / 18 + t * (thread % 2 ? 4 : 6) + bell() * (cloud ? 0.65 : 0.038)
    const r = 0.101 + 0.039 * sin(t * 5 + thread) + bell() * (cloud ? 0.052 : 0.004)
    // A parallel ribbon twists around the parametrised trefoil's local normal.
    const x = sin(t) + 2 * sin(2 * t)
    const y = cos(t) - 2 * cos(2 * t)
    const dx = cos(t) + 4 * cos(2 * t)
    const dy = -sin(t) + 4 * sin(2 * t)
    const normal = (r * cos(phi)) / sqrt(dx * dx + dy * dy)
    const hue = thread === 1 ? pearl : mix(ice, slate, 0.5 + 0.55 * cos(t * 3 + 0.2 * thread))
    const light = cloud ? 0.31 : 0.61 + 0.18 * cos(t * 8)
    return [
      x * 0.31 + dy * normal,
      y * 0.31 - dx * normal + 0.17,
      -0.41 * sin(3 * t) + r * sin(phi),
      hue[0] * light,
      hue[1] * light,
      hue[2] * light,
    ]
  }

  function blossom(): Star {
    const layer = rand()
    if (layer < 0.045) {
      const t = TAU * rand()
      const r = sqrt(rand())
      return [
        0.139 * r * cos(t),
        0.139 * r * sin(t),
        0.27 - r * r * 0.097,
        0.57,
        0.48 + 0.1 * rand(),
        0.45,
      ]
    }
    const inner = layer < 0.47
    const petals = inner ? 9 : 13
    const petal = Math.floor(rand() * petals)
    const t = rand()
    const vein = rand()
    const u =
      vein < 0.24
        ? rand() > 0.5
          ? 1
          : -1
        : vein < 0.53
          ? Math.floor(rand() * 13) / 6 - 1
          : rand() * 2 - 1
    const blur = rand() < 0.13 ? 0.041 : 0.0065
    const width = 0.345 * pow(sin(t * Math.PI), 0.65)
    const angle = ((petal + (inner ? 0.25 : 0)) * TAU) / petals + u * width + 0.65 * t
    const r = (0.11 + 0.88 * t) * (inner ? 0.68 : 1) * (1 - 0.058 * u * u) + bell() * blur
    const z = 0.22 * cos(t * 5.4) + (inner ? 0.26 : 0) + 0.15 * u * u + bell() * blur
    const hue = inner ? mix(pearl, ice, t) : mix(slate, silver, t)
    const light = (0.27 + 0.86 * t) * (vein < 0.24 ? 1 : 0.54)
    return [r * cos(angle), r * sin(angle), z, hue[0] * light, hue[1] * light, hue[2] * light]
  }

  const forms = [galaxy, trefoil, blossom].map((sample) => {
    const data = new Float32Array(count * 6)
    for (let i = 0; i < count; i++) data.set(sample(), i * 6)
    return data
  }) as [Float32Array, Float32Array, Float32Array]
  // One set of star sizes and scintillation phases follows particles between forms.
  const stars = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) {
    const size = rand()
    const phase = rand() * TAU
    const dust = size < 0.076
    const diameter = dust ? 27 + 47 * rand() : 3.2 + 5.2 * pow(size, 7) + (size > 0.996 ? 10 : 0)
    const intensity = dust ? 0.024 : 0.21 + 0.43 * rand() + (size > 0.994 ? 0.79 : 0)
    stars.set([diameter, intensity, sin(phase), cos(phase)], i * 4)
  }
  return { forms, stars }
}

type Renderer = { draw: (data: Float32Array) => void; dispose: () => void }

function webgl(gl: WebGLRenderingContext): Renderer {
  const program = gl.createProgram()!
  function compile(type: number, source: string) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader failed')
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  compile(
    gl.VERTEX_SHADER,
    `
    attribute vec3 point;
    attribute vec3 light;
    varying mediump vec3 color;
    uniform vec2 viewport;
    void main() {
      gl_Position = vec4(point.xy * vec2(2.,-2.) / viewport, 0., 1.);
      gl_PointSize = point.z;
      color = light;
    }`,
  )
  compile(
    gl.FRAGMENT_SHADER,
    `
    precision mediump float;
    varying mediump vec3 color;
    void main() {
      vec2 d = 2. * gl_PointCoord - 1.;
      float r = dot(d, d);
      float radiance = exp(-22. * r) + .22 * exp(-4.5 * r);
      gl_FragColor = vec4(color * radiance, 1.);
    }`,
  )
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(program) ?? 'Link failed')
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  for (const [name, offset] of [
    ['point', 0],
    ['light', 12],
  ] as const) {
    const index = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index, 3, gl.FLOAT, false, 24, offset)
  }
  const viewport = gl.getUniformLocation(program, 'viewport')
  gl.clearColor(5 / 255, 11 / 255, 24 / 255, 1)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)
  return {
    draw(data) {
      const w = gl.drawingBufferWidth,
        h = gl.drawingBufferHeight
      gl.viewport(0, 0, w, h)
      gl.uniform2f(viewport, w, h)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STREAM_DRAW)
      gl.drawArrays(gl.POINTS, 0, data.length / 6)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

// The same projected cloud is usable on systems with GPU acceleration disabled.
function canvas2D(ctx: CanvasRenderingContext2D): Renderer {
  const atlas = document.createElement('canvas')
  atlas.width = 1024
  atlas.height = 512
  const pen = atlas.getContext('2d')!
  for (let i = 0; i < 512; i++) {
    const x = (i % 32) * 32 + 16,
      y = Math.floor(i / 32) * 32 + 16
    const rgb = [i >> 6, (i >> 3) & 7, i & 7].map((v) => Math.round((255 * v) / 7)).join(',')
    const gradient = pen.createRadialGradient(x, y, 0, x, y, 16)
    for (const t of [0, 0.12, 0.25, 0.4, 0.6, 0.8, 1]) {
      const light = min(1, Math.exp(-22 * t * t) + 0.22 * Math.exp(-4.5 * t * t))
      gradient.addColorStop(t, 'rgba(' + rgb + ',' + light + ')')
    }
    pen.fillStyle = gradient
    pen.fillRect(x - 16, y - 16, 32, 32)
  }
  return {
    draw(p) {
      const { width, height } = ctx.canvas
      ctx.fillStyle = '#050b18'
      ctx.fillRect(0, 0, width, height)
      ctx.save()
      ctx.translate(width / 2, height / 2)
      ctx.globalCompositeOperation = 'lighter'
      for (let i = 0; i < p.length; i += 6) {
        const r = p[i + 3]!,
          g = p[i + 4]!,
          b = p[i + 5]!
        const light = max(r, g, b)
        if (light < 0.002) continue
        const s = 7 / light
        const k = Math.round(r * s) * 64 + Math.round(g * s) * 8 + Math.round(b * s)
        const d = p[i + 2]!
        ctx.globalAlpha = min(1, light)
        ctx.drawImage(
          atlas,
          (k % 32) * 32,
          (k >> 5) * 32,
          32,
          32,
          p[i]! - d / 2,
          p[i + 1]! - d / 2,
          d,
          d,
        )
      }
      ctx.restore()
    },
    dispose() {
      atlas.width = 0
    },
  }
}

function sky(data: Float32Array, width: number, height: number, count: number) {
  const rand = randomSource()
  const unit = min(width / 860, height / 590)
  for (let i = 0; i < count; i++) {
    const light = 0.13 + 0.68 * pow(rand(), 3)
    data.set(
      [
        (rand() - 0.5) * width,
        (rand() - 0.5) * height,
        max(1.8, unit * (rand() > 0.975 ? 9 : 3.8)),
        0.6 * light,
        0.78 * light,
        light,
      ],
      i * 6,
    )
  }
}

// Interleaved coordinates, size and radiance are shared between the two render paths.
function createFrame(count: number) {
  const {
    forms: [galaxy, knot, flower],
    stars,
  } = sampleCloud(count)
  const skyCount = 1750
  const data = new Float32Array((count + skyCount) * 6)
  let oldWidth = 0,
    oldHeight = 0
  return (
    width: number,
    height: number,
    cssHeight: number,
    time: number,
    pitch: number,
    yaw: number,
    weights: Blend,
  ) => {
    if (width !== oldWidth || height !== oldHeight) {
      sky(data, width, height, skyCount)
      oldWidth = width
      oldHeight = height
    }
    const [a, b, c] = weights
    const phase = sin(time * 0.85),
      pulse = cos(time * 0.85)
    const cx = cos(pitch),
      sx = sin(pitch),
      cy = cos(yaw),
      sy = sin(yaw)
    const spin = -0.105 + time * 0.057
    const co = cos(spin),
      so = sin(spin)
    const tilt = 1.127 + 0.077 * sin(time * 0.25)
    const ct = cos(tilt),
      st = sin(tilt)
    // The blend stays continuous even if the user picks another form mid-flight.
    const morph = 1 - a * a - b * b - c * c
    const knotTurn = 0.31 * sin(time * 0.29)
    const bloomTurn = 0.077 * time
    const knotX = b * cos(knotTurn),
      knotY = b * sin(knotTurn)
    const bloomX = c * cos(bloomTurn),
      bloomY = c * sin(bloomTurn)
    // Fit the projected disk, including when the user turns it face-on.
    const projectedX = -0.255 * cx + 0.967 * sx * sy
    const projectedY = 0.967 * ct * cx - sx * (cy * st - 0.255 * ct * sy)
    const extent = max(0.55, sqrt(projectedX ** 2 + projectedY ** 2))
    // Keep the controls clear, using the same composition for the high-res export.
    const unit = height / max(cssHeight, 1)
    const headroom = min(0.12 * height, 29 * unit)
    const radius = height * 0.45 - headroom
    const scale = min(0.422 * width, radius * (0.89 + a * (0.987 / extent - 0.89)))
    // Match apparent brightness using fewer, larger lights in the software fallback.
    const density = sqrt(66000 / count),
      diameterScale = sqrt(density)
    const pixel = min(width / 860, height / 590)
    for (let i = 0, j = 0; i < count * 6; i += 6, j += 4) {
      const gx = co * galaxy[i]! - so * galaxy[i + 1]!
      const gy = so * galaxy[i]! + co * galaxy[i + 1]!
      const h = gy * ct + galaxy[i + 2]! * st
      const flicker = phase * stars[j + 2]! + pulse * stars[j + 3]!
      const spread = morph * (0.48 + 0.24 * flicker)
      const x =
        a * (0.967 * gx + 0.255 * h) +
        knotX * knot[i]! -
        knotY * knot[i + 1]! +
        bloomX * flower[i]! -
        bloomY * flower[i + 1]! +
        spread * stars[j + 2]!
      const y =
        a * (0.967 * h - 0.255 * gx) +
        knotX * knot[i + 1]! +
        knotY * knot[i]! +
        bloomX * flower[i + 1]! +
        bloomY * flower[i]! +
        spread * stars[j + 3]!
      const z = a * (gy * st - galaxy[i + 2]! * ct) + b * knot[i + 2]! + c * flower[i + 2]!
      const depth = cy * z - sy * x
      const distance = sx * y + cx * depth
      const perspective = 1 / (1 - 0.18 * distance)
      const diameter = max(1.7, pixel * stars[j]! * perspective * diameterScale)
      const strength = (1 + 0.28 * flicker) * (1 + 0.48 * distance) * stars[j + 1]! * density
      const k = i + skyCount * 6
      data[k] = scale * perspective * (cy * x + sy * z)
      data[k + 1] = -headroom + scale * perspective * (cx * y - sx * depth)
      data[k + 2] = diameter
      for (let offset = 3; offset < 6; offset++) {
        data[k + offset] =
          strength * (a * galaxy[i + offset]! + b * knot[i + offset]! + c * flower[i + offset]!)
      }
    }
    return data
  }
}

export function createCosmos(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  let renderer = gl ? webgl(gl) : canvas2D(canvas.getContext('2d')!)
  const frame = createFrame(gl ? 66000 : 12000)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let paused = motion.matches,
    visible = false,
    lost = false,
    destroyed = false
  let raf = 0,
    last = 0,
    time = 0
  let yaw = 0,
    pitch = 0,
    vx = 0,
    vy = 0
  let drag: { x: number; y: number; id: number; at: number } | undefined
  let current: Shape = 0,
    mixTime = 1
  let start: Blend = [1, 0, 0]
  let returnFrom: { yaw: number; pitch: number } | undefined
  const weights: Blend = [1, 0, 0]

  function draw() {
    renderer.draw(
      frame(
        canvas.width,
        canvas.height,
        canvas.clientHeight,
        time,
        pitch + 0.044 * sin(time * 0.31),
        yaw + 0.17 * sin(time * 0.19),
        weights,
      ),
    )
  }

  function wake() {
    if (!raf && visible && !document.hidden && !lost && !destroyed)
      raf = requestAnimationFrame(tick)
  }
  function tick(now: number) {
    raf = 0
    if (!visible || document.hidden || lost || destroyed) {
      last = 0
      return
    }
    const dt = last ? min((now - last) / 1000, 0.05) : 0
    last = now
    const moving = !paused && !drag
    if (moving) {
      time += dt
      yaw += vx * dt
      pitch += vy * dt
      vx *= Math.exp(-4.7 * dt)
      vy *= Math.exp(-4.7 * dt)
    }
    if (mixTime < 1) {
      mixTime = motion.matches ? 1 : min(1, mixTime + dt / 1.45)
      const t = mixTime * mixTime * (3 - 2 * mixTime)
      if (returnFrom) {
        yaw = returnFrom.yaw * (1 - t)
        pitch = returnFrom.pitch * (1 - t)
      }
      for (let i = 0; i < 3; i++) weights[i] = start[i]! * (1 - t) + (current === i ? t : 0)
    }
    draw()
    if (moving || mixTime < 1) wake()
    else last = 0
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    const dpr = min(devicePixelRatio, gl ? 2 : 1.4, 3200 / max(width, height))
    const w = Math.round(dpr * width),
      h = Math.round(dpr * height)
    if (w !== canvas.width) canvas.width = w
    if (h !== canvas.height) canvas.height = h
    wake()
  }
  function down(e: PointerEvent) {
    if (e.button !== 0 || drag) return
    returnFrom = undefined
    canvas.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp }
    vx = vy = 0
  }
  function move(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return
    const factor = 3.4 / min(canvas.clientWidth, canvas.clientHeight)
    const dx = (e.clientX - drag.x) * factor
    const dy = (drag.y - e.clientY) * factor
    const dt = max(10, e.timeStamp - drag.at)
    yaw += dx
    pitch += dy
    vx = 0.55 * vx + 0.45 * max(-3, min(3, (dx * 1000) / dt))
    vy = 0.55 * vy + 0.45 * max(-3, min(3, (dy * 1000) / dt))
    drag = { id: drag.id, x: e.clientX, y: e.clientY, at: e.timeStamp }
    wake()
  }
  function up(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return
    if (paused || motion.matches || e.timeStamp - drag.at > 100) vx = vy = 0
    drag = undefined
    wake()
  }
  function key(e: KeyboardEvent) {
    if (e.ctrlKey || e.altKey || e.metaKey) return
    switch (e.key) {
      case 'ArrowLeft':
        yaw -= 0.13
        break
      case 'ArrowRight':
        yaw += 0.13
        break
      case 'ArrowUp':
        pitch += 0.13
        break
      case 'ArrowDown':
        pitch -= 0.13
        break
      default:
        return
    }
    e.preventDefault()
    returnFrom = undefined
    vx = vy = 0
    wake()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    wake()
  })
  const size = new ResizeObserver(resize)
  const events = new AbortController()
  const options = { signal: events.signal }
  canvas.addEventListener('pointerdown', down, options)
  canvas.addEventListener('pointermove', move, options)
  canvas.addEventListener('lostpointercapture', up, options)
  canvas.addEventListener('keydown', key, options)
  canvas.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault()
      lost = true
    },
    options,
  )
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      renderer = webgl(gl!)
      lost = false
      wake()
    },
    options,
  )
  document.addEventListener('visibilitychange', wake, options)
  motion.addEventListener(
    'change',
    () => {
      paused = motion.matches
      wake()
    },
    options,
  )
  size.observe(canvas)
  observer.observe(canvas)
  resize()
  return {
    setShape(index: number) {
      if (index === current || (index !== 0 && index !== 1 && index !== 2)) return
      const wrap = (value: number) => Math.atan2(sin(value), cos(value))
      returnFrom = { yaw: wrap(yaw), pitch: wrap(pitch) }
      vx = vy = 0
      start = [...weights]
      current = index
      mixTime = 0
      wake()
    },
    setPaused(value: boolean) {
      paused = value
      vx = vy = 0
      wake()
    },
    resetView() {
      returnFrom = undefined
      yaw = pitch = vx = vy = time = 0
      wake()
    },
    async exportPng(): Promise<Blob> {
      if (destroyed || lost) throw new Error('Canvas unavailable')
      const { width, height } = canvas
      const factor = 3840 / max(width, height)
      try {
        canvas.width = Math.round(width * factor)
        canvas.height = Math.round(height * factor)
        draw()
        return new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (blob) => (blob ? resolve(blob) : reject(new Error('PNG export failed'))),
            'image/png',
          )
        })
      } finally {
        canvas.width = width
        canvas.height = height
        draw()
      }
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(raf)
      events.abort()
      size.disconnect()
      observer.disconnect()
      renderer.dispose()
    },
  }
}
