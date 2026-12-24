class DiceAudioEngine {
  private ctx: AudioContext | null = null
  private noiseBuffer: AudioBuffer | null = null
  private lastImpactMs = 0

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      this.ctx = new Ctor()
      const sampleRate = this.ctx.sampleRate
      const length = Math.floor(sampleRate * 0.08)
      const buffer = this.ctx.createBuffer(1, length, sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.015))
      }
      this.noiseBuffer = buffer
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public playImpact(velocity: number, surface: 'felt' | 'wall' | 'die', muted: boolean) {
    if (muted) return
    const nowMs = performance.now()
    if (nowMs - this.lastImpactMs < 22) return
    this.lastImpactMs = nowMs

    const ctx = this.ensureContext()
    if (!ctx || !this.noiseBuffer) return

    const gainVal = Math.min(0.45, Math.max(0.03, velocity * 0.035))
    const now = ctx.currentTime

    // Filtered noise transient (tactile clack)
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = surface === 'die' ? 1850 : surface === 'wall' ? 920 : 540
    filter.Q.value = surface === 'die' ? 2.4 : 1.4

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(gainVal, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065)

    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(now)

    // Subtle low-end body thud for felt/wall
    if (surface !== 'die') {
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(surface === 'wall' ? 165 : 115, now)
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.055)
      oscGain.gain.setValueAtTime(gainVal * 0.55, now)
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
      osc.connect(oscGain)
      oscGain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.065)
    }
  }

  public playSettle(isCrit: boolean, muted: boolean) {
    if (muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const freqs = isCrit ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37]

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(f, now + idx * 0.045)
      gain.gain.setValueAtTime(0.0001, now + idx * 0.045)
      gain.gain.linearRampToValueAtTime(isCrit ? 0.08 : 0.04, now + idx * 0.045 + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.24)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.045)
      osc.stop(now + idx * 0.045 + 0.25)
    })
  }
}

export const diceAudio = new DiceAudioEngine()
