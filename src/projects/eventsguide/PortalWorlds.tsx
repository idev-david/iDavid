import { useEffect, useRef } from 'react'

export function VividMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    const w = 320
    const h = 220
    canvas.width = w
    canvas.height = h

    const blobs = [
      { cx: 0.25, cy: 0.35, rx: 0.14, ry: 0.16, spx: 0.45, spy: 0.38, r: 0.52, color: '#ff7b00' },
      { cx: 0.62, cy: 0.34, rx: 0.16, ry: 0.14, spx: -0.36, spy: 0.44, r: 0.50, color: '#e100ff' },
      { cx: 0.72, cy: 0.72, rx: 0.15, ry: 0.13, spx: 0.32, spy: -0.41, r: 0.52, color: '#ffd500' },
      { cx: 0.26, cy: 0.76, rx: 0.14, ry: 0.15, spx: -0.42, spy: -0.33, r: 0.50, color: '#d000ff' },
      { cx: 0.48, cy: 0.55, rx: 0.18, ry: 0.15, spx: 0.28, spy: 0.51, r: 0.42, color: '#ff2e93' },
      { cx: 0.58, cy: 0.22, rx: 0.12, ry: 0.12, spx: -0.48, spy: 0.29, r: 0.38, color: '#ff9500' },
    ]

    const draw = (now: number) => {
      const t = now * 0.001
      ctx.fillStyle = '#ff6a00'
      ctx.fillRect(0, 0, w, h)

      for (const b of blobs) {
        const x = (b.cx + Math.sin(t * b.spx) * b.rx) * w
        const y = (b.cy + Math.cos(t * b.spy) * b.ry) * h
        const rad = b.r * Math.max(w, h)
        const g = ctx.createRadialGradient(x, y, rad * 0.08, x, y, rad)
        g.addColorStop(0, b.color)
        g.addColorStop(0.55, b.color + 'cc')
        g.addColorStop(1, b.color + '00')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, rad, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="lumo-world-vivid">
      <canvas ref={canvasRef} className="lumo-vivid-canvas" />
    </div>
  )
}

const LOVELY_HEARTS = [
  { cls: 'lh-1', size: 158, rot: -20 },
  { cls: 'lh-2', size: 170, rot: 14 },
  { cls: 'lh-3', size: 148, rot: -16 },
  { cls: 'lh-4', size: 178, rot: -12 },
  { cls: 'lh-5', size: 186, rot: 22 },
  { cls: 'lh-6', size: 164, rot: 26 },
  { cls: 'lh-7', size: 156, rot: -8 },
]

export function LovelyHeartsLayer() {
  return (
    <div className="lumo-world-lovely">
      {LOVELY_HEARTS.map((h, i) => (
        <div
          key={h.cls}
          className={`lumo-glossy-heart ${h.cls}`}
          style={{ width: h.size, height: h.size, ['--heart-rot' as string]: `${h.rot}deg` }}
        >
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <defs>
              <radialGradient id={`lumo-h-base-${i}`} cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#ff5e78" />
                <stop offset="35%" stopColor="#ef172c" />
                <stop offset="78%" stopColor="#c40819" />
                <stop offset="100%" stopColor="#8f0310" />
              </radialGradient>
              <linearGradient id={`lumo-h-spec-${i}`} x1="0%" y1="0%" x2="80%" y2="85%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`lumo-h-rim-${i}`} x1="20%" y1="20%" x2="90%" y2="90%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="68%" stopColor="#ffb3be" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            {/* Main plump 3D heart */}
            <path
              d="M50 87 C47 84.5 11 61.5 11 35.5 C11 21 22 11 35.5 11 C43 11 47.8 14.8 50 18.8 C52.2 14.8 57 11 64.5 11 C78 11 89 21 89 35.5 C89 61.5 53 84.5 50 87 Z"
              fill={`url(#lumo-h-base-${i})`}
            />
            {/* Top-left glossy crescent */}
            <path
              d="M20 35 C20 24.5 27 17.5 35.5 17.5 C40.2 17.5 43.2 19.8 44.5 21.8 C36.5 21.5 27.5 27.5 25.2 38.5 C23.2 39.2 20 38 20 35 Z"
              fill={`url(#lumo-h-spec-${i})`}
            />
            {/* Secondary right-lobe specular */}
            <path
              d="M57 20.5 C61 17 67.5 16.5 73.5 20.5 C78.5 24 81.5 29.5 81 35 C78 27.5 70.5 22.5 57 20.5 Z"
              fill="#ffffff"
              opacity="0.45"
            />
            {/* Bottom-right rim highlight */}
            <path
              d="M50 85.2 C55 81 86.2 59.5 86.2 36 C86.2 32 85.3 28.5 84 25.5 C85.8 29.5 86.8 34 86.5 38.5 C85 61 55 81.5 50 85.2 Z"
              fill={`url(#lumo-h-rim-${i})`}
            />
          </svg>
        </div>
      ))}
    </div>
  )
}

interface Streak {
  angle: number
  lenFactor: number
  width: number
  startFactor: number
  speed: number
  phase: number
  hueShift: number
  alpha: number
}

export function StellarRaysCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    const streaks: Streak[] = Array.from({ length: 150 }, (_, i) => {
      // Deterministic pseudo-random distribution so it looks organic every load
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const s2 = Math.sin(i * 78.233) * 19341.123
      const r2 = s2 - Math.floor(s2)
      const s3 = Math.sin(i * 45.164) * 28491.771
      const r3 = s3 - Math.floor(s3)
      return {
        angle: (i / 150) * Math.PI * 2 + (r1 - 0.5) * 0.06,
        lenFactor: 0.42 + r2 * 0.62,
        width: 1.4 + r3 * 4.4,
        startFactor: 0.08 + r1 * 0.24,
        speed: 0.35 + r2 * 0.65,
        phase: r3 * Math.PI * 2,
        hueShift: r1,
        alpha: 0.38 + r2 * 0.55,
      }
    })

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = (now: number) => {
      const t = now * 0.001
      const w = canvas.width
      const h = canvas.height
      const cx = w * 0.5
      const cy = h * 0.49
      const maxR = Math.hypot(w, h) * 0.54

      ctx.fillStyle = '#111215'
      ctx.fillRect(0, 0, w, h)

      ctx.save()
      ctx.globalCompositeOperation = 'screen'

      for (const st of streaks) {
        const pulse = 0.78 + 0.22 * Math.sin(t * st.speed + st.phase)
        const r0 = maxR * st.startFactor
        const r1 = maxR * st.lenFactor * (0.94 + 0.08 * Math.sin(t * 0.7 + st.phase))
        const a = st.angle + Math.sin(t * 0.12 + st.phase) * 0.008

        const cos = Math.cos(a)
        const sin = Math.sin(a)
        const x0 = cx + cos * r0
        const y0 = cy + sin * r0
        const x1 = cx + cos * r1
        const y1 = cy + sin * r1

        // Chromatic dispersion: cyan/blue edge + white core + amber/orange edge
        const perpX = -sin * st.width * 0.65
        const perpY = cos * st.width * 0.65

        const gradCyan = ctx.createLinearGradient(x0, y0, x1, y1)
        gradCyan.addColorStop(0, 'rgba(56, 189, 248, 0)')
        gradCyan.addColorStop(0.32, `rgba(56, 189, 248, ${st.alpha * 0.72 * pulse})`)
        gradCyan.addColorStop(0.65, `rgba(99, 102, 241, ${st.alpha * 0.55 * pulse})`)
        gradCyan.addColorStop(1, 'rgba(56, 189, 248, 0)')

        ctx.strokeStyle = gradCyan
        ctx.lineWidth = st.width * 1.15
        ctx.beginPath()
        ctx.moveTo(x0 - perpX, y0 - perpY)
        ctx.lineTo(x1 - perpX * 1.6, y1 - perpY * 1.6)
        ctx.stroke()

        const gradWarm = ctx.createLinearGradient(x0, y0, x1, y1)
        gradWarm.addColorStop(0, 'rgba(251, 146, 60, 0)')
        gradWarm.addColorStop(0.35, `rgba(250, 204, 21, ${st.alpha * 0.7 * pulse})`)
        gradWarm.addColorStop(0.7, `rgba(249, 115, 22, ${st.alpha * 0.55 * pulse})`)
        gradWarm.addColorStop(1, 'rgba(249, 115, 22, 0)')

        ctx.strokeStyle = gradWarm
        ctx.lineWidth = st.width * 1.1
        ctx.beginPath()
        ctx.moveTo(x0 + perpX, y0 + perpY)
        ctx.lineTo(x1 + perpX * 1.6, y1 + perpY * 1.6)
        ctx.stroke()

        // Bright white center filament
        const gradCore = ctx.createLinearGradient(x0, y0, x1, y1)
        gradCore.addColorStop(0, 'rgba(255, 255, 255, 0)')
        gradCore.addColorStop(0.38, `rgba(255, 255, 255, ${st.alpha * 0.85 * pulse})`)
        gradCore.addColorStop(0.75, `rgba(255, 255, 255, ${st.alpha * 0.35 * pulse})`)
        gradCore.addColorStop(1, 'rgba(255, 255, 255, 0)')

        ctx.strokeStyle = gradCore
        ctx.lineWidth = st.width * 0.55
        ctx.beginPath()
        ctx.moveTo(x0, y0)
        ctx.lineTo(x1, y1)
        ctx.stroke()
      }

      ctx.restore()

      // Soft dark center vignette so typography stays super legible
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.36)
      core.addColorStop(0, 'rgba(17, 18, 21, 0.92)')
      core.addColorStop(0.58, 'rgba(17, 18, 21, 0.55)')
      core.addColorStop(1, 'rgba(17, 18, 21, 0)')
      ctx.fillStyle = core
      ctx.fillRect(0, 0, w, h)

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="lumo-world-stellar">
      <canvas ref={canvasRef} className="lumo-stellar-canvas" />
      <div className="lumo-stellar-grain" />
    </div>
  )
}
