import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { clamp01, lerp, smooth } from '../lib/scroll'

/**
 * Prosedürel U-ark ağızlık. Birim: milimetre.
 * Eksenler: +z ön dişler, -z arkın açık ucu, +y üst çene.
 */

const GROUND = 0x060609
const LEDS_PER_ROW = 13

type Frame = { p: THREE.Vector3; n: THREE.Vector3 }

function archFrames(count: number): Frame[] {
  const half: [number, number][] = [[31, -28], [29.5, -14], [24.5, 1], [14.5, 14]]
  const pts = [
    ...half.map(([x, z]) => new THREE.Vector3(-x, 0, z)),
    new THREE.Vector3(0, 0, 19),
    ...[...half].reverse().map(([x, z]) => new THREE.Vector3(x, 0, z)),
  ]
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal')
  const up = new THREE.Vector3(0, 1, 0)
  return Array.from({ length: count + 1 }, (_, i) => ({
    p: curve.getPointAt(i / count),
    n: curve.getTangentAt(i / count).cross(up).normalize(),
  }))
}

/** H kesit: üst ve alt diş oluğu, köşeleri yuvarlatılmış, saat yönünün tersine */
function hProfile(): THREE.Vector2[] {
  const W = 6.4, w = 3.9, H = 9, web = 1.5, r = 1.1
  const c: [number, number][] = [
    [W, -H], [W, H], [w, H], [w, web], [-w, web], [-w, H],
    [-W, H], [-W, -H], [-w, -H], [-w, -web], [w, -web], [w, -H],
  ]
  const out: THREE.Vector2[] = []
  c.forEach((q, i) => {
    const cur = new THREE.Vector2(...q)
    const a = new THREE.Vector2(...c[(i + 11) % 12]).sub(cur).setLength(r).add(cur)
    const b = new THREE.Vector2(...c[(i + 1) % 12]).sub(cur).setLength(r).add(cur)
    for (let k = 0; k <= 6; k++) {
      const t = k / 6
      out.push(new THREE.Vector2(
        (1 - t) ** 2 * a.x + 2 * t * (1 - t) * cur.x + t * t * b.x,
        (1 - t) ** 2 * a.y + 2 * t * (1 - t) * cur.y + t * t * b.y,
      ))
    }
  })
  return out
}

function sweep(profile: THREE.Vector2[], frames: Frame[]) {
  const m = profile.length
  const pos: number[] = []
  const idx: number[] = []
  const ring = (f: Frame) => profile.forEach((q) => pos.push(f.p.x + f.n.x * q.x, q.y, f.p.z + f.n.z * q.x))
  frames.forEach(ring)
  for (let i = 0; i < frames.length - 1; i++)
    for (let j = 0; j < m; j++) {
      const a = i * m + j, b = i * m + ((j + 1) % m)
      idx.push(a, a + m, b, b, a + m, b + m)
    }
  const tris = THREE.ShapeUtils.triangulateShape(profile, [])
  ;[frames[0], frames[frames.length - 1]].forEach((f, end) => {
    const base = pos.length / 3
    ring(f)
    tris.forEach(([a, b, c]) => (end ? idx.push(base + a, base + c, base + b) : idx.push(base + a, base + b, base + c)))
  })
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

function ribbon(frames: Frame[], offset: number, h: number) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = []
  frames.forEach((f, i) => {
    for (const s of [-1, 1]) {
      pos.push(f.p.x + f.n.x * offset, s * h, f.p.z + f.n.z * offset)
      uv.push(i / (frames.length - 1), (s + 1) / 2)
    }
    if (i) idx.push(i * 2 - 2, i * 2, i * 2 - 1, i * 2 - 1, i * 2, i * 2 + 1)
  })
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/** Polyimid zemin ve bakır yollar */
function circuitTexture() {
  const c = document.createElement('canvas')
  c.width = 4096
  c.height = 512
  const x = c.getContext('2d')!
  x.fillStyle = '#6b3410'
  x.fillRect(0, 0, 4096, 512)
  x.strokeStyle = '#d98d50'
  x.fillStyle = '#e8a468'
  x.lineJoin = 'round'
  for (const y of [22, 490]) { x.lineWidth = 12; x.beginPath(); x.moveTo(0, y); x.lineTo(4096, y); x.stroke() }
  x.lineWidth = 6
  for (let k = 0; k < 5; k++) {
    const y = 216 + k * 20
    x.beginPath()
    x.moveTo(0, y)
    for (let i = 0; i < LEDS_PER_ROW; i++) {
      const cx = ((i + 0.5) / LEDS_PER_ROW) * 4096
      const d = i % 2 ? 26 : -26
      x.lineTo(cx - 110, y); x.lineTo(cx - 84, y + d); x.lineTo(cx + 84, y + d); x.lineTo(cx + 110, y)
    }
    x.lineTo(4096, y)
    x.stroke()
  }
  for (let i = 0; i < LEDS_PER_ROW; i++) {
    const cx = ((i + 0.5) / LEDS_PER_ROW) * 4096
    for (const [cy, s] of [[126, 1], [386, -1]]) {
      x.fillRect(cx - 78, cy - 62, 26, 124)
      x.fillRect(cx + 52, cy - 62, 26, 124)
      x.lineWidth = 7
      x.beginPath(); x.moveTo(cx - 65, cy); x.lineTo(cx - 65, s > 0 ? 22 : 490); x.stroke()
      x.beginPath(); x.moveTo(cx + 65, cy); x.lineTo(cx + 65, s > 0 ? 200 : 312); x.stroke()
      x.beginPath(); x.arc(cx + 65, s > 0 ? 200 : 312, 10, 0, 7); x.fill()
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const x = c.getContext('2d')!
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.12, 'rgba(255,255,255,.55)')
  g.addColorStop(0.4, 'rgba(255,255,255,.12)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

/** Koyu oda, üç yumuşak ışık kutusu */
function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene()
  s.background = new THREE.Color(0x08080b)
  const box = (w: number, h: number, p: [number, number, number], i: number, c = 0xfff4ea) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }))
    m.position.set(...p)
    m.lookAt(0, 0, 0)
    s.add(m)
  }
  box(9, 3, [0, 8, 1], 5)
  box(1.6, 9, [-9, 1, 3], 4)
  box(1.2, 8, [8, 2, -5], 5, 0xe9eef2)
  box(7, 1, [0, 3, 9], 2)
  const pm = new THREE.PMREMGenerator(renderer)
  const rt = pm.fromScene(s, 0.035)
  pm.dispose()
  return rt.texture
}

// p, azimut°, yükseliş°, uzaklık, hedef [x,y,z], yatay kayma
type Key = [number, number, number, number, [number, number, number], number]
const KEYS: Key[] = [
  [0.0, 0, 9, 172, [0, 0, 0], 0.17],
  [0.2, 24, 20, 164, [0, 0, 0], 0.17],
  [0.33, 34, 32, 200, [0, 10, 4], 0.19],
  [0.42, 158, 36, 212, [0, 0, 0], 0.18],
  [0.485, 180, 24, 205, [0, 0, 2], 0.18],
  [0.57, 180, 0, 20, [0, 4.5, 17], 0.0],
  [1.0, 180, 0, 20, [0, 4.5, 17], 0.0],
]

export type DeviceInput = {
  mode: 'hero' | 'stage'
  progress: number
  time: number
  pointer: { x: number; y: number }
  power: number
  still: boolean
  /** Hero metninin ekrandaki alt sınırı (px), dikey ekranda model bunun altına yerleşir */
  textBottom: number
}
export type Anchor = 'mcu' | 'fpcb' | 'led'

export function createDevice(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setClearColor(GROUND, 1)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.transmissionResolutionScale = 0.6

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(GROUND)
  scene.environment = studio(renderer)
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 900)

  const frames = archFrames(150)

  // Silikon kabuk
  const silicone = new THREE.MeshPhysicalMaterial({
    color: 0xf7efe9, roughness: 0.34, transmission: 0.74, thickness: 3.2, ior: 1.41,
    attenuationColor: new THREE.Color(0xe2cfc4), attenuationDistance: 16,
    clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 1.5, transparent: true,
  })
  const shell = new THREE.Group()
  const body = sweep(hProfile(), frames)
  // Derinlik ön geçişi: kabuk solarken arka yüzeyler ön yüzeyin üstüne çizilmesin
  const depth = new THREE.Mesh(body, new THREE.MeshBasicMaterial({ colorWrite: false }))
  depth.renderOrder = 10
  shell.add(depth, new THREE.Mesh(body, silicone))
  const housing = new THREE.Mesh(
    new RoundedBoxGeometry(24, 11, 15, 5, 2.6),
    new THREE.MeshPhysicalMaterial({ color: 0x3a3b42, roughness: 0.46, clearcoat: 0.3, transparent: true }),
  )
  housing.position.set(0, 0, 32)
  shell.add(housing)
  scene.add(shell)

  // Esnek devre
  const RIB = 5.1
  const core = new THREE.Group()
  core.add(new THREE.Mesh(
    ribbon(frames, RIB, 7.4),
    new THREE.MeshStandardMaterial({ map: circuitTexture(), roughness: 0.38, metalness: 0.45, side: THREE.DoubleSide }),
  ))

  // LED dizisi: 660 ve 850 nm dönüşümlü
  const total = LEDS_PER_ROW * 2
  const bodies = new THREE.InstancedMesh(new RoundedBoxGeometry(3.5, 3.5, 1, 2, 0.25), new THREE.MeshStandardMaterial({ color: 0xd8d4cc, roughness: 0.5 }), total)
  const lensMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
  const lenses = new THREE.InstancedMesh(new THREE.SphereGeometry(1.25, 20, 12), lensMat, total)
  const leds: { pos: THREE.Vector3; dir: THREE.Vector3; red: boolean }[] = []
  const o = new THREE.Object3D()
  for (let i = 0; i < LEDS_PER_ROW; i++)
    for (const row of [0, 1]) {
      const f = frames[Math.round(((i + 0.5) / LEDS_PER_ROW) * 150)]
      const dir = f.n.clone().negate()
      const pos = f.p.clone().addScaledVector(f.n, RIB - 0.6).setY(row ? -4.1 : 4.1)
      const id = leds.length
      o.position.copy(pos)
      o.lookAt(pos.clone().add(dir))
      o.scale.set(1, 1, 1)
      o.updateMatrix()
      bodies.setMatrixAt(id, o.matrix)
      o.position.addScaledVector(dir, 0.35)
      o.scale.set(1, 1, 0.6)
      o.updateMatrix()
      lenses.setMatrixAt(id, o.matrix)
      leds.push({ pos: pos.clone().addScaledVector(dir, 1.1), dir, red: (i + row) % 2 === 0 })
    }
  core.add(bodies, lenses)

  const glowGeo = new THREE.BufferGeometry().setFromPoints(leds.map((l) => l.pos))
  const glowCol = new THREE.Float32BufferAttribute(new Float32Array(total * 3), 3)
  glowGeo.setAttribute('color', glowCol)
  const glow = new THREE.Points(glowGeo, new THREE.PointsMaterial({
    size: 17, map: glowTexture(), vertexColors: true, blending: THREE.AdditiveBlending,
    transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
  }))
  core.add(glow)

  // Kontrol kartı
  const board = new THREE.Group()
  const part = (w: number, h: number, d: number, x: number, y: number, z: number, color: number, metal = 0) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * 0.2), new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: metal }))
    m.position.set(x, y, z)
    board.add(m)
  }
  part(20, 0.8, 12, 0, 0, 0, 0x17241f)
  part(8, 1.5, 7.5, -4.5, 1.1, 0, 0xb9bbbd, 0.95)
  part(3, 1.1, 3, 3.4, 0.9, -2.6, 0x0c0c0e)
  part(3, 1.1, 3, 3.4, 0.9, 2.4, 0x0c0c0e)
  for (let i = 0; i < 4; i++) part(1.6, 0.7, 0.9, 7.6, 0.7, -3.9 + i * 2.5, 0xcaa06c, 0.4)
  board.position.set(0, -1, 32)
  core.add(board)
  scene.add(core)

  const key = new THREE.DirectionalLight(0xfff1e4, 1.6)
  key.position.set(-40, 90, 50)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0xe8eef4, 1.3)
  rim.position.set(60, 40, -80)
  scene.add(rim)
  const reds = [[0, 0, 6], [-20, 0, -8], [20, 0, -8]].map(([x, y, z]) => {
    const l = new THREE.PointLight(0xff2040, 0, 70, 1.6)
    l.position.set(x, y, z)
    scene.add(l)
    return l
  })

  const RED = new THREE.Color(0xff2e4c), NIR = new THREE.Color(0x5a0d18), OFF = new THREE.Color(0x2a2628), tmp = new THREE.Color()
  const target = new THREE.Vector3(), view = new THREE.Vector3(), proj = new THREE.Vector3()
  const anchors: Record<Anchor, THREE.Vector3> = {
    mcu: new THREE.Vector3(-4.5, 1.5, 32),
    fpcb: frames[118].p.clone().addScaledVector(frames[118].n, RIB).setY(7),
    led: leds[LEDS_PER_ROW - 1].pos,
  }
  let W = 0, H = 0, px = 0, py = 0

  function resize() {
    W = innerWidth
    H = canvas.clientHeight || innerHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio, W < 768 ? 1.5 : 1.75))
    renderer.setSize(W, H, false)
    camera.aspect = W / H
  }
  resize()

  function render(s: DeviceInput) {
    px = lerp(px, s.pointer.x, 0.05)
    py = lerp(py, s.pointer.y, 0.05)
    const portrait = W / H < 0.95
    let az: number, el: number, dist: number, shift: number, shiftY = 0
    let lift = 0

    if (s.mode === 'hero') {
      az = 212 + px * 7 + (s.still ? 0 : Math.sin(s.time / 5200) * 4)
      el = 34 + py * 4
      dist = 218
      shift = 0.25
      target.set(0, 0, 0)
      if (portrait) shiftY = Math.max(0.81, (s.textBottom + W * 0.31) / H) - 0.5
    } else {
      const p = s.progress
      let i = 0
      while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++
      const a = KEYS[i], b = KEYS[i + 1]
      const t = smooth(a[0], b[0], p)
      az = lerp(a[1], b[1], t)
      el = lerp(a[2], b[2], t)
      dist = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), t))
      target.set(...a[4]).lerp(proj.set(...b[4]), t)
      shift = lerp(a[5], b[5], t)
      lift = smooth(0.25, 0.37, p)
      const near = 1 - smooth(0.49, 0.57, p)
      az += px * 3 * near
      if (portrait) shiftY = (H < 720 ? -0.02 : -0.1) * near
    }

    if (portrait) {
      shift = 0
      dist *= lerp(1, Math.max(1, 1.02 / camera.aspect), clamp01((dist - 20) / 80))
    } else dist *= lerp(1, Math.max(1, 1.6 / camera.aspect), clamp01((dist - 20) / 80))
    const A = THREE.MathUtils.degToRad(az), E = THREE.MathUtils.degToRad(el)
    camera.position.set(Math.sin(A) * Math.cos(E), Math.sin(E), Math.cos(A) * Math.cos(E)).multiplyScalar(dist).add(target)
    camera.lookAt(target)
    camera.setViewOffset(W, H, -shift * W, -shiftY * H, W, H)

    shell.position.y = lift * 27
    const fade = s.mode === 'stage' ? 1 - 0.55 * lift - 0.45 * smooth(0.37, 0.43, s.progress) : 1
    shell.visible = fade > 0.01
    shell.children.forEach((c) => (((c as THREE.Mesh).material as THREE.Material).opacity = fade))

    const breath = s.still ? 1 : 0.86 + 0.14 * Math.sin(s.time / 1100)
    const power = s.power * breath
    leds.forEach((l, i) => {
      lenses.setColorAt(i, tmp.copy(OFF).lerp(l.red ? RED : NIR, s.power))
      const facing = clamp01(view.copy(camera.position).sub(l.pos).normalize().dot(l.dir) * 0.9 + 0.22)
      const k = l.red ? power * facing * 0.85 : 0
      glowCol.setXYZ(i, RED.r * k, RED.g * k, RED.b * k)
    })
    lenses.instanceColor!.needsUpdate = true
    glowCol.needsUpdate = true
    reds.forEach((l) => (l.intensity = 420 * power))
    renderer.render(scene, camera)
  }

  /** 3B noktanın ekran konumu (px) */
  function project(a: Anchor) {
    proj.copy(anchors[a]).project(camera)
    return { x: ((proj.x + 1) / 2) * W, y: ((1 - proj.y) / 2) * H }
  }

  return { render, resize, project, dispose: () => renderer.dispose() }
}
export type Device = ReturnType<typeof createDevice>
