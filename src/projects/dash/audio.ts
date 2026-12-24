class DashAudioEngine {
  private ctx: AudioContext | null = null
  private engineOsc: OscillatorNode | null = null
  private subOsc: OscillatorNode | null = null
  private engineFilter: BiquadFilterNode | null = null
  private engineGain: GainNode | null = null
  private muted = false

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      this.ctx = new Ctor()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public setMuted(muted: boolean) {
    this.muted = muted
    if (this.engineGain && this.ctx) {
      this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05)
    }
  }

  public startEngine() {
    if (this.engineOsc) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 260
    filter.Q.value = 2.2

    const gain = ctx.createGain()
    gain.gain.value = 0

    const osc1 = ctx.createOscillator()
    osc1.type = 'sawtooth'
    osc1.frequency.value = 55

    const osc2 = ctx.createOscillator()
    osc2.type = 'triangle'
    osc2.frequency.value = 110

    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc1.start()
    osc2.start()

    this.engineOsc = osc1
    this.subOsc = osc2
    this.engineFilter = filter
    this.engineGain = gain
  }

  public updateEngine(speedRatio: number, active: boolean) {
    if (!this.ctx || !this.engineOsc || !this.subOsc || !this.engineFilter || !this.engineGain) return
    const now = this.ctx.currentTime
    if (this.muted || !active) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08)
      return
    }
    const clamped = Math.max(0, Math.min(1.2, speedRatio))
    const baseFreq = 48 + clamped * 115
    this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.06)
    this.subOsc.frequency.setTargetAtTime(baseFreq * 1.98, now, 0.06)
    this.engineFilter.frequency.setTargetAtTime(220 + clamped * 520, now, 0.06)
    this.engineGain.gain.setTargetAtTime(0.032 + clamped * 0.045, now, 0.08)
  }

  public playBeep(high = false) {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(high ? 880 : 520, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.09, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (high ? 0.34 : 0.18))
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.36)
  }

  public playHit() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime

    // Horn + low bump
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(340, now)
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.16)
    gain.gain.setValueAtTime(0.11, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.19)
  }

  public playFinish() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now + i * 0.07)
      gain.gain.setValueAtTime(0.0001, now + i * 0.07)
      gain.gain.linearRampToValueAtTime(0.09, now + i * 0.07 + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.32)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.07)
      osc.stop(now + i * 0.07 + 0.34)
    })
  }

  public playPickup() {
    if (this.muted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    ;[587.33, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.05)
      gain.gain.setValueAtTime(0.0001, now + i * 0.05)
      gain.gain.linearRampToValueAtTime(0.09, now + i * 0.05 + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.16)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.05)
      osc.stop(now + i * 0.05 + 0.18)
    })
  }

  public dispose() {
    if (this.engineOsc) {
      try {
        this.engineOsc.stop()
        this.subOsc?.stop()
      } catch {
        // ignore already stopped
      }
      this.engineOsc = null
      this.subOsc = null
    }
    if (this.ctx) {
      void this.ctx.close()
      this.ctx = null
    }
  }
}

export const dashAudio = new DashAudioEngine()
