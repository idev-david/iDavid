import { WAVEFORM_BARS } from './AboutMeStory'

const SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif'

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

let cachedAssets: Promise<[HTMLImageElement | null, HTMLImageElement | null]> | null = null

export function loadDuoIllustrations() {
  if (!cachedAssets) {
    cachedAssets = Promise.all([
      loadImage('/illustrations/david-desk.png'),
      loadImage('/illustrations/david-lounge.png'),
    ])
  }
  return cachedAssets
}

type SpreadPalette = {
  bg: string
  ink: string
  heading: string
  body: string
  meta: string
  availability: string
  line: string
  chipBorder: string
  chipText: string
  crease: string
  badgeBg: string
  badgeText: string
  dotColor: string
  dotHalo: string
}

const LIGHT_PALETTE: SpreadPalette = {
  bg: '#f5f5f7',
  ink: '#1d1d1f',
  heading: '#1d1d1f',
  body: '#6e6e73',
  meta: '#86868b',
  availability: '#424245',
  line: '#d2d2d7',
  chipBorder: '#d2d2d7',
  chipText: '#424245',
  crease: 'rgba(0,0,0,0.045)',
  badgeBg: '#1d1d1f',
  badgeText: '#ffffff',
  dotColor: '#3d8f62',
  dotHalo: 'rgba(75, 159, 112, 0.2)',
}

const DARK_PALETTE: SpreadPalette = {
  bg: '#141413',
  ink: '#f4f4f2',
  heading: '#ededeb',
  body: '#a3a39e',
  meta: '#8e8e88',
  availability: '#d4d4cf',
  line: '#2c2c2a',
  chipBorder: '#3a3a37',
  chipText: '#d9d9d4',
  crease: 'rgba(255,255,255,0.06)',
  badgeBg: '#f4f4f2',
  badgeText: '#111110',
  dotColor: '#58b781',
  dotHalo: 'rgba(88, 183, 129, 0.24)',
}

const darkInkCache = new WeakMap<HTMLImageElement, HTMLCanvasElement>()

function getDarkInkCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const cached = darkInkCache.get(img)
  if (cached) return cached

  const off = document.createElement('canvas')
  off.width = img.width
  off.height = img.height
  const octx = off.getContext('2d')
  if (!octx) return off

  octx.drawImage(img, 0, 0)
  const w = off.width
  const h = off.height
  const imageData = octx.getImageData(0, 0, w, h)
  const data = imageData.data

  // Convert luminance to ink strength (0 = paper, 1 = ink), removing JPEG off-white noise.
  const ink = new Float32Array(w * h)
  for (let i = 0; i < w * h; i++) {
    const p = i * 4
    const luma = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]
    ink[i] = Math.max(0, Math.min(1, (245 - luma) / 225)) * (data[p + 3] / 255)
  }

  // Summed-area table for fast local ink density so solid dark fills (like hair
  // or coffee) stay rich charcoal with crisp chalk outlines instead of inverting flat white.
  const stride = w + 1
  const sat = new Float32Array(stride * (h + 1))
  for (let y = 0; y < h; y++) {
    let rowSum = 0
    const ry = (y + 1) * stride
    const py = y * stride
    const iy = y * w
    for (let x = 0; x < w; x++) {
      rowSum += ink[iy + x]
      sat[ry + x + 1] = sat[py + x + 1] + rowSum
    }
  }

  const rad = 5
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - rad)
    const y1 = Math.min(h, y + rad + 1)
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - rad)
      const x1 = Math.min(w, x + rad + 1)
      const area = (x1 - x0) * (y1 - y0)
      const mean = (sat[y1 * stride + x1] - sat[y0 * stride + x1] - sat[y1 * stride + x0] + sat[y0 * stride + x0]) / area
      const fillFade = 1 - Math.max(0, Math.min(1, (mean - 0.62) / 0.25))
      const alpha = ink[y * w + x] * (0.14 + 0.86 * fillFade)
      const p = (y * w + x) * 4
      data[p] = 242
      data[p + 1] = 242
      data[p + 2] = 238
      data[p + 3] = Math.round(alpha * 255)
    }
  }
  octx.putImageData(imageData, 0, 0)
  darkInkCache.set(img, off)
  return off
}

function drawContained(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  alignY: 'center' | 'bottom' | 'top' = 'center',
  dark = false,
) {
  const scale = Math.min(boxW / img.width, boxH / img.height)
  const w = img.width * scale
  const h = img.height * scale
  const x = boxX + (boxW - w) / 2
  const y = alignY === 'bottom' ? boxY + (boxH - h) : alignY === 'top' ? boxY : boxY + (boxH - h) / 2

  ctx.save()
  if (dark) {
    ctx.drawImage(getDarkInkCanvas(img), x, y, w, h)
  } else {
    ctx.globalCompositeOperation = 'multiply'
    ctx.drawImage(img, x, y, w, h)
  }
  ctx.restore()
}

function drawWrappedLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  x: number,
  y: number,
  lineHeight: number,
) {
  lines.forEach((line, i) => ctx.fillText(line, x, y + i * lineHeight))
}

function formatTime(now: number, timeZone?: string) {
  return new Intl.DateTimeFormat('en-US', {
    ...(timeZone ? { timeZone } : {}),
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now)
}

function drawStatusDot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, palette: SpreadPalette) {
  ctx.save()
  ctx.fillStyle = palette.dotHalo
  ctx.beginPath()
  ctx.arc(x, y, r * 2.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = palette.dotColor
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

export function renderOpenSpread(
  _now: number,
  _deskImg: HTMLImageElement | null,
  loungeImg: HTMLImageElement | null,
  dark = false,
) {
  const W = 2048
  const H = 1440
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const bg = dark ? '#141413' : '#ffffff'
  const ink = dark ? '#f5f5f7' : '#1d1d1f'
  const muted = dark ? '#a1a1a6' : '#8e8e93'
  const dimBar = dark ? 'rgba(245,245,247,0.20)' : 'rgba(29,29,31,0.18)'
  const seam = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)'
  const pillBg = dark ? '#232325' : '#f5f5f7'
  const pillBorder = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'

  // Match .story-screen background exactly so unfolding & open overlay are seamless
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Center vertical hinge seam
  const crease = ctx.createLinearGradient(W / 2 - 2, 0, W / 2 + 2, 0)
  crease.addColorStop(0, 'rgba(0,0,0,0)')
  crease.addColorStop(0.5, seam)
  crease.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = crease
  ctx.fillRect(W / 2 - 2, 160, 4, H - 320)

  // ---------------- LEFT PANE: AUDIO CONTROLLER ----------------
  const leftX = 128

  // Meta row
  ctx.fillStyle = ink
  ctx.beginPath()
  ctx.roundRect(leftX, 424, 34, 34, 8)
  ctx.fill()
  ctx.fillStyle = bg
  ctx.font = `700 16px ${SANS}`
  ctx.textAlign = 'center'
  ctx.fillText('iD', leftX + 17, 447)
  ctx.textAlign = 'left'

  ctx.fillStyle = muted
  ctx.font = `450 25px ${SANS}`
  ctx.fillText('About ↗  ·  22 Dec 2026  ·  4 min listen', leftX + 48, 450)

  // Title
  ctx.fillStyle = ink
  ctx.font = `660 88px ${SANS}`
  drawWrappedLines(ctx, ['A little more', 'about me'], leftX, 558, 94)

  // Handwritten note + curved arrow (2-line layout matching live HTML)
  ctx.strokeStyle = muted
  ctx.lineWidth = 2.8
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(leftX + 54, 718)
  ctx.quadraticCurveTo(leftX + 18, 716, leftX + 10, 754)
  ctx.moveTo(leftX + 10, 754)
  ctx.lineTo(leftX + 4, 738)
  ctx.moveTo(leftX + 10, 754)
  ctx.lineTo(leftX + 24, 746)
  ctx.stroke()

  ctx.fillStyle = muted
  ctx.font = `italic 400 26px Georgia, serif`
  ctx.fillText('you’re now listening to ', leftX + 68, 734)
  const notePrefixW = ctx.measureText('you’re now listening to ').width
  ctx.fillStyle = ink
  ctx.font = `700 26px Georgia, serif`
  ctx.fillText('A Little About Me', leftX + 68 + notePrefixW, 734)

  ctx.fillStyle = muted
  ctx.font = `italic 400 25px Georgia, serif`
  const subNote = 'let me know what you think'
  ctx.fillText(subNote, leftX + 68, 770)
  const subNoteW = ctx.measureText(subNote).width
  ctx.strokeStyle = muted
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(leftX + 68, 776)
  ctx.lineTo(leftX + 68 + subNoteW, 776)
  ctx.stroke()

  // Play button
  const playCx = leftX + 48
  const playCy = 860
  const playR = 46
  ctx.fillStyle = ink
  ctx.beginPath()
  ctx.arc(playCx, playCy, playR, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = bg
  ctx.beginPath()
  ctx.moveTo(playCx - 10, playCy - 16)
  ctx.lineTo(playCx + 18, playCy)
  ctx.lineTo(playCx - 10, playCy + 16)
  ctx.closePath()
  ctx.fill()

  // Exact real WAVEFORM_BARS from AboutMeStory.tsx
  const wfStart = leftX + 124
  const wfEnd = 900
  const barCount = WAVEFORM_BARS.length
  const gap = (wfEnd - wfStart) / barCount
  ctx.fillStyle = dimBar
  for (let i = 0; i < barCount; i++) {
    const bh = Math.max(12, Math.min(82, WAVEFORM_BARS[i] * 82))
    const bx = wfStart + i * gap
    ctx.beginPath()
    ctx.roundRect(bx, playCy - bh / 2, Math.max(3, gap * 0.52), bh, 3)
    ctx.fill()
  }

  // Time + speed pill with real lounge avatar
  ctx.fillStyle = ink
  ctx.font = `600 25px ${SANS}`
  ctx.fillText('0:00', leftX + 124, 962)
  ctx.fillStyle = muted
  ctx.font = `450 25px ${SANS}`
  ctx.fillText(' / 4:36', leftX + 182, 962)

  ctx.fillStyle = pillBg
  ctx.strokeStyle = pillBorder
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.roundRect(790, 924, 110, 56, 28)
  ctx.fill()
  ctx.stroke()

  ctx.save()
  ctx.beginPath()
  ctx.arc(818, 952, 22, 0, Math.PI * 2)
  ctx.clip()
  ctx.fillStyle = dark ? '#3a3a3c' : '#e5e5ea'
  ctx.fillRect(796, 930, 44, 44)
  if (loungeImg) {
    if (dark) {
      ctx.drawImage(getDarkInkCanvas(loungeImg), 796, 930, 44, 44)
    } else {
      ctx.drawImage(loungeImg, 796, 930, 44, 44)
    }
  }
  ctx.restore()

  ctx.fillStyle = ink
  ctx.font = `560 25px ${SANS}`
  ctx.fillText('1×', 852, 961)

  // ---------------- RIGHT PANE: LYRICS CAPTIONS ----------------
  const rightX = 1134
  ctx.textAlign = 'left'

  // Focal active line (100% opaque, aligned to right pane optical center)
  ctx.fillStyle = ink
  ctx.font = `560 44px ${SANS}`
  ctx.fillText('Good day, and thanks for tuning in.', rightX, 466)

  // Nearby dimmed lines
  ctx.fillStyle = dark ? 'rgba(245,245,247,0.34)' : 'rgba(29,29,31,0.34)'
  ctx.font = `520 42px ${SANS}`
  ctx.fillText("I'm David.", rightX, 578)

  // Further cascading dimmed lines
  ctx.fillStyle = dark ? 'rgba(245,245,247,0.18)' : 'rgba(29,29,31,0.18)'
  drawWrappedLines(
    ctx,
    [
      "In today's episode, I'll be sharing a little",
      'about myself, my journey into software',
      'engineering, the experiences that have',
      'shaped how I build, and why I have',
      'developed such a strong appreciation',
      'for the details.',
    ],
    rightX,
    690,
    58,
  )

  return canvas.toDataURL('image/png')
}

function formatClockParts(now: number, timeZone?: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    ...(timeZone ? { timeZone } : {}),
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(now)
  const hour = parts.find(p => p.type === 'hour')?.value ?? '12'
  const minute = parts.find(p => p.type === 'minute')?.value ?? '00'
  const period = (parts.find(p => p.type === 'dayPeriod')?.value ?? '').toUpperCase()
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    ...(timeZone ? { timeZone } : {}),
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now)
  const tzName = new Intl.DateTimeFormat('en-US', {
    ...(timeZone ? { timeZone } : {}),
    timeZoneName: 'short',
  }).formatToParts(now).find(p => p.type === 'timeZoneName')?.value ?? ''
  const hour24 = Number(
    new Intl.DateTimeFormat('en-GB', {
      ...(timeZone ? { timeZone } : {}),
      hour: '2-digit',
      hour12: false,
    }).format(now),
  ) % 24
  const minuteNum = Number(minute)
  const second = Number(parts.find(p => p.type === 'second')?.value ?? '0')
  return { hour, minute, period, dateLabel, tzName, hour24, minuteNum, second }
}

function getZoneOffsetMinutes(now: number, timeZone?: string) {
  const base = timeZone
    ? new Date(new Date(now).toLocaleString('en-US', { timeZone }))
    : new Date(now)
  const utc = new Date(new Date(now).toLocaleString('en-US', { timeZone: 'UTC' }))
  return Math.round((base.getTime() - utc.getTime()) / 60000)
}

function getTimeDifferenceLabel(now: number) {
  const diffMin = getZoneOffsetMinutes(now, 'Africa/Lagos') - getZoneOffsetMinutes(now)
  if (diffMin === 0) return 'Same time'
  const absH = Math.abs(diffMin) / 60
  const formatted = Number.isInteger(absH) ? `${absH}h` : `${absH.toFixed(1)}h`
  return diffMin > 0 ? `+${formatted} ahead` : `−${formatted} behind`
}

function drawCoverWallpaper(ctx: CanvasRenderingContext2D, W: number, H: number, dark: boolean) {
  // Sky gradient inspired by the iPhone Duo desert horizon wallpaper
  const sky = ctx.createLinearGradient(0, 0, 0, H)
  if (dark) {
    sky.addColorStop(0, '#0f1c2e')
    sky.addColorStop(0.28, '#192a40')
    sky.addColorStop(0.50, '#2a3746')
    sky.addColorStop(0.72, '#242322')
    sky.addColorStop(1, '#121110')
  } else {
    sky.addColorStop(0, '#729bc4')
    sky.addColorStop(0.26, '#9cb9d6')
    sky.addColorStop(0.46, '#c7d3db')
    sky.addColorStop(0.62, '#d9cfc0')
    sky.addColorStop(1, '#9b8368')
  }
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, W, H)

  // Soft horizon atmospheric glow
  const glow = ctx.createRadialGradient(W * 0.36, H * 0.56, 30, W * 0.36, H * 0.56, W * 0.92)
  if (dark) {
    glow.addColorStop(0, 'rgba(130, 165, 210, 0.16)')
    glow.addColorStop(1, 'rgba(130, 165, 210, 0)')
  } else {
    glow.addColorStop(0, 'rgba(255, 246, 228, 0.52)')
    glow.addColorStop(1, 'rgba(255, 246, 228, 0)')
  }
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)

  // Back dune ridge
  const backDune = ctx.createLinearGradient(0, H * 0.56, W, H * 0.88)
  if (dark) {
    backDune.addColorStop(0, '#2f2d2c')
    backDune.addColorStop(0.55, '#252220')
    backDune.addColorStop(1, '#1a1816')
  } else {
    backDune.addColorStop(0, '#cbb79c')
    backDune.addColorStop(0.5, '#b69e80')
    backDune.addColorStop(1, '#947c60')
  }
  ctx.fillStyle = backDune
  ctx.beginPath()
  ctx.moveTo(0, H * 0.67)
  ctx.bezierCurveTo(W * 0.24, H * 0.59, W * 0.48, H * 0.62, W * 0.72, H * 0.69)
  ctx.bezierCurveTo(W * 0.84, H * 0.72, W * 0.93, H * 0.70, W, H * 0.67)
  ctx.lineTo(W, H)
  ctx.lineTo(0, H)
  ctx.closePath()
  ctx.fill()

  // Middle warm sweeping ridge
  const midDune = ctx.createLinearGradient(W * 0.12, H * 0.62, W * 0.88, H)
  if (dark) {
    midDune.addColorStop(0, '#3a342e')
    midDune.addColorStop(0.42, '#28231e')
    midDune.addColorStop(1, '#161412')
  } else {
    midDune.addColorStop(0, '#d8c2a5')
    midDune.addColorStop(0.44, '#bc9f7e')
    midDune.addColorStop(1, '#8c7152')
  }
  ctx.fillStyle = midDune
  ctx.beginPath()
  ctx.moveTo(0, H * 0.74)
  ctx.bezierCurveTo(W * 0.22, H * 0.68, W * 0.46, H * 0.79, W * 0.76, H * 0.73)
  ctx.bezierCurveTo(W * 0.88, H * 0.71, W * 0.95, H * 0.74, W, H * 0.76)
  ctx.lineTo(W, H)
  ctx.lineTo(0, H)
  ctx.closePath()
  ctx.fill()

  // Sunlit crest rim along middle dune
  ctx.strokeStyle = dark ? 'rgba(180, 196, 220, 0.14)' : 'rgba(255, 248, 232, 0.42)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(0, H * 0.74)
  ctx.bezierCurveTo(W * 0.22, H * 0.68, W * 0.46, H * 0.79, W * 0.76, H * 0.73)
  ctx.bezierCurveTo(W * 0.88, H * 0.71, W * 0.95, H * 0.74, W, H * 0.76)
  ctx.stroke()

  // Foreground shadow dune
  const foreDune = ctx.createLinearGradient(0, H * 0.80, 0, H)
  if (dark) {
    foreDune.addColorStop(0, '#1e1b19')
    foreDune.addColorStop(1, '#0d0c0b')
  } else {
    foreDune.addColorStop(0, '#9d8263')
    foreDune.addColorStop(1, '#6f5941')
  }
  ctx.fillStyle = foreDune
  ctx.beginPath()
  ctx.moveTo(0, H * 0.86)
  ctx.bezierCurveTo(W * 0.28, H * 0.80, W * 0.56, H * 0.91, W, H * 0.84)
  ctx.lineTo(W, H)
  ctx.lineTo(0, H)
  ctx.closePath()
  ctx.fill()

  // Gentle vignette at top/bottom for crisp widget and dock legibility
  const vig = ctx.createLinearGradient(0, 0, 0, H)
  vig.addColorStop(0, dark ? 'rgba(0,0,0,0.28)' : 'rgba(30,52,78,0.12)')
  vig.addColorStop(0.5, 'rgba(0,0,0,0)')
  vig.addColorStop(1, dark ? 'rgba(0,0,0,0.34)' : 'rgba(42,30,18,0.18)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, W, H)
}

function drawSquircle(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

function drawYoursWidget(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  now: number,
  dark: boolean,
) {
  const r = size * 0.165
  const yours = formatClockParts(now)
  const isNight = yours.hour24 < 6 || yours.hour24 >= 18

  ctx.save()
  ctx.shadowColor = 'rgba(0, 0, 0, 0.24)'
  ctx.shadowBlur = 28
  ctx.shadowOffsetY = 12
  drawSquircle(ctx, x, y, size, size, r)
  const bg = ctx.createLinearGradient(x, y, x + size * 0.25, y + size)
  if (dark) {
    bg.addColorStop(0, '#1f3b68')
    bg.addColorStop(0.55, '#132544')
    bg.addColorStop(1, '#0b1528')
  } else {
    bg.addColorStop(0, '#2d7cd1')
    bg.addColorStop(0.58, '#1e5ba6')
    bg.addColorStop(1, '#143f7a')
  }
  ctx.fillStyle = bg
  ctx.fill()
  ctx.restore()

  // Clip inner subtle glow + border
  ctx.save()
  drawSquircle(ctx, x, y, size, size, r)
  ctx.clip()
  const sheen = ctx.createRadialGradient(x + size * 0.82, y + size * 0.14, 6, x + size * 0.82, y + size * 0.14, size * 0.72)
  sheen.addColorStop(0, 'rgba(180, 222, 255, 0.26)')
  sheen.addColorStop(1, 'rgba(180, 222, 255, 0)')
  ctx.fillStyle = sheen
  ctx.fillRect(x, y, size, size)
  ctx.restore()

  drawSquircle(ctx, x + 0.75, y + 0.75, size - 1.5, size - 1.5, r)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.20)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  const pad = 28
  // Top label + day/night glyph
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)'
  ctx.font = `600 18px ${SANS}`
  ctx.fillText('YOURS', x + pad, y + pad + 18)

  // Tiny crisp sun or moon icon in top-right
  const gx = x + size - pad - 20
  const gy = y + pad + 18
  ctx.save()
  if (isNight) {
    ctx.fillStyle = '#fde68a'
    ctx.beginPath()
    ctx.arc(gx, gy, 15, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = dark ? '#1b355e' : '#2972c4'
    ctx.beginPath()
    ctx.arc(gx + 7, gy - 5, 13, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.fillStyle = '#ffd54a'
    ctx.beginPath()
    ctx.arc(gx, gy, 11, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#ffd54a'
    ctx.lineWidth = 2.6
    ctx.lineCap = 'round'
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      ctx.beginPath()
      ctx.moveTo(gx + Math.cos(a) * 15, gy + Math.sin(a) * 15)
      ctx.lineTo(gx + Math.cos(a) * 19.5, gy + Math.sin(a) * 19.5)
      ctx.stroke()
    }
  }
  ctx.restore()

  // Large time readout
  ctx.fillStyle = '#ffffff'
  ctx.font = `300 78px ${SANS}`
  const timeStr = `${yours.hour}:${yours.minute}`
  ctx.fillText(timeStr, x + pad - 3, y + pad + 114)
  const timeW = ctx.measureText(timeStr).width
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)'
  ctx.font = `600 22px ${SANS}`
  ctx.fillText(yours.period, x + pad + timeW + 6, y + pad + 112)

  // Location / local date footer
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)'
  ctx.font = `600 22px ${SANS}`
  ctx.fillText('Local Time', x + pad, y + size - pad - 32)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.74)'
  ctx.font = `500 18px ${SANS}`
  const metaLine = yours.tzName ? `${yours.dateLabel} · ${yours.tzName}` : yours.dateLabel
  ctx.fillText(metaLine, x + pad, y + size - pad - 4)
}

function drawMineWidget(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  now: number,
  dark: boolean,
) {
  const r = size * 0.165
  const mine = formatClockParts(now, 'Africa/Lagos')
  const diffLabel = getTimeDifferenceLabel(now)

  ctx.save()
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)'
  ctx.shadowBlur = 28
  ctx.shadowOffsetY = 12
  drawSquircle(ctx, x, y, size, size, r)
  const bg = ctx.createLinearGradient(x, y, x + size, y + size)
  if (dark) {
    bg.addColorStop(0, '#26282e')
    bg.addColorStop(1, '#15161a')
  } else {
    bg.addColorStop(0, '#fafbfd')
    bg.addColorStop(1, '#e8ecf1')
  }
  ctx.fillStyle = bg
  ctx.fill()
  ctx.restore()

  // Subtle geometric arc texture inside card
  ctx.save()
  drawSquircle(ctx, x, y, size, size, r)
  ctx.clip()
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(17,24,39,0.045)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(x + size * 0.88, y + size * 0.18, size * 0.56, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x + size * 0.88, y + size * 0.18, size * 0.84, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()

  drawSquircle(ctx, x + 0.75, y + 0.75, size - 1.5, size - 1.5, r)
  ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.85)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  const pad = 28
  const ink = dark ? '#f5f5f7' : '#1d1d1f'
  const muted = dark ? '#9a9aa2' : '#6e6e73'

  // Top label + live green dot
  ctx.fillStyle = muted
  ctx.font = `600 18px ${SANS}`
  ctx.fillText('MINE · WAT', x + pad, y + pad + 18)

  // macOS portfolio analog clock treatment: white dial, full markers,
  // black hour/minute hands, and orange second hand + center pivot.
  const cx = x + size - pad - 24
  const cy = y + pad + 24
  const cr = 24
  ctx.save()
  ctx.fillStyle = dark ? '#111216' : '#ffffff'
  ctx.beginPath()
  ctx.arc(cx, cy, cr, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.22)' : 'rgba(29,29,31,0.14)'
  ctx.lineWidth = 1.6
  ctx.stroke()

  // Hour markers
  ctx.strokeStyle = dark ? '#f5f5f7' : '#171719'
  ctx.lineWidth = 1.8
  ctx.lineCap = 'butt'
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 - Math.PI / 2
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * (cr * 0.82), cy + Math.sin(a) * (cr * 0.82))
    ctx.lineTo(cx + Math.cos(a) * (cr * 0.93), cy + Math.sin(a) * (cr * 0.93))
    ctx.stroke()
  }
  // Minute markers, matching the macOS portfolio clock widget.
  ctx.strokeStyle = dark ? 'rgba(245,245,247,0.62)' : 'rgba(23,23,25,0.62)'
  ctx.lineWidth = 0.8
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue
    const a = (i * Math.PI) / 30 - Math.PI / 2
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * (cr * 0.87), cy + Math.sin(a) * (cr * 0.87))
    ctx.lineTo(cx + Math.cos(a) * (cr * 0.93), cy + Math.sin(a) * (cr * 0.93))
    ctx.stroke()
  }

  // Hour hand
  const hAngle = (((mine.hour24 % 12) + mine.minuteNum / 60) * Math.PI) / 6 - Math.PI / 2
  ctx.strokeStyle = ink
  ctx.lineWidth = 2.7
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.cos(hAngle) * (cr * 0.48), cy + Math.sin(hAngle) * (cr * 0.48))
  ctx.stroke()

  // Minute hand
  const mAngle = ((mine.minuteNum + mine.second / 60) * Math.PI) / 30 - Math.PI / 2
  ctx.lineWidth = 1.9
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.cos(mAngle) * (cr * 0.65), cy + Math.sin(mAngle) * (cr * 0.65))
  ctx.stroke()

  // Orange second hand and center pivot
  const sAngle = (mine.second * Math.PI) / 30 - Math.PI / 2
  ctx.strokeStyle = '#f97316'
  ctx.lineWidth = 1.1
  ctx.beginPath()
  ctx.moveTo(cx - Math.cos(sAngle) * (cr * 0.18), cy - Math.sin(sAngle) * (cr * 0.18))
  ctx.lineTo(cx + Math.cos(sAngle) * (cr * 0.74), cy + Math.sin(sAngle) * (cr * 0.74))
  ctx.stroke()
  ctx.fillStyle = '#ff9f0a'
  ctx.beginPath()
  ctx.arc(cx, cy, 2.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Large time readout
  ctx.fillStyle = ink
  ctx.font = `300 78px ${SANS}`
  const timeStr = `${mine.hour}:${mine.minute}`
  ctx.fillText(timeStr, x + pad - 3, y + pad + 114)
  const timeW = ctx.measureText(timeStr).width
  ctx.fillStyle = muted
  ctx.font = `600 22px ${SANS}`
  ctx.fillText(mine.period, x + pad + timeW + 6, y + pad + 112)

  // Footer details
  ctx.fillStyle = ink
  ctx.font = `600 22px ${SANS}`
  ctx.fillText('David · UTC+1', x + pad, y + size - pad - 32)
  ctx.fillStyle = muted
  ctx.font = `500 18px ${SANS}`
  ctx.fillText(`${mine.dateLabel} · ${diffLabel}`, x + pad, y + size - pad - 4)
}

export type CoverIconId = 'mail' | 'notes' | 'linkedin' | 'spotify' | 'x' | 'github' | 'whatsapp' | 'sydhustle' | 'homerun' | 'visitor-time' | 'david-time' | 'status-time' | 'wifi' | 'search' | 'pages-home' | 'pages-work'
type AppIconId = 'mail' | 'notes' | 'photos' | 'linkedin' | 'spotify' | 'x' | 'github' | 'whatsapp' | 'sydhustle' | 'growli' | 'homerun'

export function getCoverIconAt(px: number, py: number): CoverIconId | null {
  const W = 1024
  const railW = 166
  const railX = W - 44 - railW
  const mainX = 60
  const mainW = railX - 30 - mainX
  const widgetGap = 28
  const widgetSize = (mainW - widgetGap) / 2
  const widgetY = 126
  if (px >= mainX && px <= mainX + widgetSize && py >= widgetY && py <= widgetY + widgetSize) return 'visitor-time'
  if (px >= mainX + widgetSize + widgetGap && px <= mainX + widgetSize * 2 + widgetGap && py >= widgetY && py <= widgetY + widgetSize) return 'david-time'
  const railCenterX = railX + railW / 2
  if (Math.hypot(px - railCenterX, py - 224) <= 42) return 'status-time'
  if (Math.hypot(px - railCenterX, py - 286) <= 40) return 'wifi'
  if (Math.hypot(px - railCenterX, py - 1316) <= 48) return 'search'
  const dotsCx = mainX + mainW / 2
  if (Math.hypot(px - (dotsCx - 14), py - 1316) <= 18) return 'pages-home'
  if (Math.hypot(px - (dotsCx + 14), py - 1316) <= 18) return 'pages-work'

  const iconSize = 178
  const colGap = (mainW - iconSize * 3) / 2
  const grid: CoverIconId[] = ['whatsapp', 'linkedin', 'github', 'x', 'notes', 'mail']
  const rowYs = [606, 906]
  for (let i = 0; i < grid.length; i++) {
    const left = mainX + (i % 3) * (iconSize + colGap)
    const top = rowYs[Math.floor(i / 3)]
    if (px >= left - 16 && px <= left + iconSize + 16 && py >= top - 12 && py <= top + iconSize + 52) return grid[i]
  }

  const dock: CoverIconId[] = ['sydhustle', 'homerun', 'spotify']
  const dockIconSize = 122
  const dockGap = 40
  const dockPadY = 26
  const dockY = 602
  for (let i = 0; i < dock.length; i++) {
    const left = railCenterX - dockIconSize / 2
    const top = dockY + dockPadY + i * (dockIconSize + dockGap)
    if (px >= left - 12 && px <= left + dockIconSize + 12 && py >= top - 12 && py <= top + dockIconSize + 40) return dock[i]
  }
  return null
}

function drawAppIcon(
  ctx: CanvasRenderingContext2D,
  id: AppIconId,
  x: number,
  y: number,
  size: number,
  label?: string,
) {
  const r = size * 0.23
  const cx = x + size / 2
  const cy = y + size / 2

  ctx.save()
  ctx.shadowColor = 'rgba(0, 0, 0, 0.24)'
  ctx.shadowBlur = size * 0.14
  ctx.shadowOffsetY = size * 0.05
  drawSquircle(ctx, x, y, size, size, r)
  ctx.fillStyle = '#000'
  ctx.fill()
  ctx.restore()

  ctx.save()
  drawSquircle(ctx, x, y, size, size, r)
  ctx.clip()

  switch (id) {
    case 'mail': {
      const g = ctx.createLinearGradient(x, y, x + size * 0.2, y + size)
      g.addColorStop(0, '#2678f4')
      g.addColorStop(0.52, '#168ff4')
      g.addColorStop(1, '#12c3ef')
      ctx.fillStyle = g
      ctx.fillRect(x, y, size, size)

      const ew = size * 0.7
      const eh = size * 0.45
      const ex = x + size * 0.15
      const ey = y + size * 0.28
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.roundRect(ex, ey, ew, eh, size * 0.065)
      ctx.fill()

      ctx.strokeStyle = '#1689f5'
      ctx.lineWidth = Math.max(2.5, size * 0.022)
      ctx.lineJoin = 'round'
      ctx.beginPath()
      ctx.moveTo(ex + ew * 0.035, ey + eh * 0.055)
      ctx.lineTo(cx, ey + eh * 0.62)
      ctx.lineTo(ex + ew * 0.965, ey + eh * 0.055)
      ctx.stroke()

      ctx.strokeStyle = '#1689f5'
      ctx.lineWidth = Math.max(2, size * 0.019)
      ctx.beginPath()
      ctx.moveTo(ex + ew * 0.035, ey + eh * 0.93)
      ctx.lineTo(ex + ew * 0.32, ey + eh * 0.52)
      ctx.moveTo(ex + ew * 0.965, ey + eh * 0.93)
      ctx.lineTo(ex + ew * 0.68, ey + eh * 0.52)
      ctx.stroke()
      break
    }

    case 'notes': {
      ctx.fillStyle = '#fbfbfc'
      ctx.fillRect(x, y, size, size)

      const headH = size * 0.28
      const g = ctx.createLinearGradient(x, y, x, y + headH)
      g.addColorStop(0, '#ffd84d')
      g.addColorStop(1, '#f4b908')
      ctx.fillStyle = g
      ctx.fillRect(x, y, size, headH)

      // Subtle ruled lines + dashed perforation
      ctx.strokeStyle = '#d1d5db'
      ctx.lineWidth = Math.max(2, size * 0.016)
      ctx.setLineDash([size * 0.045, size * 0.032])
      ctx.beginPath()
      ctx.moveTo(x + size * 0.08, y + headH + size * 0.06)
      ctx.lineTo(x + size * 0.92, y + headH + size * 0.06)
      ctx.stroke()
      ctx.setLineDash([])

      ctx.strokeStyle = '#e2e5ea'
      ctx.lineWidth = Math.max(2, size * 0.014)
      for (let i = 1; i <= 3; i++) {
        const ly = y + headH + size * (0.08 + i * 0.165)
        ctx.beginPath()
        ctx.moveTo(x + size * 0.08, ly)
        ctx.lineTo(x + size * 0.92, ly)
        ctx.stroke()
      }
      break
    }

    case 'photos': {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(x, y, size, size)
      const petals = [
        '#ff9f0a',
        '#ffd60a',
        '#8cd138',
        '#30c47a',
        '#32ade6',
        '#5856d6',
        '#af52de',
        '#ff375f',
      ]
      ctx.save()
      ctx.translate(cx, cy)
      ctx.globalCompositeOperation = 'multiply'
      for (let i = 0; i < 8; i++) {
        ctx.save()
        ctx.rotate((i * Math.PI) / 4)
        ctx.fillStyle = petals[i]
        ctx.globalAlpha = 0.86
        const pw = size * 0.21
        const ph = size * 0.34
        ctx.beginPath()
        ctx.roundRect(-pw / 2, -size * 0.39, pw, ph, pw / 2)
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()
      break
    }

    case 'linkedin': {
      ctx.fillStyle = '#117bb8'
      ctx.fillRect(x, y, size, size)
      ctx.fillStyle = '#fff'
      ctx.fillRect(x + size * (110.63 / 404.81), y + size * (157.29 / 404.81), size * (41.89 / 404.81), size * (135.33 / 404.81))
      const linkedInMark = new Path2D('M131.37,139.57c13.68,0,24.77-11.19,24.77-24.98s-11.09-24.97-24.77-24.97-24.77,11.18-24.77,24.97,11.09,24.98,24.77,24.98Z M219.48,221.58c0-19.02,8.76-30.36,25.52-30.36,15.4,0,22.81,10.88,22.81,30.36v71.04h41.69v-85.69c0-36.25-20.55-53.78-49.24-53.78s-40.78,22.36-40.78,22.36v-18.23h-40.18v135.33h40.18v-71.04Z')
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size / 404.81, size / 404.81)
      ctx.fill(linkedInMark)
      ctx.restore()
      break
    }

    case 'spotify': {
      ctx.fillStyle = '#1ed760'
      ctx.fillRect(x, y, size, size)
      const spotifyMark = new Path2D('M175.75,73c-56.75,0-102.75,46-102.75,102.75s46.01,102.75,102.75,102.75,102.75-46,102.75-102.75-46-102.75-102.75-102.75ZM223.02,221.47c-2.06,3.08-5.65,4.11-8.74,2.05-24.15-14.9-54.46-17.98-90.42-9.76-3.6,1.03-6.68-1.54-7.71-4.62-1.03-3.6,1.54-6.68,4.62-7.71,39.05-8.73,72.95-5.14,99.67,11.3,3.6,1.54,4.11,5.65,2.57,8.73ZM235.35,193.22c-2.57,3.6-7.19,5.14-10.79,2.57-27.74-16.96-69.87-22.09-102.24-11.82-4.11,1.03-8.73-1.03-9.76-5.14-1.03-4.11,1.03-8.73,5.14-9.76,37.5-11.3,83.74-5.65,115.6,13.87,3.08,1.54,4.62,6.68,2.05,10.27ZM236.37,164.45c-32.88-19.52-87.85-21.58-119.19-11.82-5.14,1.54-10.28-1.54-11.82-6.16-1.54-5.14,1.54-10.28,6.17-11.82,36.48-10.79,96.59-8.73,134.61,13.87,4.62,2.57,6.16,8.73,3.6,13.36-2.57,3.6-8.73,5.14-13.36,2.57Z')
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size / 351.5, size / 351.5)
      ctx.fillStyle = '#fff'
      ctx.fill(spotifyMark)
      ctx.restore()
      break
    }

    case 'x': {
      ctx.fillStyle = '#121214'
      ctx.fillRect(x, y, size, size)
      const xMark = new Path2D('M1105.09,832.46l466.98-499.47h-177.34l-366.53,392.05-280.68-392.05h-485.02l491,685.85-491,525.17h177.34l390.57-417.76,299.07,417.76h485.02l-509.41-711.55ZM512.41,461.43h169.1l683.08,954.14h-169.1L512.41,461.43Z')
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size / 1877, size / 1877)
      ctx.fillStyle = '#fff'
      ctx.fill(xMark)
      ctx.restore()
      break
    }

    case 'github': {
      const g = ctx.createLinearGradient(x, y, x, y + size)
      g.addColorStop(0, '#2d333b')
      g.addColorStop(1, '#101419')
      ctx.fillStyle = g
      ctx.fillRect(x, y, size, size)

      // Scaled Octocat silhouette path (24×24 viewBox)
      const scale = (size * 0.62) / 24
      ctx.save()
      ctx.translate(cx - 12 * scale, cy - 12 * scale)
      ctx.scale(scale, scale)
      ctx.fillStyle = '#ffffff'
      const octocat = new Path2D(
        'M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.52.1.72-.23.72-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.16-4.78-5.18 0-1.14.41-2.08 1.08-2.81-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.89 1.07a10.04 10.04 0 0 1 5.26 0c2-1.35 2.88-1.07 2.88-1.07.57 1.44.21 2.5.1 2.77.67.73 1.08 1.67 1.08 2.81 0 4.03-2.46 4.91-4.8 5.17.38.33.71.97.71 1.95v2.89c0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z',
      )
      ctx.fill(octocat)
      ctx.restore()
      break
    }

    case 'whatsapp': {
      // Canvas rendition of the supplied WhatsApp artwork (427 × 427 viewBox).
      const tile = new Path2D('M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z')
      const mark = new Path2D('M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z')
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size / 427, size / 427)
      ctx.fillStyle = ctx.createLinearGradient(0, 0, 0, 427)
      const g = ctx.fillStyle as CanvasGradient
      g.addColorStop(0, '#06853a')
      g.addColorStop(1, '#4ac14b')
      ctx.fill(tile)
      ctx.fillStyle = '#ffffff'
      ctx.fill(mark)
      ctx.restore()
      break
    }

    case 'sydhustle': {
      const g = ctx.createLinearGradient(x, y, x + size, y + size)
      g.addColorStop(0, '#f0824f')
      g.addColorStop(0.55, '#c9522e')
      g.addColorStop(1, '#7c2b18')
      ctx.fillStyle = g
      ctx.fillRect(x, y, size, size)

      // Soft warm glow
      const glow = ctx.createRadialGradient(cx, y + size * 0.22, 4, cx, y + size * 0.22, size * 0.68)
      glow.addColorStop(0, 'rgba(255, 224, 180, 0.35)')
      glow.addColorStop(1, 'rgba(255, 224, 180, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(x, y, size, size)

      // Crisp spark + sH mark
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
      ctx.beginPath()
      const sx = x + size * 0.74
      const sy = y + size * 0.27
      const sr = size * 0.085
      ctx.moveTo(sx, sy - sr)
      ctx.quadraticCurveTo(sx, sy, sx + sr, sy)
      ctx.quadraticCurveTo(sx, sy, sx, sy + sr)
      ctx.quadraticCurveTo(sx, sy, sx - sr, sy)
      ctx.quadraticCurveTo(sx, sy, sx, sy - sr)
      ctx.fill()

      ctx.fillStyle = '#ffffff'
      ctx.font = `700 ${Math.round(size * 0.42)}px ${SANS}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('sH', cx - size * 0.03, cy + size * 0.07)
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      break
    }

    case 'growli': {
      const g = ctx.createLinearGradient(x, y, x + size * 0.5, y + size)
      g.addColorStop(0, '#62cf72')
      g.addColorStop(0.55, '#2b7c4a')
      g.addColorStop(1, '#123d24')
      ctx.fillStyle = g
      ctx.fillRect(x, y, size, size)

      // Minimal rising sprout / growth leaf mark
      ctx.save()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = Math.max(4, size * 0.055)
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(cx, cy + size * 0.28)
      ctx.lineTo(cx, cy - size * 0.02)
      ctx.stroke()

      ctx.fillStyle = '#e7ffea'
      // Right leaf
      ctx.beginPath()
      ctx.moveTo(cx, cy + size * 0.02)
      ctx.bezierCurveTo(cx + size * 0.05, cy - size * 0.22, cx + size * 0.28, cy - size * 0.26, cx + size * 0.28, cy - size * 0.10)
      ctx.bezierCurveTo(cx + size * 0.28, cy + size * 0.06, cx + size * 0.12, cy + size * 0.08, cx, cy + size * 0.02)
      ctx.fill()

      // Left leaf
      ctx.beginPath()
      ctx.moveTo(cx, cy + size * 0.10)
      ctx.bezierCurveTo(cx - size * 0.04, cy - size * 0.12, cx - size * 0.24, cy - size * 0.14, cx - size * 0.24, cy - size * 0.01)
      ctx.bezierCurveTo(cx - size * 0.24, cy + size * 0.12, cx - size * 0.10, cy + size * 0.14, cx, cy + size * 0.10)
      ctx.fill()
      ctx.restore()
      break
    }

    case 'homerun': {
      const g = ctx.createLinearGradient(x, y, x + size, y + size)
      g.addColorStop(0, '#ff805d')
      g.addColorStop(1, '#c8323e')
      ctx.fillStyle = g
      ctx.fillRect(x, y, size, size)
      ctx.save()
      ctx.translate(cx, cy + size * 0.02)
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.moveTo(-size * 0.34, -size * 0.04)
      ctx.lineTo(0, -size * 0.34)
      ctx.lineTo(size * 0.34, -size * 0.04)
      ctx.lineTo(size * 0.26, size * 0.04)
      ctx.lineTo(size * 0.26, size * 0.28)
      ctx.lineTo(-size * 0.26, size * 0.28)
      ctx.lineTo(-size * 0.26, size * 0.04)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#d9494a'
      ctx.beginPath()
      ctx.arc(0, size * 0.08, size * 0.055, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
      break
    }
  }
  ctx.restore()

  // Subtle iOS glass rim highlight
  drawSquircle(ctx, x + 0.75, y + 0.75, size - 1.5, size - 1.5, r)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  if (label) {
    ctx.save()
    ctx.font = `500 22px ${SANS}`
    ctx.textAlign = 'center'
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetY = 2
    ctx.fillStyle = '#ffffff'
    ctx.fillText(label, cx, y + size + 32)
    ctx.restore()
  }
}

export function renderCoverSpread(
  now: number,
  dark = false,
) {
  const W = 1024
  const H = 1488
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  drawCoverWallpaper(ctx, W, H, dark)

  // Right rail (iPhone Duo vertical status bar + frosted dock + search)
  const railW = 166
  const railX = W - 44 - railW
  const railCenterX = railX + railW / 2

  // Status clock + ring + Wi-Fi in the right rail
  const statusClock = formatClockParts(now, 'Africa/Lagos')
  ctx.save()
  ctx.fillStyle = '#ffffff'
  ctx.font = `600 22px ${SANS}`
  ctx.textAlign = 'center'
  ctx.shadowColor = 'rgba(0,0,0,0.32)'
  ctx.shadowBlur = 8
  ctx.fillText(`${statusClock.hour}:${statusClock.minute}`, railCenterX, 224)
  ctx.restore()

  // Circular status indicator ring (battery + signal feel from reference)
  const ry = 286
  ctx.save()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(railCenterX, ry, 28, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.setLineDash([7, 7])
  ctx.beginPath()
  ctx.arc(railCenterX, ry, 28, -Math.PI * 0.72, Math.PI * 0.65)
  ctx.stroke()
  ctx.setLineDash([])
  // Tiny Wi-Fi arcs inside ring
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 2.6
  for (const ar of [14, 9]) {
    ctx.beginPath()
    ctx.arc(railCenterX, ry + 7, ar, Math.PI * 1.24, Math.PI * 1.76)
    ctx.stroke()
  }
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(railCenterX, ry + 9, 2.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Main left area (2 clock widgets + 3×2 app icon grid = 6 icons)
  const mainX = 60
  const mainW = railX - 30 - mainX
  const widgetGap = 28
  const widgetSize = (mainW - widgetGap) / 2
  const widgetY = 126

  drawYoursWidget(ctx, mainX, widgetY, widgetSize, now, dark)
  drawMineWidget(ctx, mainX + widgetSize + widgetGap, widgetY, widgetSize, now, dark)

  // Subtle iOS widget labels underneath
  ctx.save()
  ctx.font = `500 21px ${SANS}`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'
  ctx.shadowBlur = 10
  ctx.fillText('Yours', mainX + widgetSize / 2, widgetY + widgetSize + 32)
  ctx.fillText('Mine', mainX + widgetSize + widgetGap + widgetSize / 2, widgetY + widgetSize + 32)
  ctx.restore()

  // Closed-screen app grid: WhatsApp, LinkedIn, GitHub / X, Notes, Mail
  const gridIcons: { id: AppIconId; label: string }[] = [
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'github', label: 'GitHub' },
    { id: 'x', label: 'X' },
    { id: 'notes', label: 'Notes' },
    { id: 'mail', label: 'Mail' },
  ]
  const iconSize = 178
  const colGap = (mainW - iconSize * 3) / 2
  const rowYs = [606, 906]
  gridIcons.forEach((item, idx) => {
    const col = idx % 3
    const row = Math.floor(idx / 3)
    const ix = mainX + col * (iconSize + colGap)
    const iy = rowYs[row]
    drawAppIcon(ctx, item.id, ix, iy, iconSize, item.label)
  })

  // Vertical frosted glass dock on right rail: sydHustle, HomeRun, Spotify
  const dockIcons: AppIconId[] = ['sydhustle', 'homerun', 'spotify']
  const dockIconSize = 122
  const dockGap = 40
  const dockPadY = 26
  const dockH = dockPadY * 2 + dockIconSize * dockIcons.length + dockGap * (dockIcons.length - 1)
  const dockY = 602
  const dockW = railW - 8
  const dockX = railX + 4

  ctx.save()
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 8
  drawSquircle(ctx, dockX, dockY, dockW, dockH, 52)
  ctx.fillStyle = dark ? 'rgba(28, 30, 36, 0.56)' : 'rgba(255, 255, 255, 0.30)'
  ctx.fill()
  ctx.restore()

  drawSquircle(ctx, dockX + 0.75, dockY + 0.75, dockW - 1.5, dockH - 1.5, 52)
  ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.42)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  dockIcons.forEach((id, i) => {
    const dx = railCenterX - dockIconSize / 2
    const dy = dockY + dockPadY + i * (dockIconSize + dockGap)
    drawAppIcon(ctx, id, dx, dy, dockIconSize)
  })

  // Page dots centered under main area
  const dotsCx = mainX + mainW / 2
  const dotsY = 1316
  ctx.save()
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.arc(dotsCx - 14, dotsY, 7, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'
  ctx.beginPath()
  ctx.arc(dotsCx + 14, dotsY, 7, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Search button pill at bottom right of right rail
  const sr = 42
  ctx.save()
  ctx.fillStyle = dark ? 'rgba(30, 32, 38, 0.62)' : 'rgba(255, 255, 255, 0.30)'
  ctx.beginPath()
  ctx.arc(railCenterX, dotsY, sr, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.44)'
  ctx.lineWidth = 1.6
  ctx.stroke()

  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(railCenterX - 3, dotsY - 3, 13, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(railCenterX + 7, dotsY + 7)
  ctx.lineTo(railCenterX + 16, dotsY + 16)
  ctx.stroke()
  ctx.restore()

  return canvas.toDataURL('image/png')
}
