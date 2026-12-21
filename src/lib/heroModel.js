import * as THREE from 'three'

// Hero 3D model: six code windows stacked in depth like layers under water,
// with code typing on the front window. Ported from assets/FathomCodes-hero-layers.html.
// mountHeroModel(el) draws into `el` and returns a cleanup function.

// Colors come from the site's @theme tokens in index.css (fallbacks match them),
// so the model follows the palette if it changes.
const FALLBACK = {
  'bg-base': '#080f15', 'bg-card': '#0e1420', 'bg-surface': '#15212d', 'bg-raised': '#182430',
  'accent-dark': '#0a5a6e', 'accent-mid': '#286478', accent: '#3c788c', 'accent-light': '#5a9db0',
  'text-high': '#f2f6f9', 'text-body': '#9aa7b0', 'text-muted': '#8a96a0',
  'status-preparing': '#f0b34a',
}
function readTokens() {
  const css = getComputedStyle(document.documentElement)
  const t = {}
  for (const k in FALLBACK) t[k] = css.getPropertyValue('--color-' + k).trim() || FALLBACK[k]
  return t
}
let T = FALLBACK
// Syntax colors: keywords in accent-light, strings in the product-screen amber,
// plain code in text-body, function names in text-high, comments and gutter dimmed.
let C = {}
function setPalette() {
  T = readTokens()
  C = {
    text: T['text-body'], kw: T['accent-light'], str: T['status-preparing'], num: T['status-preparing'],
    com: T['accent-mid'], fn: T['text-high'], gut: T['accent-mid'],
    pane: T['bg-card'], bar: T['bg-surface'], barRule: T['bg-raised'], dot: T['bg-raised'],
    file: T['text-muted'], cursor: T['accent-light'],
  }
}

const FILES = [
  { name: 'server.ts', lines: [
    "import { Hono } from 'hono'",
    "import { db } from './db'",
    '',
    '// every client starts with a clear spec',
    'const app = new Hono()',
    '',
    "app.get('/projects/:id', async (c) => {",
    "  const id = c.req.param('id')",
    '  const project = await db.project.find(id)',
    '  if (!project) {',
    "    return c.json({ error: 'not found' }, 404)",
    '  }',
    '  return c.json(project)',
    '})',
    '',
    'export default app' ] },
  { name: 'models.py', lines: [
    'from django.db import models',
    '',
    'class Order(models.Model):',
    "    customer = models.ForeignKey('Customer',",
    '        on_delete=models.CASCADE)',
    '    total = models.DecimalField(',
    '        max_digits=10, decimal_places=2)',
    '    status = models.CharField(max_length=20,',
    "        default='pending')",
    '    created = models.DateTimeField(auto_now_add=True)',
    '',
    '    def mark_paid(self):',
    "        self.status = 'paid'",
    '        self.save()' ] },
  { name: 'Dashboard.tsx', lines: [
    'export function Dashboard({ orders }: Props) {',
    "  const [filter, setFilter] = useState('all')",
    '',
    '  const rows = orders.filter((o) =>',
    "    filter === 'all' || o.status === filter",
    '  )',
    '',
    '  return (',
    '    <Table>',
    '      {rows.map((o) => (',
    '        <Row key={o.id} order={o} />',
    '      ))}',
    '    </Table>',
    '  )',
    '}' ] },
  { name: 'agent.py', lines: [
    'tools = [search_docs, create_ticket, send_email]',
    '',
    'async def run(task: str):',
    "    messages = [{'role': 'user', 'content': task}]",
    '    while True:',
    '        reply = await llm.chat(messages, tools=tools)',
    '        if not reply.tool_calls:',
    '            return reply.text',
    '        for call in reply.tool_calls:',
    '            result = await call.run()',
    '            messages.append(result)' ] },
  { name: 'schema.sql', lines: [
    'CREATE TABLE invoices (',
    '  id         BIGSERIAL PRIMARY KEY,',
    '  client_id  BIGINT NOT NULL REFERENCES clients(id),',
    '  amount     NUMERIC(10, 2) NOT NULL,',
    '  paid_at    TIMESTAMPTZ',
    ');',
    '',
    'CREATE INDEX idx_invoices_client',
    '  ON invoices (client_id, paid_at);' ] },
  { name: 'deploy.yml', lines: [
    'name: ship',
    'on:',
    '  push:',
    '    branches: [main]',
    'jobs:',
    '  release:',
    '    runs-on: ubuntu-latest',
    '    steps:',
    '      - uses: actions/checkout@v4',
    '      - run: npm ci && npm test',
    '      - run: npm run deploy' ] },
]

const KEYWORDS = /^(import|from|export|default|const|let|var|async|await|return|if|else|class|def|function|new|while|for|in|not|and|or|true|false|None|null|CREATE|TABLE|INDEX|PRIMARY|KEY|NOT|NULL|REFERENCES|ON|jobs|steps|name|runs-on|uses|run|branches|self)$/
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, monospace"

function tokenize(line) {
  const re = /(\/\/.*|#.*)|('[^']*'|"[^"]*"|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_-]*)|(\s+|.)/g
  const out = []
  let m
  while ((m = re.exec(line))) {
    if (m[1]) out.push([m[1], C.com])
    else if (m[2]) out.push([m[2], C.str])
    else if (m[3]) out.push([m[3], C.num])
    else if (m[4]) {
      const next = line.charAt(re.lastIndex)
      out.push([m[4], KEYWORDS.test(m[4]) ? C.kw : next === '(' ? C.fn : C.text])
    } else out.push([m[5], C.text])
  }
  return out
}

const W = 1024, H = 640, BAR = 56, LH = 31, FS = 21

// reveal = number of characters to show, or -1 for the whole file
function drawPane(ctx, file, reveal, cursorOn) {
  ctx.fillStyle = C.pane; ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = C.bar; ctx.fillRect(0, 0, W, BAR)
  ctx.fillStyle = C.barRule; ctx.fillRect(0, BAR - 2, W, 2)
  ctx.fillStyle = C.dot
  for (let d = 0; d < 3; d++) { ctx.beginPath(); ctx.arc(30 + d * 24, BAR / 2, 6, 0, Math.PI * 2); ctx.fill() }
  ctx.font = '500 19px ' + MONO; ctx.textBaseline = 'middle'
  ctx.fillStyle = C.file; ctx.fillText(file.name, 120, BAR / 2 + 1)
  ctx.font = '400 ' + FS + 'px ' + MONO
  const cw = ctx.measureText('M').width
  let count = 0, lastX = 78, lastY = BAR + 30
  for (let i = 0; i < file.lines.length; i++) {
    const y = BAR + 30 + i * LH
    if (reveal >= 0 && count > reveal) break
    ctx.fillStyle = C.gut; ctx.textAlign = 'right'
    ctx.fillText(String(i + 1), 54, y); ctx.textAlign = 'left'
    const toks = tokenize(file.lines[i])
    let x = 78
    for (let t = 0; t < toks.length; t++) {
      let s = toks[t][0]
      if (reveal >= 0 && count + s.length > reveal) s = s.slice(0, Math.max(0, reveal - count))
      ctx.fillStyle = toks[t][1]; ctx.fillText(s, x, y)
      x += s.length * cw; count += s.length
      if (s.length < toks[t][0].length) { count = reveal + 1; break }
    }
    lastX = x; lastY = y; count += 1 // newline
  }
  if (cursorOn && reveal >= 0) {
    ctx.fillStyle = C.cursor; ctx.fillRect(lastX + 2, lastY - 13, 11, 26)
  }
}

export function mountHeroModel(stage) {
  setPalette()
  const BG = new THREE.Color(T['bg-base'])
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(BG, 0)
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  stage.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(BG, 12, 25)
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60)
  camera.position.set(0, 0.4, 14.5)

  const rig = new THREE.Group() // follows the pointer
  const stack = new THREE.Group() // the model itself
  rig.add(stack); scene.add(rig)

  // ---------- the stack of code windows ----------
  const PW = 4.8, PH = PW * H / W, PD = 0.07, N = FILES.length
  const STEP = { x: 0.42, y: 0.18, z: -1.25 }
  const panes = []
  const disposables = []
  let frontCtx, frontTex

  const paneGeo = new THREE.BoxGeometry(PW, PH, PD)
  const edgeGeo = new THREE.EdgesGeometry(paneGeo)
  disposables.push(paneGeo, edgeGeo)

  for (let i = 0; i < N; i++) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H
    const cx = cv.getContext('2d')
    drawPane(cx, FILES[i], -1, false)
    const tex = new THREE.CanvasTexture(cv)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    const depthFade = 1 - i * 0.14
    const side = new THREE.MeshBasicMaterial({ color: T['bg-surface'], transparent: true, opacity: depthFade })
    const back = new THREE.MeshBasicMaterial({ color: T['bg-base'], transparent: true, opacity: depthFade })
    const front = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: depthFade })
    const mats = [side, side, side, side, front, back]
    mats.forEach((m) => { m.userData.base = m.opacity })
    const mesh = new THREE.Mesh(paneGeo, mats)
    const edgeMat = new THREE.LineBasicMaterial({ color: i === 0 ? T['accent-light'] : T['accent'], transparent: true, opacity: i === 0 ? 0.85 : 0.5 * depthFade })
    const edges = new THREE.LineSegments(edgeGeo, edgeMat)
    disposables.push(tex, side, back, front, edgeMat)
    const g = new THREE.Group(); g.add(mesh); g.add(edges)
    g.userData = { tx: i * STEP.x, ty: i * STEP.y, tz: i * STEP.z, cx, tex, edgeBase: edgeMat.opacity, mats: [side, front, back] }
    stack.add(g); panes.push(g)
    if (i === 0) { frontCtx = cx; frontTex = tex }
  }
  // centre the stack on the origin
  stack.position.set(-(N - 1) * STEP.x / 2, -(N - 1) * STEP.y / 2, -(N - 1) * STEP.z / 2)
  stack.rotation.y = -0.52; stack.rotation.x = 0.06

  // ---------- depth gauge: a fathom ruler along the stack ----------
  const gauge = new THREE.Group()
  const gx = -PW / 2 - 0.45, gy = -PH / 2 - 0.35
  const lineMat = new THREE.LineBasicMaterial({ color: T['accent'], transparent: true, opacity: 0.6 })
  const tickMat = new THREE.LineBasicMaterial({ color: T['accent-light'], transparent: true, opacity: 0.7 })
  const railGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(gx, gy, 0.2), new THREE.Vector3(gx, gy, (N - 1) * STEP.z - 0.2)])
  gauge.add(new THREE.Line(railGeo, lineMat))
  disposables.push(lineMat, tickMat, railGeo)
  for (let k = 0; k < N; k++) {
    const z = k * STEP.z
    const tickGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(gx, gy, z), new THREE.Vector3(gx, gy + 0.16, z)])
    gauge.add(new THREE.Line(tickGeo, tickMat))
    const lc = document.createElement('canvas'); lc.width = 128; lc.height = 40
    const lx = lc.getContext('2d'); lx.font = '500 22px ' + MONO; lx.fillStyle = T['text-muted']
    lx.textBaseline = 'middle'; lx.fillText(String(k).padStart(2, '0') + ' fm', 4, 20)
    const ltex = new THREE.CanvasTexture(lc); ltex.colorSpace = THREE.SRGBColorSpace
    const smat = new THREE.SpriteMaterial({ map: ltex, transparent: true, fog: true })
    const spr = new THREE.Sprite(smat)
    spr.scale.set(0.64, 0.2, 1); spr.position.set(gx - 0.1, gy - 0.18, z)
    gauge.add(spr)
    disposables.push(tickGeo, ltex, smat)
  }
  stack.add(gauge)

  // ---------- stars: a quiet field far behind the stack ----------
  // Three layers so each can twinkle on its own phase; drawn without fog.
  const sky = new THREE.Group()
  scene.add(sky)
  const dotCanvas = document.createElement('canvas'); dotCanvas.width = dotCanvas.height = 64
  const dctx = dotCanvas.getContext('2d')
  const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,0.65)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  dctx.fillStyle = grad; dctx.fillRect(0, 0, 64, 64)
  const dotTex = new THREE.CanvasTexture(dotCanvas)
  disposables.push(dotTex)

  const STAR_X = 22, STAR_Y = 13 // half-extent of the field; stars wrap past it
  const starLayers = [
    { count: 260, size: 0.09, color: T['text-high'], opacity: 0.55, speed: 0.9, phase: 0 },
    { count: 140, size: 0.14, color: T['accent-light'], opacity: 0.6, speed: 1.3, phase: 2.1 },
    { count: 40, size: 0.22, color: T['text-high'], opacity: 0.8, speed: 0.6, phase: 4.2 },
  ].map((L) => {
    const pos = new Float32Array(L.count * 3)
    const vel = new Float32Array(L.count)
    for (let j = 0; j < L.count; j++) {
      pos[j * 3] = (Math.random() - 0.5) * STAR_X * 2
      pos[j * 3 + 1] = (Math.random() - 0.5) * STAR_Y * 2
      pos[j * 3 + 2] = -6 - Math.random() * 24
      // nearer stars drift faster, so the field has depth
      const near = 1 - (-6 - pos[j * 3 + 2]) / 24
      vel[j] = (0.25 + near * 0.55) * (0.8 + Math.random() * 0.4)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({
      map: dotTex, color: L.color, size: L.size, sizeAttenuation: true,
      transparent: true, opacity: 0, depthWrite: false, fog: false,
    })
    sky.add(new THREE.Points(geo, mat))
    disposables.push(geo, mat)
    return { mat, geo, pos, vel, ...L }
  })

  // ---------- layout, resize ----------
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // A little larger than 1:1 where there's room, and lifted so the stack sits
    // level with the headline instead of low in the column.
    const s = Math.min(1.3, camera.aspect * 1.15)
    rig.scale.setScalar(s)
    // Big and high, starting level with the "0 fathoms" label and running off the
    // right edge, the way the hero product window used to.
    rig.position.set(0.85 * s, 0.8 * s, 0)
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(stage)
  resize()

  // ---------- pointer parallax ----------
  let mx = 0, my = 0, tx = 0, ty = 0
  function onPointer(e) {
    tx = (e.clientX / window.innerWidth - 0.5) * 2
    ty = (e.clientY / window.innerHeight - 0.5) * 2
  }
  window.addEventListener('pointermove', onPointer)

  // ---------- typing on the front window ----------
  let total = 0
  FILES[0].lines.forEach((l) => { total += l.length + 1 })
  let reveal = reduce ? -1 : 0, lastDraw = -1, holdUntil = 0, typeClock = 0
  function redrawFront(now) {
    const cursorOn = reduce ? false : Math.floor(now / 450) % 2 === 0
    const key = reveal + (cursorOn ? 0.5 : 0)
    if (key === lastDraw) return
    lastDraw = key
    drawPane(frontCtx, FILES[0], reveal, cursorOn)
    frontTex.needsUpdate = true
  }
  let disposed = false
  if (document.fonts && document.fonts.load) {
    document.fonts.load('21px "IBM Plex Mono"').then(() => {
      if (disposed) return
      panes.forEach((g, i) => { if (i > 0) { drawPane(g.userData.cx, FILES[i], -1, false); g.userData.tex.needsUpdate = true } })
      lastDraw = -1
    })
  }

  // ---------- loop ----------
  let inView = true, pageVisible = !document.hidden, raf = 0
  const t0 = performance.now()
  let prev = t0
  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3) }

  function frame() {
    raf = requestAnimationFrame(frame)
    if (!inView || !pageVisible) { prev = performance.now(); return }
    const now = performance.now(), t = (now - t0) / 1000, dt = Math.min((now - prev) / 1000, 0.05)
    prev = now

    // intro: windows settle into place from deeper water, staggered
    for (let i = 0; i < panes.length; i++) {
      const u = panes[i].userData
      const a = reduce ? 1 : ease((t - 0.45 - i * 0.13) / 1.3)
      const breathe = reduce ? 0 : Math.sin(t * 0.7 + i * 0.9) * 0.05
      panes[i].position.set(u.tx, u.ty + breathe, u.tz - (1 - a) * 3.2)
      u.mats.forEach((m) => { m.opacity = m.userData.base * a })
      panes[i].children[1].material.opacity = u.edgeBase * a
    }

    mx += (tx - mx) * Math.min(1, dt * 3); my += (ty - my) * Math.min(1, dt * 3)
    rig.rotation.y = reduce ? 0 : mx * 0.22 + Math.sin(t * 0.25) * 0.04
    rig.rotation.x = reduce ? 0 : my * 0.1

    // stars fade in with the intro, twinkle, and lag the pointer for depth
    const starIn = reduce ? 1 : ease((t - 0.2) / 1.6)
    starLayers.forEach((L) => {
      const tw = reduce ? 1 : 0.75 + 0.25 * Math.sin(t * L.speed + L.phase)
      L.mat.opacity = L.opacity * tw * starIn
      if (reduce) return
      // drift left and slightly up, like particles in a slow current; wrap off-screen
      const p = L.pos
      for (let j = 0; j < L.count; j++) {
        const v = L.vel[j] * dt
        p[j * 3] -= v
        p[j * 3 + 1] += v * 0.3
        if (p[j * 3] < -STAR_X) p[j * 3] += STAR_X * 2
        if (p[j * 3 + 1] > STAR_Y) p[j * 3 + 1] -= STAR_Y * 2
      }
      L.geo.attributes.position.needsUpdate = true
    })
    sky.rotation.y = reduce ? 0 : mx * 0.05
    sky.rotation.x = reduce ? 0 : my * 0.03

    // typing
    if (!reduce && t > 1.7) {
      if (reveal < total) {
        typeClock += dt
        while (typeClock > 0.028) { typeClock -= 0.028; reveal++ }
        holdUntil = now + 3200
      } else if (now > holdUntil) reveal = 0
    }
    redrawFront(now)

    renderer.render(scene, camera)
  }
  frame()

  const io = new IntersectionObserver((e) => { inView = e[0].isIntersecting })
  io.observe(stage)
  function onVisibility() { pageVisible = !document.hidden }
  document.addEventListener('visibilitychange', onVisibility)

  return () => {
    disposed = true
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    window.removeEventListener('pointermove', onPointer)
    document.removeEventListener('visibilitychange', onVisibility)
    disposables.forEach((d) => d.dispose())
    renderer.dispose()
    renderer.domElement.remove()
  }
}
