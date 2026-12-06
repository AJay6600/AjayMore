import { Sfx } from './sfx'

/** Canvas physics toy plus the "Bug Hunt" game. Framework-free so React only mounts and unmounts it. */
export type Mode = 'idle' | 'play' | 'over'
export interface UiState {
  gravity: boolean
  mode: Mode
  sound: boolean
  caption: string
}

interface Ball {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  m: number
  label: string
  c: string
  a: number
  va: number
  trail: Array<{ x: number; y: number }>
}

interface Bug {
  x: number
  y: number
  r: number
  l: string
  ph: number
  sp: number
}

interface Part {
  x: number
  y: number
  vx: number
  vy: number
  l: number
  c: string
  s: number
}

interface Ring {
  x: number
  y: number
  r: number
  maxR: number
  c: string
  l: number
}

interface Popup {
  x: number
  y: number
  vy: number
  text: string
  c: string
  l: number
}

const FONT = (px: number) => `600 ${px}px Outfit, system-ui, sans-serif`
const COLORS = ['#f0a868', '#ff6b6b', '#7c5cff', '#3ecf8e', '#4aa8ff', '#ffd166', '#ff6fa5', '#2ec4b6']
const DARK_TEXT = new Set(['#f0a868', '#3ecf8e', '#ffd166', '#2ec4b6'])
const ERRORS = ['undefined', 'NaN', 'null', '404', '500', 'CORS', 'TypeError', 'segfault']
const IDLE = '~/playground — throw the bubbles around, or press Play to hunt bugs'
const MAX_BALLS = 44
const TAU = Math.PI * 2
const rnd = <T,>(a: T[]) => a[(Math.random() * a.length) | 0]

export class Playground {
  private ctx: CanvasRenderingContext2D
  private sfx = new Sfx()
  private W = 0
  private H = 0
  private balls: Ball[] = []
  private parts: Part[] = []
  private rings: Ring[] = []
  private popups: Popup[] = []
  private bugs: Bug[] = []
  private gravity = true
  private grab: Ball | null = null
  private ptr = { x: 0, y: 0, in: false }
  private mode: Mode = 'idle'
  private score = 0
  private lives = 3
  private level = 1
  private t = 0
  private spawn = 0
  private combo = 0
  private comboT = 0
  private best = 0
  private caption = IDLE
  private fg = '#fff'
  private raf = 0
  private lastNow = 0
  private accum = 0
  private reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  private mq = matchMedia('(prefers-color-scheme: light)')
  private ro: ResizeObserver
  private readFg = () => {
    this.fg = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#fff'
  }

  constructor(private cv: HTMLCanvasElement, private labels: string[], private onUi: (s: UiState) => void) {
    this.ctx = cv.getContext('2d')!
    try {
      this.best = Number(localStorage.getItem('ajBest')) || 0
    } catch {
      /* storage unavailable */
    }
    this.readFg()
    this.mq.addEventListener('change', this.readFg)
    cv.addEventListener('pointerdown', this.down)
    cv.addEventListener('pointermove', this.move)
    cv.addEventListener('pointerup', this.release)
    cv.addEventListener('pointercancel', this.release)
    cv.addEventListener('pointerleave', this.leave)
    this.ro = new ResizeObserver(() => this.size())
    this.ro.observe(cv)
    this.size()
    this.seed()
    this.emit()
    this.lastNow = performance.now()
    this.raf = requestAnimationFrame(this.frame)
    document.fonts?.ready.then(() => this.balls.forEach((b) => this.fit(b)))
  }

  // ---- public controls ----
  toggleGravity() {
    this.gravity = !this.gravity
    if (!this.gravity) {
      this.balls.forEach((b) => {
        b.vy -= 6 + Math.random() * 6
        b.va = (Math.random() - 0.5) * 0.08
      })
    }
    this.emit()
  }

  toggleSound() {
    const next = !this.sfx.enabled
    this.sfx.setEnabled(next)
    this.emit()
  }

  shake() {
    this.balls.forEach((b) => {
      b.vx += (Math.random() - 0.5) * 34
      b.vy -= 8 + Math.random() * 16
    })
    this.sfx.bounce()
  }

  reset() {
    this.seed()
    this.setCaption(IDLE)
  }

  togglePlay() {
    if (this.mode === 'play') return this.end(false)
    this.seed()
    this.gravity = true
    Object.assign(this, {
      mode: 'play' as Mode,
      bugs: [],
      rings: [],
      popups: [],
      score: 0,
      lives: 3,
      level: 1,
      t: 0,
      spawn: 40,
      combo: 0,
      comboT: 0,
    })
    this.setCaption('Bugs are coming down. Throw a bubble at each one before it hits production.')
  }

  destroy() {
    cancelAnimationFrame(this.raf)
    this.ro.disconnect()
    this.mq.removeEventListener('change', this.readFg)
    const c = this.cv
    c.removeEventListener('pointerdown', this.down)
    c.removeEventListener('pointermove', this.move)
    c.removeEventListener('pointerup', this.release)
    c.removeEventListener('pointercancel', this.release)
    c.removeEventListener('pointerleave', this.leave)
  }

  // ---- setup ----
  private emit() {
    this.onUi({
      gravity: this.gravity,
      mode: this.mode,
      sound: this.sfx.enabled,
      caption: this.caption,
    })
  }

  private setCaption(c: string) {
    this.caption = c
    this.emit()
  }

  private size() {
    const r = this.cv.getBoundingClientRect()
    const dpr = Math.min(devicePixelRatio || 1, 2)
    this.W = r.width
    this.H = r.height
    this.cv.width = Math.round(this.W * dpr)
    this.cv.height = Math.round(this.H * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    this.balls.forEach((b) => {
      b.x = Math.min(Math.max(b.x, b.r), this.W - b.r)
      if (b.y > this.H - b.r) b.y = this.H - b.r
    })
  }

  private fit(b: Ball) {
    this.ctx.font = FONT(13)
    b.r = Math.max(25, this.ctx.measureText(b.label).width / 2 + 11)
    b.m = b.r * b.r
  }

  private mkBall(label: string, x: number, y: number): Ball {
    const b: Ball = {
      x,
      y,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 2,
      r: 0,
      m: 0,
      label,
      c: rnd(COLORS),
      a: Math.random() * TAU,
      va: (Math.random() - 0.5) * 0.05,
      trail: [],
    }
    this.fit(b)
    return b
  }

  private seed() {
    this.parts = []
    this.rings = []
    this.popups = []
    this.balls = this.labels.map((l) => {
      const b = this.mkBall(l, this.W * (0.12 + Math.random() * 0.76), -Math.random() * this.H * 1.1 - 30)
      if (this.reduce) Object.assign(b, { y: this.H - b.r - Math.random() * this.H * 0.5, vx: 0, vy: 0, va: 0 })
      return b
    })
  }

  private burst(x: number, y: number, n: number, c?: string) {
    for (let i = 0; i < n; i++) {
      const an = Math.random() * TAU
      const sp = 2 + Math.random() * 6
      this.parts.push({
        x,
        y,
        vx: Math.cos(an) * sp,
        vy: Math.sin(an) * sp - 2,
        l: 1,
        c: c ?? rnd(COLORS),
        s: 2 + Math.random() * 3,
      })
    }
  }

  private ring(x: number, y: number, maxR: number, c: string) {
    this.rings.push({ x, y, r: 8, maxR, c, l: 1 })
  }

  private popup(x: number, y: number, text: string, c: string) {
    this.popups.push({ x, y, vy: -1.4, text, c, l: 1 })
  }

  // ---- input ----
  private pos(e: PointerEvent) {
    const r = this.cv.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  private hit(x: number, y: number) {
    for (let i = this.balls.length - 1; i >= 0; i--) {
      const b = this.balls[i]
      if (Math.hypot(b.x - x, b.y - y) < b.r) return b
    }
    return null
  }

  private down = (e: PointerEvent) => {
    const p = this.pos(e)
    this.ptr = { ...p, in: true }
    const h = this.hit(p.x, p.y)
    if (h) {
      this.grab = h
      this.cv.setPointerCapture(e.pointerId)
      this.cv.style.cursor = 'grabbing'
      return
    }
    const created = this.mkBall(rnd(this.labels), p.x, p.y)
    this.balls.push(created)
    this.burst(p.x, p.y, 18, created.c)
    this.ring(p.x, p.y, created.r * 1.9, created.c)
    this.sfx.spawn()
    if (this.balls.length > MAX_BALLS) {
      this.balls.shift()
      if (this.mode !== 'play') this.setCaption('That’s the whole stack and then some.')
    }
  }

  private move = (e: PointerEvent) => {
    const p = this.pos(e)
    this.ptr = { ...p, in: true }
    if (!this.grab) this.cv.style.cursor = this.hit(p.x, p.y) ? 'grab' : 'crosshair'
  }

  private release = () => {
    this.grab = null
    this.cv.style.cursor = 'crosshair'
  }

  private leave = () => {
    this.ptr.in = false
  }

  // ---- simulation ----
  private step() {
    const g = this.gravity ? 0.5 : 0
    const { W, H, ptr } = this
    for (const b of this.balls) {
      if (b === this.grab) {
        b.vx = Math.max(-40, Math.min(40, (ptr.x - b.x) * 0.35))
        b.vy = Math.max(-40, Math.min(40, (ptr.y - b.y) * 0.35))
      } else {
        b.vy += g
        if (!this.gravity) {
          if (ptr.in) {
            const dx = b.x - ptr.x
            const dy = b.y - ptr.y
            const d = Math.hypot(dx, dy) || 1
            if (d < 120) {
              const f = ((120 - d) / 120) * 0.7
              b.vx += (dx / d) * f
              b.vy += (dy / d) * f
            }
          }
          b.vx *= 0.996
          b.vy *= 0.996
        } else {
          b.vx *= 0.999
        }
      }

      const speed = Math.hypot(b.vx, b.vy)
      if (speed > 7 && !this.reduce) {
        b.trail.push({ x: b.x, y: b.y })
        if (b.trail.length > 6) b.trail.shift()
      } else if (b.trail.length > 0) {
        b.trail.shift()
      }

      b.x += b.vx
      b.y += b.vy
      b.a += b.va + b.vx * 0.004

      if (b.x < b.r) {
        b.x = b.r
        b.vx = -b.vx * 0.72
      }
      if (b.x > W - b.r) {
        b.x = W - b.r
        b.vx = -b.vx * 0.72
      }
      if (b.y > H - b.r) {
        b.y = H - b.r
        if (b.vy > 7) this.burst(b.x, H, 4, b.c)
        b.vy = -b.vy * 0.7
        b.vx *= 0.985
        if (Math.abs(b.vy) < g * 1.6) b.vy = 0
      }
      if (!this.gravity && b.y < b.r) {
        b.y = b.r
        b.vy = -b.vy * 0.72
      }
    }

    for (let i = 0; i < this.balls.length; i++) {
      for (let j = i + 1; j < this.balls.length; j++) {
        const p = this.balls[i]
        const q = this.balls[j]
        const ex = q.x - p.x
        const ey = q.y - p.y
        const d = Math.hypot(ex, ey)
        const mn = p.r + q.r
        if (d >= mn || d === 0) continue
        const nx = ex / d
        const ny = ey / d
        const ov = mn - d
        const tm = p.m + q.m
        p.x -= nx * ov * (q.m / tm)
        p.y -= ny * ov * (q.m / tm)
        q.x += nx * ov * (p.m / tm)
        q.y += ny * ov * (p.m / tm)
        const vn = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
        if (vn >= 0) continue
        const j2 = (-1.78 * vn) / (1 / p.m + 1 / q.m)
        p.vx -= (j2 * nx) / p.m
        p.vy -= (j2 * ny) / p.m
        q.vx += (j2 * nx) / q.m
        q.vy += (j2 * ny) / q.m
        if (-vn > 7) this.burst((p.x + q.x) / 2, (p.y + q.y) / 2, 5, p.c)
      }
    }

    for (let i = this.parts.length - 1; i >= 0; i--) {
      const s = this.parts[i]
      s.x += s.vx
      s.y += s.vy
      s.vy += 0.25
      s.l -= 0.025
      if (s.l <= 0) this.parts.splice(i, 1)
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const rg = this.rings[i]
      rg.r += (rg.maxR - rg.r) * 0.16
      rg.l -= 0.045
      if (rg.l <= 0) this.rings.splice(i, 1)
    }
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const pp = this.popups[i]
      pp.y += pp.vy
      pp.l -= 0.025
      if (pp.l <= 0) this.popups.splice(i, 1)
    }
  }

  // ---- game ----
  private end(over: boolean) {
    if (over && this.score > this.best) {
      this.best = this.score
      try {
        localStorage.setItem('ajBest', String(this.best))
      } catch {
        /* ignore */
      }
    }
    this.mode = over ? 'over' : 'idle'
    this.bugs = []
    if (over) this.sfx.over()
    this.setCaption(over ? `Production went down at Level ${this.level} — press Play again to redeploy.` : IDLE)
  }

  private mkBug(): Bug {
    const l = rnd(ERRORS)
    this.ctx.font = FONT(11)
    const r = Math.max(20, this.ctx.measureText(l).width / 2 + 9)
    return {
      x: r + Math.random() * (this.W - 2 * r),
      y: -r,
      r,
      l,
      ph: Math.random() * TAU,
      sp: 0.75 + this.level * 0.2 + Math.random() * 0.28,
    }
  }

  private tick() {
    if (this.mode !== 'play') return
    this.t++
    if (this.comboT > 0) this.comboT--
    else this.combo = 0

    if (--this.spawn <= 0) {
      this.bugs.push(this.mkBug())
      this.spawn = Math.max(28, 84 - this.level * 9)
    }

    for (let i = this.bugs.length - 1; i >= 0; i--) {
      const u = this.bugs[i]
      u.y += u.sp
      u.x = Math.min(Math.max(u.x + Math.sin(this.t / 18 + u.ph) * 0.9, u.r), this.W - u.r)

      const striker = this.balls.find(
        (c) => Math.hypot(c.x - u.x, c.y - u.y) < c.r + u.r && Math.hypot(c.vx, c.vy) > 4.2,
      )
      if (striker) {
        this.combo = this.comboT > 0 ? this.combo + 1 : 1
        this.comboT = 75
        const pts = 10 * this.combo
        this.score += pts
        this.burst(u.x, u.y, 18, striker.c)
        this.ring(u.x, u.y, u.r * 2.4, striker.c)
        this.popup(u.x, u.y - 8, this.combo > 1 ? `+${pts} ×${this.combo}` : `+${pts}`, '#ffd166')
        this.sfx.squash(this.combo)
        this.bugs.splice(i, 1)

        const lv = 1 + Math.floor(this.score / 120)
        if (lv > this.level) {
          this.level = lv
          this.sfx.levelUp()
          this.setCaption(`Level ${lv}. They’re getting faster.`)
        }
      } else if (u.y > this.H - u.r) {
        this.burst(u.x, this.H, 18, '#ff2d2d')
        this.ring(u.x, this.H - 6, 48, '#ff4d4d')
        this.sfx.damage()
        this.bugs.splice(i, 1)
        if (--this.lives <= 0) return this.end(true)
      }
    }
  }

  // ---- drawing ----
  private draw() {
    const { ctx, W, H } = this
    ctx.clearRect(0, 0, W, H)

    // Subtle ambient grid lines inside playground
    ctx.save()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.028)'
    ctx.lineWidth = 1
    for (let x = 36; x < W; x += 36) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, H)
      ctx.stroke()
    }
    for (let y = 36; y < H; y += 36) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(W, y)
      ctx.stroke()
    }
    ctx.restore()

    // Motion trails on fast-thrown bubbles
    for (const b of this.balls) {
      for (let i = 0; i < b.trail.length; i++) {
        const pt = b.trail[i]
        const ratio = (i + 1) / (b.trail.length + 1)
        ctx.globalAlpha = ratio * 0.22
        ctx.fillStyle = b.c
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, b.r * (0.45 + ratio * 0.35), 0, TAU)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1

    // Grabbed bubble aim tether
    if (this.grab && this.ptr.in) {
      ctx.save()
      ctx.strokeStyle = 'rgba(240, 168, 104, 0.45)'
      ctx.setLineDash([4, 4])
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(this.grab.x, this.grab.y)
      ctx.lineTo(this.ptr.x, this.ptr.y)
      ctx.stroke()
      ctx.restore()
    }

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    for (const b of this.balls) {
      const gr = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.1, b.x, b.y, b.r)
      gr.addColorStop(0, 'rgba(255,255,255,.58)')
      gr.addColorStop(0.35, b.c)
      gr.addColorStop(1, b.c)
      ctx.fillStyle = gr
      ctx.beginPath()
      ctx.arc(b.x, b.y, b.r, 0, TAU)
      ctx.fill()

      // Specular rim dot
      ctx.fillStyle = 'rgba(255,255,255,.78)'
      ctx.beginPath()
      ctx.arc(b.x + Math.cos(b.a) * (b.r - 5), b.y + Math.sin(b.a) * (b.r - 5), 2.2, 0, TAU)
      ctx.fill()

      ctx.font = FONT(13)
      ctx.fillStyle = DARK_TEXT.has(b.c) ? '#111' : '#fff'
      ctx.fillText(b.label, b.x, b.y + 1)
    }

    // Expanding rings
    for (const rg of this.rings) {
      ctx.save()
      ctx.globalAlpha = Math.max(0, rg.l * 0.65)
      ctx.strokeStyle = rg.c
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(rg.x, rg.y, rg.r, 0, TAU)
      ctx.stroke()
      ctx.restore()
    }

    // Particles
    for (const s of this.parts) {
      ctx.globalAlpha = Math.max(0, s.l)
      ctx.fillStyle = s.c
      ctx.fillRect(s.x, s.y, s.s, s.s)
    }
    ctx.globalAlpha = 1

    this.drawBugs()

    // Floating score popups
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (const pp of this.popups) {
      ctx.globalAlpha = Math.max(0, pp.l)
      ctx.font = FONT(13)
      ctx.fillStyle = pp.c
      ctx.fillText(pp.text, pp.x, pp.y)
    }
    ctx.globalAlpha = 1

    if (this.mode !== 'idle') this.drawHud()
  }

  private drawBugs() {
    const { ctx } = this
    ctx.lineCap = 'round'
    ctx.lineWidth = 2
    this.bugs.forEach((u, i) => {
      const w = Math.sin(this.t / 4 + i) * 3
      ctx.strokeStyle = '#8a1f1f'
      for (const sd of [-1, 1]) {
        for (let j = 0; j < 3; j++) {
          ctx.beginPath()
          ctx.moveTo(u.x + sd * u.r * 0.7, u.y + (j - 1) * u.r * 0.5)
          ctx.lineTo(u.x + sd * (u.r + 8), u.y + (j - 1) * u.r * 0.8 + w * sd)
          ctx.stroke()
        }
      }
      ctx.beginPath()
      ctx.moveTo(u.x - 5, u.y - u.r + 2)
      ctx.lineTo(u.x - 10, u.y - u.r - 9)
      ctx.moveTo(u.x + 5, u.y - u.r + 2)
      ctx.lineTo(u.x + 10, u.y - u.r - 9)
      ctx.stroke()
      ctx.fillStyle = '#ff4d4d'
      ctx.beginPath()
      ctx.arc(u.x, u.y, u.r, 0, TAU)
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = '#fff'
      ctx.font = FONT(11)
      ctx.fillText(u.l, u.x, u.y + 1)
    })
  }

  private drawHud() {
    const { ctx, W, H } = this
    ctx.font = FONT(14)
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.fillStyle = this.fg
    ctx.fillText(`Score ${this.score}   Level ${this.level}`, 12, 22)
    if (this.best > 0) {
      ctx.globalAlpha = 0.55
      ctx.fillText(`Best ${this.best}`, 12, 40)
      ctx.globalAlpha = 1
    }
    if (this.combo > 1) {
      ctx.fillStyle = '#ffd166'
      ctx.fillText(`x${this.combo} combo`, 12, this.best > 0 ? 58 : 40)
    }
    ctx.textAlign = 'right'
    ctx.fillStyle = '#ff5d5d'
    ctx.fillText('♥ '.repeat(Math.max(this.lives, 0)).trim(), W - 12, 22)

    if (this.mode !== 'over') return
    ctx.fillStyle = 'rgba(0,0,0,.64)'
    ctx.fillRect(0, 0, W, H)
    ctx.textAlign = 'center'
    ctx.fillStyle = '#fff'
    ctx.font = FONT(24)
    ctx.fillText('Production is down', W / 2, H / 2 - 16)
    ctx.font = '400 16px Outfit, system-ui, sans-serif'
    ctx.fillText(`Score ${this.score}   Best ${this.best}`, W / 2, H / 2 + 12)
    ctx.globalAlpha = 0.72
    ctx.font = '400 14px Outfit, system-ui, sans-serif'
    ctx.fillText('Press Play again to redeploy', W / 2, H / 2 + 38)
    ctx.globalAlpha = 1
  }

  private frame = (now: number) => {
    const dt = Math.min(48, Math.max(0, now - this.lastNow))
    this.lastNow = now
    // Normalize physics to ~60Hz ticks regardless of 60/120/144Hz monitor refresh rate
    const stepMs = 1000 / 60
    this.accum += dt
    while (this.accum >= stepMs) {
      this.step()
      this.step()
      this.tick()
      this.accum -= stepMs
    }
    this.draw()
    this.raf = requestAnimationFrame(this.frame)
  }
}
