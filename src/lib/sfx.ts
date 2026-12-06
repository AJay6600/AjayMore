/** Web Audio synthesizer for Playground tech-bubble & Bug Hunt SFX. Silent until enabled. */
export class Sfx {
  private ctx: AudioContext | null = null
  enabled = false

  setEnabled(on: boolean) {
    this.enabled = on
    if (on) this.unlock()
  }

  private unlock(): AudioContext | null {
    if (!this.enabled) return null
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return null
      if (!this.ctx) this.ctx = new Ctx()
      if (this.ctx.state === 'suspended') void this.ctx.resume()
      return this.ctx
    } catch {
      return null
    }
  }

  private tone(freq: number, endFreq: number, dur: number, type: OscillatorType = 'sine', gain = 0.04, delay = 0) {
    const ctx = this.unlock()
    if (!ctx) return
    try {
      const t = ctx.currentTime + delay
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(Math.max(40, freq), t)
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + dur)
      g.gain.setValueAtTime(gain, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + dur)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + dur + 0.01)
    } catch {
      /* ignore audio errors */
    }
  }

  spawn() {
    this.tone(360, 620, 0.08, 'sine', 0.04)
  }

  bounce() {
    this.tone(240, 170, 0.04, 'sine', 0.025)
  }

  squash(combo = 1) {
    const base = 460 + Math.min(combo, 8) * 55
    this.tone(base, base * 1.35, 0.09, 'triangle', 0.045)
  }

  levelUp() {
    this.tone(523, 659, 0.08, 'triangle', 0.045, 0)
    this.tone(659, 784, 0.08, 'triangle', 0.045, 0.07)
    this.tone(784, 1046, 0.14, 'sine', 0.05, 0.14)
  }

  damage() {
    this.tone(210, 95, 0.16, 'sawtooth', 0.04)
  }

  over() {
    this.tone(340, 220, 0.14, 'sine', 0.045, 0)
    this.tone(220, 130, 0.24, 'sine', 0.045, 0.12)
  }
}
