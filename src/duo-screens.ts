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
  now: number,
  deskImg: HTMLImageElement | null,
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

  const p = dark ? DARK_PALETTE : LIGHT_PALETTE

  // Crisp editorial paper background
  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, W, H)

  // Very subtle center crease guideline
  const crease = ctx.createLinearGradient(W / 2 - 22, 0, W / 2 + 22, 0)
  crease.addColorStop(0, 'rgba(0,0,0,0)')
  crease.addColorStop(0.5, p.crease)
  crease.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = crease
  ctx.fillRect(W / 2 - 22, 72, 44, H - 144)

  const catTime = formatTime(now, 'Africa/Harare')

  // ---------------- LEFT PAGE ----------------
  const leftX = 128

  // Top meta line
  ctx.fillStyle = p.meta
  ctx.font = `600 21px ${SANS}`
  ctx.fillText('iDAVID  ·  SOFTWARE ENGINEER', leftX, 128)

  // Hero greeting
  ctx.fillStyle = p.ink
  ctx.font = `400 84px ${SANS}`
  drawWrappedLines(ctx, ['Hi There !', 'I am David'], leftX, 248, 102)

  // Subtitle pills / discipline line
  ctx.fillStyle = p.body
  ctx.font = `400 27px ${SANS}`
  ctx.fillText('Full-Stack  ·  Mobile  ·  Backend & APIs', leftX, 420)

  // Desk & floating objects illustration
  if (deskImg) {
    drawContained(ctx, deskImg, 118, 492, 790, 765, 'bottom', dark)
  }

  // Left page hairline footer
  ctx.strokeStyle = p.line
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(leftX, 1298)
  ctx.lineTo(920, 1298)
  ctx.stroke()

  ctx.fillStyle = p.meta
  ctx.font = `500 22px ${SANS}`
  ctx.fillText('M.Sc. Computer Science  ·  idavid.dev', leftX, 1346)

  // ---------------- RIGHT PAGE ----------------
  const rightX = 1126

  // Top-right availability + live CAT time
  drawStatusDot(ctx, rightX + 8, 121, 7, p)
  ctx.fillStyle = p.availability
  ctx.font = `500 22px ${SANS}`
  ctx.fillText(`Available for select work`, rightX + 28, 129)

  ctx.fillStyle = p.meta
  ctx.font = `500 22px ${SANS}`
  ctx.textAlign = 'right'
  ctx.fillText(`CAT  ${catTime}`, 1920, 129)
  ctx.textAlign = 'left'

  // Lounge coding illustration
  if (loungeImg) {
    drawContained(ctx, loungeImg, 1126, 165, 790, 650, 'center', dark)
  }

  // Positioning headline
  ctx.fillStyle = p.heading
  ctx.font = `500 48px ${SANS}`
  drawWrappedLines(
    ctx,
    ['I build digital products', 'that feel as good as they work.'],
    rightX,
    892,
    60,
  )

  // Editorial bio paragraph
  ctx.fillStyle = p.body
  ctx.font = `400 33px ${SANS}`
  drawWrappedLines(
    ctx,
    [
      'Across web, mobile, and backend systems —',
      'turning ideas into reliable software with',
      'React, React Native, Node.js, and Python.',
      'Careful engineering, from API to interface.',
    ],
    rightX,
    1034,
    49,
  )

  // Right page hairline footer with compact stack highlights
  ctx.strokeStyle = p.line
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(rightX, 1298)
  ctx.lineTo(1920, 1298)
  ctx.stroke()

  const chips = ['React', 'React Native', 'Node.js', 'Python', 'APIs']
  let cx = rightX
  ctx.font = `500 20px ${SANS}`
  for (const chip of chips) {
    const tw = ctx.measureText(chip).width
    const pw = tw + 34
    const ph = 42
    const py = 1317
    ctx.strokeStyle = p.chipBorder
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.roundRect(cx, py, pw, ph, 21)
    ctx.stroke()
    ctx.fillStyle = p.chipText
    ctx.fillText(chip, cx + 17, py + 28)
    cx += pw + 12
  }

  return canvas.toDataURL('image/png')
}

export function renderCoverSpread(
  now: number,
  loungeImg: HTMLImageElement | null,
  dark = false,
) {
  const W = 1024
  const H = 1488
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const p = dark ? DARK_PALETTE : LIGHT_PALETTE

  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, W, H)

  const pad = 88
  const catTime = formatTime(now, 'Africa/Harare')
  const localTime = formatTime(now)

  // Top bar: iD mark + time
  ctx.fillStyle = p.badgeBg
  ctx.beginPath()
  ctx.roundRect(pad, 84, 52, 52, 13)
  ctx.fill()
  ctx.fillStyle = p.badgeText
  ctx.font = `700 24px ${SANS}`
  ctx.textAlign = 'center'
  ctx.fillText('iD', pad + 26, 118)
  ctx.textAlign = 'left'

  ctx.fillStyle = p.ink
  ctx.font = `600 28px ${SANS}`
  ctx.fillText('iDavid', pad + 68, 120)

  ctx.fillStyle = p.body
  ctx.font = `500 22px ${SANS}`
  const timeLabel = `CAT ${catTime}`
  const timeWidth = ctx.measureText(timeLabel).width
  drawStatusDot(ctx, W - pad - timeWidth - 22, 110, 6, p)
  ctx.textAlign = 'right'
  ctx.fillText(timeLabel, W - pad, 118)
  ctx.textAlign = 'left'

  // Headline
  ctx.fillStyle = p.ink
  ctx.font = `400 78px ${SANS}`
  drawWrappedLines(ctx, ['Hi There !', 'I am David'], pad, 266, 94)

  ctx.fillStyle = p.body
  ctx.font = `400 28px ${SANS}`
  ctx.fillText('Software Engineer  ·  Full-Stack & Mobile', pad, 424)

  // Center illustration
  if (loungeImg) {
    drawContained(ctx, loungeImg, 120, 480, W - 240, 560, 'center', dark)
  }

  // Statement
  ctx.fillStyle = p.heading
  ctx.font = `500 40px ${SANS}`
  drawWrappedLines(
    ctx,
    ['Web, mobile & backend', 'systems built with curiosity.'],
    pad,
    1118,
    52,
  )

  // Divider
  ctx.strokeStyle = p.line
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(pad, 1244)
  ctx.lineTo(W - pad, 1244)
  ctx.stroke()

  // Live clock pair (compact, refined)
  ctx.fillStyle = p.meta
  ctx.font = `600 18px ${SANS}`
  ctx.fillText('YOUR TIME', pad, 1294)
  ctx.fillText('MINE · CAT', pad + 260, 1294)

  ctx.fillStyle = p.ink
  ctx.font = `500 32px ${SANS}`
  ctx.fillText(localTime, pad, 1338)
  ctx.fillText(catTime, pad + 260, 1338)

  // Subtle CTA cue on bottom right
  ctx.fillStyle = p.ink
  ctx.font = `500 24px ${SANS}`
  ctx.textAlign = 'right'
  ctx.fillText('Tap to open ↗', W - pad, 1336)
  ctx.textAlign = 'left'

  return canvas.toDataURL('image/png')
}
