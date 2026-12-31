import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'qrcode'
import jsQR from 'jsqr'
import './doodleqr.css'

type DoodleStyle = 'plain' | 'happy' | 'love' | 'stars' | 'bolt'
type FillerStyle = 'stars' | 'lines' | 'doodles'
type DrawPoint = { x: number; y: number }
type DrawStroke = DrawPoint[]

interface SavedCode {
  id: string
  url: string
  message: string
  style: DoodleStyle
  inkColor: string
  doodleColor: string
  dataUrl: string
  createdAt: number
}

const INK_PRESETS = ['#191821', '#7956C6', '#1D4ED8', '#1F7A68', '#BE185D', '#C2410C']
const IDEAS = ['Hello there!', 'Scan me!', 'Let’s connect', 'Check this out', 'Made with love', 'Say hi!']
const STORAGE_KEY = 'idavid-doodleqr-saved'

function hash2d(r: number, c: number) {
  let h = (r * 374761393 + c * 668265263) ^ 0x5bf03635
  h = ((h ^ (h >>> 13)) * 1274126177) | 0
  return (h ^ (h >>> 16)) >>> 0
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((ch) => ch + ch).join('') : clean
  const num = parseInt(full, 16)
  if (Number.isNaN(num)) return [121, 86, 198]
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function makeLightTint(hex: string): string {
  const [r, g, b] = hexToRgb(hex)
  const lr = Math.round(r + (255 - r) * 0.72)
  const lg = Math.round(g + (255 - g) * 0.72)
  const lb = Math.round(b + (255 - b) * 0.72)
  return `rgb(${lr}, ${lg}, ${lb})`
}

function encodeUrlForCompactQr(rawUrl: string): string {
  const trimmed = rawUrl.trim() || 'https://idavid.dev'
  try {
    const parsed = new URL(trimmed)
    const hasPath = parsed.pathname !== '' && parsed.pathname !== '/'
    if (!hasPath && !parsed.search && !parsed.hash) {
      return trimmed.replace(/\/+$/, '').toUpperCase()
    }
  } catch {
    // Keep raw string if not a full URL
  }
  return trimmed
}

function isFinderZone(r: number, c: number, size: number) {
  const inTopLeft = r < 8 && c < 8
  const inTopRight = r < 8 && c >= size - 8
  const inBottomLeft = r >= size - 8 && c < 8
  return inTopLeft || inTopRight || inBottomLeft
}

function drawFinderPattern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cell: number,
  color: string,
  handDrawn: boolean,
) {
  const outer = cell * 7
  const inner = cell * 3
  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = cell * 1.02
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  const r = handDrawn ? cell * 0.45 : cell * 0.22
  ctx.beginPath()
  ctx.roundRect(x + cell * 0.5, y + cell * 0.5, outer - cell, outer - cell, r)
  ctx.stroke()

  ctx.beginPath()
  ctx.roundRect(x + cell * 2, y + cell * 2, inner, inner, handDrawn ? cell * 0.12 : cell * 0.12)
  ctx.fill()
  ctx.restore()
}

/** Crisp concave 4-point sparkle matching DoodleQR's Stars filler */
function drawSparkle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.save()
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(cx, cy - r)
  ctx.quadraticCurveTo(cx + r * 0.16, cy - r * 0.16, cx + r, cy)
  ctx.quadraticCurveTo(cx + r * 0.16, cy + r * 0.16, cx, cy + r)
  ctx.quadraticCurveTo(cx - r * 0.16, cy + r * 0.16, cx - r, cy)
  ctx.quadraticCurveTo(cx - r * 0.16, cy - r * 0.16, cx, cy - r)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawHeart(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.save()
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(cx, cy + r * 0.78)
  ctx.bezierCurveTo(cx - r * 1.15, cy + r * 0.05, cx - r * 1.05, cy - r * 0.95, cx, cy - r * 0.28)
  ctx.bezierCurveTo(cx + r * 1.05, cy - r * 0.95, cx + r * 1.15, cy + r * 0.05, cx, cy + r * 0.78)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/**
 * 14 solid-centered playful silhouettes matching the zoomed-in DoodleQR reference:
 * heart, sparkle, mushroom, cloud, tulip, crown, house, paper plane,
 * bow/butterfly, mug, fish, flower/shell, diamond/kite, bolt.
 * Every silhouette solidly covers (cx, cy) so QR module-center sampling is exact.
 */
function drawWhimsicalDoodle(
  ctx: CanvasRenderingContext2D,
  kind: number,
  cx: number,
  cy: number,
  r: number,
  color: string,
) {
  ctx.save()
  ctx.fillStyle = color
  ctx.strokeStyle = color
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  switch (kind % 14) {
    case 0: // Heart
      drawHeart(ctx, cx, cy, r * 0.96, color)
      break
    case 1: // Sparkle star
      drawSparkle(ctx, cx, cy, r * 1.02, color)
      break
    case 2: // Mushroom
      ctx.beginPath()
      ctx.arc(cx, cy - r * 0.06, r * 0.82, Math.PI, 0)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.roundRect(cx - r * 0.28, cy - r * 0.14, r * 0.56, r * 0.95, r * 0.2)
      ctx.fill()
      break
    case 3: // Puffy cloud
      ctx.beginPath()
      ctx.arc(cx - r * 0.36, cy + r * 0.16, r * 0.42, 0, Math.PI * 2)
      ctx.arc(cx + r * 0.36, cy + r * 0.16, r * 0.38, 0, Math.PI * 2)
      ctx.arc(cx - r * 0.04, cy - r * 0.18, r * 0.48, 0, Math.PI * 2)
      ctx.fillRect(cx - r * 0.42, cy + r * 0.02, r * 0.84, r * 0.52)
      ctx.fill()
      break
    case 4: // Tulip
      ctx.beginPath()
      ctx.moveTo(cx, cy + r * 0.55)
      ctx.quadraticCurveTo(cx - r * 0.72, cy + r * 0.35, cx - r * 0.58, cy - r * 0.62)
      ctx.lineTo(cx - r * 0.18, cy - r * 0.16)
      ctx.lineTo(cx, cy - r * 0.74)
      ctx.lineTo(cx + r * 0.18, cy - r * 0.16)
      ctx.lineTo(cx + r * 0.58, cy - r * 0.62)
      ctx.quadraticCurveTo(cx + r * 0.72, cy + r * 0.35, cx, cy + r * 0.55)
      ctx.closePath()
      ctx.fill()
      ctx.lineWidth = Math.max(2, r * 0.28)
      ctx.beginPath()
      ctx.moveTo(cx, cy + r * 0.42)
      ctx.lineTo(cx, cy + r * 0.88)
      ctx.stroke()
      break
    case 5: // Crown
      ctx.beginPath()
      ctx.moveTo(cx - r * 0.78, cy + r * 0.56)
      ctx.lineTo(cx - r * 0.82, cy - r * 0.38)
      ctx.lineTo(cx - r * 0.28, cy + r * 0.02)
      ctx.lineTo(cx, cy - r * 0.62)
      ctx.lineTo(cx + r * 0.28, cy + r * 0.02)
      ctx.lineTo(cx + r * 0.82, cy - r * 0.38)
      ctx.lineTo(cx + r * 0.78, cy + r * 0.56)
      ctx.closePath()
      ctx.fill()
      break
    case 6: // Little house
      ctx.beginPath()
      ctx.moveTo(cx, cy - r * 0.86)
      ctx.lineTo(cx + r * 0.86, cy - r * 0.04)
      ctx.lineTo(cx + r * 0.6, cy - r * 0.04)
      ctx.lineTo(cx + r * 0.6, cy + r * 0.78)
      ctx.lineTo(cx - r * 0.6, cy + r * 0.78)
      ctx.lineTo(cx - r * 0.6, cy - r * 0.04)
      ctx.lineTo(cx - r * 0.86, cy - r * 0.04)
      ctx.closePath()
      ctx.fill()
      break
    case 7: // Paper plane / dart
      ctx.beginPath()
      ctx.moveTo(cx + r * 0.88, cy - r * 0.68)
      ctx.lineTo(cx - r * 0.88, cy - r * 0.04)
      ctx.lineTo(cx - r * 0.14, cy + r * 0.24)
      ctx.lineTo(cx + r * 0.16, cy + r * 0.86)
      ctx.closePath()
      ctx.fill()
      break
    case 8: // Bow / butterfly
      ctx.beginPath()
      ctx.ellipse(cx - r * 0.44, cy - r * 0.12, r * 0.48, r * 0.58, -0.3, 0, Math.PI * 2)
      ctx.ellipse(cx + r * 0.44, cy - r * 0.12, r * 0.48, r * 0.58, 0.3, 0, Math.PI * 2)
      ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2)
      ctx.fill()
      break
    case 9: // Little mug
      ctx.beginPath()
      ctx.roundRect(cx - r * 0.64, cy - r * 0.52, r * 1.02, r * 1.12, r * 0.24)
      ctx.fill()
      ctx.lineWidth = Math.max(2, r * 0.26)
      ctx.beginPath()
      ctx.arc(cx + r * 0.44, cy + r * 0.02, r * 0.32, -Math.PI * 0.5, Math.PI * 0.5)
      ctx.stroke()
      break
    case 10: // Little fish
      ctx.beginPath()
      ctx.ellipse(cx - r * 0.12, cy, r * 0.68, r * 0.46, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(cx + r * 0.38, cy)
      ctx.lineTo(cx + r * 0.92, cy - r * 0.5)
      ctx.lineTo(cx + r * 0.92, cy + r * 0.5)
      ctx.closePath()
      ctx.fill()
      break
    case 11: // Shell / flower blob
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5
        ctx.beginPath()
        ctx.arc(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36, r * 0.4, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2)
      ctx.fill()
      break
    case 12: // Diamond / kite
      ctx.beginPath()
      ctx.moveTo(cx, cy - r * 0.92)
      ctx.lineTo(cx + r * 0.72, cy - r * 0.08)
      ctx.lineTo(cx, cy + r * 0.92)
      ctx.lineTo(cx - r * 0.72, cy - r * 0.08)
      ctx.closePath()
      ctx.fill()
      break
    default: // Bold bolt
      ctx.beginPath()
      ctx.moveTo(cx + r * 0.22, cy - r * 0.88)
      ctx.lineTo(cx - r * 0.62, cy + r * 0.08)
      ctx.lineTo(cx - r * 0.02, cy + r * 0.08)
      ctx.lineTo(cx - r * 0.24, cy + r * 0.88)
      ctx.lineTo(cx + r * 0.62, cy - r * 0.08)
      ctx.lineTo(cx + r * 0.02, cy - r * 0.08)
      ctx.closePath()
      ctx.fill()
      break
  }
  ctx.restore()
}

/** Organic hand-drawn wavy dashes, arcs, slanted ticks, and occasional small x */
function drawHandLineFiller(
  ctx: CanvasRenderingContext2D,
  r: number,
  c: number,
  cx: number,
  cy: number,
  cell: number,
  color: string,
  hasRight: boolean,
) {
  const h = hash2d(r, c)
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = Math.max(4, cell * 0.42)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (hasRight) {
    ctx.beginPath()
    ctx.moveTo(cx - cell * 0.28, cy + cell * 0.06)
    ctx.quadraticCurveTo(cx, cy - cell * 0.04, cx + cell * 0.5, cy + cell * 0.05)
    ctx.quadraticCurveTo(cx + cell, cy - cell * 0.02, cx + cell * 1.28, cy - cell * 0.06)
    ctx.stroke()
  } else if (h % 5 === 0) {
    const d = cell * 0.28
    ctx.beginPath()
    ctx.moveTo(cx - d, cy - d)
    ctx.lineTo(cx + d, cy + d)
    ctx.moveTo(cx + d, cy - d)
    ctx.lineTo(cx - d, cy + d)
    ctx.stroke()
  } else if (h % 3 === 0) {
    ctx.beginPath()
    const flip = h % 2 === 0 ? 1 : -1
    ctx.moveTo(cx - cell * 0.34, cy - flip * cell * 0.14)
    ctx.quadraticCurveTo(cx, cy + flip * cell * 0.16, cx + cell * 0.34, cy - flip * cell * 0.14)
    ctx.stroke()
  } else {
    const angle = ((h % 7) - 3) * 0.28
    const dx = Math.cos(angle) * cell * 0.34
    const dy = Math.sin(angle) * cell * 0.34
    ctx.beginPath()
    ctx.moveTo(cx - dx, cy - dy)
    ctx.lineTo(cx + dx, cy + dy)
    ctx.stroke()
  }
  ctx.restore()
}

/** Draws bold, playful hand-lettered words with organic per-character wobble */
function drawHandLetteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  fontSize: number,
  maxWidth: number,
  color: string,
  strokeRatio = 0.025,
  stretchToFit = false,
) {
  ctx.save()
  const setFont = (sz: number) => {
    ctx.font = `400 ${sz}px "Gochi Hand", "Marker Felt", "Chalkboard SE", cursive, sans-serif`
  }
  let sz = fontSize
  setFont(sz)

  const chars = Array.from(text)
  const measureWidths = () =>
    chars.map((ch) =>
      ch === ' ' ? sz * 0.3 : Math.max(sz * 0.24, ctx.measureText(ch).width * 1.04),
    )

  let widths = measureWidths()
  let totalW = widths.reduce((a, b) => a + b, 0)

  // If text is much wider than maxWidth, shrink font size first so glyphs don't look overly squished
  if (totalW > maxWidth * 1.18) {
    sz = Math.max(18, Math.round(sz * ((maxWidth * 1.14) / totalW)))
    setFont(sz)
    widths = measureWidths()
    totalW = widths.reduce((a, b) => a + b, 0)
  }

  let scaleX = totalW > maxWidth ? maxWidth / totalW : 1
  if (stretchToFit && totalW < maxWidth * 0.9 && chars.length >= 3) {
    scaleX = Math.min(1.16, (maxWidth * 0.94) / totalW)
  }

  ctx.fillStyle = color
  ctx.strokeStyle = color
  ctx.lineWidth = strokeRatio > 0 ? Math.max(1.5, sz * strokeRatio) : 0
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  let cursor = centerX - (totalW * scaleX) / 2
  chars.forEach((ch, idx) => {
    const cw = widths[idx] * scaleX
    const charCx = cursor + cw / 2
    if (ch !== ' ') {
      const seed = hash2d(idx + 3, ch.charCodeAt(0))
      const rot = (((seed % 11) - 5) / 5) * 0.032
      const yOff = (((seed % 7) - 3) / 3) * (sz * 0.022)
      ctx.save()
      ctx.translate(charCx, centerY + yOff)
      ctx.scale(scaleX, 1)
      ctx.rotate(rot)
      if (strokeRatio > 0) ctx.strokeText(ch, 0, 0)
      ctx.fillText(ch, 0, 0)
      ctx.restore()
    }
    cursor += cw
  })
  ctx.restore()
}

/** Auto-crops, centers, and renders freehand vector strokes with a bold hand-drawn marker feel */
function drawFreehandStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: DrawStroke[],
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  lineWidth: number,
  inkColor: string,
) {
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  let totalPoints = 0

  for (const stroke of strokes) {
    for (const pt of stroke) {
      totalPoints++
      if (pt.x < minX) minX = pt.x
      if (pt.x > maxX) maxX = pt.x
      if (pt.y < minY) minY = pt.y
      if (pt.y > maxY) maxY = pt.y
    }
  }
  if (totalPoints === 0) return

  const bw = maxX - minX
  const bh = maxY - minY
  const centerX = boxX + boxW / 2
  const centerY = boxY + boxH / 2

  ctx.save()
  ctx.strokeStyle = inkColor
  ctx.fillStyle = inkColor
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (bw < 10 && bh < 10) {
    ctx.beginPath()
    ctx.arc(centerX, centerY, lineWidth * 0.58, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    return
  }

  const s = Math.min(boxW / Math.max(bw, 24), boxH / Math.max(bh, 24))
  const midX = (minX + maxX) / 2
  const midY = (minY + maxY) / 2
  const mapX = (x: number) => centerX + (x - midX) * s
  const mapY = (y: number) => centerY + (y - midY) * s

  // Main smooth quadratic stroke pass
  ctx.lineWidth = lineWidth
  for (const stroke of strokes) {
    if (stroke.length === 0) continue
    if (stroke.length === 1) {
      ctx.beginPath()
      ctx.arc(mapX(stroke[0].x), mapY(stroke[0].y), lineWidth * 0.52, 0, Math.PI * 2)
      ctx.fill()
      continue
    }
    ctx.beginPath()
    ctx.moveTo(mapX(stroke[0].x), mapY(stroke[0].y))
    for (let i = 1; i < stroke.length - 1; i++) {
      const mx = (mapX(stroke[i].x) + mapX(stroke[i + 1].x)) / 2
      const my = (mapY(stroke[i].y) + mapY(stroke[i + 1].y)) / 2
      ctx.quadraticCurveTo(mapX(stroke[i].x), mapY(stroke[i].y), mx, my)
    }
    const last = stroke[stroke.length - 1]
    ctx.lineTo(mapX(last.x), mapY(last.y))
    ctx.stroke()
  }

  // Subtle organic hand-drawn edge pass for marker character
  ctx.lineWidth = lineWidth * 0.86
  const wobbleAmp = lineWidth * 0.08
  for (let si = 0; si < strokes.length; si++) {
    const stroke = strokes[si]
    if (stroke.length < 2) continue
    ctx.beginPath()
    for (let i = 0; i < stroke.length; i++) {
      const px = mapX(stroke[i].x)
      const py = mapY(stroke[i].y)
      const prev = stroke[Math.max(0, i - 1)]
      const next = stroke[Math.min(stroke.length - 1, i + 1)]
      const dx = mapX(next.x) - mapX(prev.x)
      const dy = mapY(next.y) - mapY(prev.y)
      const len = Math.hypot(dx, dy) || 1
      const nx = -dy / len
      const ny = dx / len
      const wobble = (((hash2d(si + 7, i + 13) % 11) - 5) / 5) * wobbleAmp
      const wx = px + nx * wobble
      const wy = py + ny * wobble
      if (i === 0) ctx.moveTo(wx, wy)
      else ctx.lineTo(wx, wy)
    }
    ctx.stroke()
  }

  ctx.restore()
}

/** Outlined 4-point concave sparkle path helper */
function traceSparklePath(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  const c = r * 0.24
  ctx.beginPath()
  ctx.moveTo(cx, cy - r)
  ctx.quadraticCurveTo(cx + c, cy - c, cx + r, cy)
  ctx.quadraticCurveTo(cx + c, cy + c, cx, cy + r)
  ctx.quadraticCurveTo(cx - c, cy + c, cx - r, cy)
  ctx.quadraticCurveTo(cx - c, cy - c, cx, cy - r)
  ctx.closePath()
}

/** Bold hand-drawn top-corridor doodle centered between the two top finder patterns */
function drawTopDoodle(
  ctx: CanvasRenderingContext2D,
  style: DoodleStyle,
  cx: number,
  cy: number,
  scale: number,
  inkColor: string,
) {
  ctx.save()
  ctx.strokeStyle = inkColor
  ctx.fillStyle = inkColor
  ctx.lineWidth = Math.max(4, 9.5 * scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (style === 'love') {
    // Bold hand-drawn outlined heart + curved highlight dash inside upper-right lobe
    ctx.save()
    ctx.translate(cx, cy + 2 * scale)
    ctx.beginPath()
    ctx.moveTo(0, 38 * scale)
    ctx.bezierCurveTo(-18 * scale, 22 * scale, -48 * scale, 2 * scale, -46 * scale, -20 * scale)
    ctx.bezierCurveTo(-45 * scale, -42 * scale, -18 * scale, -48 * scale, 0, -24 * scale)
    ctx.bezierCurveTo(18 * scale, -46 * scale, 47 * scale, -40 * scale, 46 * scale, -18 * scale)
    ctx.bezierCurveTo(45 * scale, 4 * scale, 16 * scale, 24 * scale, 0, 38 * scale)
    ctx.closePath()
    ctx.stroke()

    ctx.lineWidth = Math.max(3, 7 * scale)
    ctx.beginPath()
    ctx.arc(16 * scale, -16 * scale, 13 * scale, -0.58 * Math.PI, -0.08 * Math.PI)
    ctx.stroke()
    ctx.restore()
  } else if (style === 'happy') {
    // Bold hand-drawn smiley face with slightly organic circle, vertical pill eyes, and U-smile
    ctx.save()
    ctx.translate(cx, cy)
    ctx.beginPath()
    ctx.moveTo(0, -48 * scale)
    ctx.bezierCurveTo(30 * scale, -49 * scale, 49 * scale, -26 * scale, 48 * scale, 2 * scale)
    ctx.bezierCurveTo(47 * scale, 30 * scale, 26 * scale, 49 * scale, -2 * scale, 48 * scale)
    ctx.bezierCurveTo(-30 * scale, 47 * scale, -49 * scale, 24 * scale, -48 * scale, -2 * scale)
    ctx.bezierCurveTo(-47 * scale, -29 * scale, -28 * scale, -47 * scale, 0, -48 * scale)
    ctx.closePath()
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(-16 * scale, -16 * scale)
    ctx.lineTo(-16 * scale, -2 * scale)
    ctx.moveTo(16 * scale, -16 * scale)
    ctx.lineTo(16 * scale, -2 * scale)
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(0, 4 * scale, 24 * scale, 0.15 * Math.PI, 0.85 * Math.PI)
    ctx.stroke()
    ctx.restore()
  } else if (style === 'bolt') {
    // Bold outlined lightning bolt tilted slightly right + 3 short radial energy dashes
    ctx.save()
    ctx.translate(cx, cy)
    ctx.beginPath()
    ctx.moveTo(12 * scale, -44 * scale)
    ctx.lineTo(-26 * scale, 4 * scale)
    ctx.lineTo(0, 4 * scale)
    ctx.lineTo(-10 * scale, 44 * scale)
    ctx.lineTo(28 * scale, -6 * scale)
    ctx.lineTo(2 * scale, -6 * scale)
    ctx.closePath()
    ctx.stroke()

    ctx.lineWidth = Math.max(3, 7.5 * scale)
    ctx.beginPath()
    // Top-left dash
    ctx.moveTo(-36 * scale, -22 * scale)
    ctx.lineTo(-24 * scale, -14 * scale)
    // Bottom-left dash
    ctx.moveTo(-38 * scale, 24 * scale)
    ctx.lineTo(-24 * scale, 18 * scale)
    // Right dash
    ctx.moveTo(32 * scale, 14 * scale)
    ctx.lineTo(44 * scale, 22 * scale)
    ctx.stroke()
    ctx.restore()
  } else {
    // 'stars' or 'plain': large outlined sparkle + medium outlined sparkle + '+' and 'x'
    traceSparklePath(ctx, cx - 6 * scale, cy + 4 * scale, 46 * scale)
    ctx.stroke()

    traceSparklePath(ctx, cx + 42 * scale, cy - 30 * scale, 26 * scale)
    ctx.stroke()

    ctx.lineWidth = Math.max(3, 7.5 * scale)
    // Small '+' cross top-left
    const px = cx - 42 * scale
    const py = cy - 34 * scale
    ctx.beginPath()
    ctx.moveTo(px - 10 * scale, py)
    ctx.lineTo(px + 10 * scale, py)
    ctx.moveTo(px, py - 10 * scale)
    ctx.lineTo(px, py + 10 * scale)
    ctx.stroke()

    // Small 'x' cross bottom-right
    const xx = cx + 38 * scale
    const xy = cy + 32 * scale
    ctx.beginPath()
    ctx.moveTo(xx - 8 * scale, xy - 8 * scale)
    ctx.lineTo(xx + 8 * scale, xy + 8 * scale)
    ctx.moveTo(xx + 8 * scale, xy - 8 * scale)
    ctx.lineTo(xx - 8 * scale, xy + 8 * scale)
    ctx.stroke()
  }
  ctx.restore()
}

/** Big wobbly hand-drawn hero illustrations matching the reference screenshots */
function drawHeroDoodle(
  ctx: CanvasRenderingContext2D,
  style: DoodleStyle,
  cx: number,
  cy: number,
  scale: number,
  inkColor: string,
) {
  ctx.save()
  ctx.strokeStyle = inkColor
  ctx.fillStyle = inkColor
  ctx.lineWidth = Math.max(4, 9.5 * scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (style === 'happy') {
    // Fluffy wobbly cloud with vertical marker eyes, cute smile, and flanking sparkles
    ctx.beginPath()
    ctx.moveTo(cx - 88 * scale, cy + 30 * scale)
    ctx.bezierCurveTo(cx - 122 * scale, cy + 28 * scale, cx - 126 * scale, cy - 26 * scale, cx - 80 * scale, cy - 34 * scale)
    ctx.bezierCurveTo(cx - 66 * scale, cy - 84 * scale, cx + 12 * scale, cy - 92 * scale, cx + 38 * scale, cy - 46 * scale)
    ctx.bezierCurveTo(cx + 96 * scale, cy - 52 * scale, cx + 118 * scale, cy + 8 * scale, cx + 82 * scale, cy + 32 * scale)
    ctx.bezierCurveTo(cx + 50 * scale, cy + 52 * scale, cx - 50 * scale, cy + 48 * scale, cx - 88 * scale, cy + 30 * scale)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(cx - 18 * scale, cy - 14 * scale)
    ctx.lineTo(cx - 18 * scale, cy - 2 * scale)
    ctx.moveTo(cx + 18 * scale, cy - 14 * scale)
    ctx.lineTo(cx + 18 * scale, cy - 2 * scale)
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(cx, cy + 4 * scale, 16 * scale, 0.16 * Math.PI, 0.84 * Math.PI)
    ctx.stroke()

    drawSparkle(ctx, cx - 94 * scale, cy - 42 * scale, 22 * scale, inkColor)
    drawSparkle(ctx, cx + 96 * scale, cy - 40 * scale, 20 * scale, inkColor)
  } else if (style === 'love') {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(-0.04)
    const w = 110 * scale
    const h = 68 * scale
    ctx.beginPath()
    ctx.moveTo(-w, -h + 4 * scale)
    ctx.quadraticCurveTo(-w * 0.3, -h - 8 * scale, 0, -h + 2 * scale)
    ctx.quadraticCurveTo(w * 0.5, -h - 6 * scale, w, -h + 3 * scale)
    ctx.quadraticCurveTo(w + 6 * scale, 0, w - 3 * scale, h)
    ctx.quadraticCurveTo(w * 0.3, h + 8 * scale, 0, h - 2 * scale)
    ctx.quadraticCurveTo(-w * 0.5, h + 6 * scale, -w + 2 * scale, h - 2 * scale)
    ctx.quadraticCurveTo(-w - 6 * scale, 0, -w, -h + 4 * scale)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(-w + 4 * scale, -h + 6 * scale)
    ctx.quadraticCurveTo(-w * 0.3, 6 * scale, 0, 14 * scale)
    ctx.quadraticCurveTo(w * 0.3, 4 * scale, w - 4 * scale, -h + 6 * scale)
    ctx.moveTo(-w + 6 * scale, h - 4 * scale)
    ctx.lineTo(-28 * scale, 6 * scale)
    ctx.moveTo(w - 6 * scale, h - 4 * scale)
    ctx.lineTo(28 * scale, 6 * scale)
    ctx.stroke()

    drawHeart(ctx, 0, 4 * scale, 48 * scale, inkColor)
    ctx.restore()
  } else if (style === 'stars') {
    // Wobbly hand-drawn Saturn planet + 2 bold flanking sparkles
    ctx.save()
    ctx.translate(cx - 4 * scale, cy + 4 * scale)

    ctx.beginPath()
    ctx.moveTo(-68 * scale, -18 * scale)
    ctx.bezierCurveTo(-56 * scale, -84 * scale, 42 * scale, -96 * scale, 70 * scale, -26 * scale)
    ctx.bezierCurveTo(90 * scale, 36 * scale, 36 * scale, 88 * scale, -32 * scale, 76 * scale)
    ctx.bezierCurveTo(-66 * scale, 70 * scale, -80 * scale, 30 * scale, -68 * scale, -18 * scale)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(-76 * scale, 4 * scale)
    ctx.bezierCurveTo(-136 * scale, 46 * scale, -118 * scale, 72 * scale, -32 * scale, 38 * scale)
    ctx.bezierCurveTo(44 * scale, 10 * scale, 132 * scale, -44 * scale, 110 * scale, -68 * scale)
    ctx.bezierCurveTo(98 * scale, -80 * scale, 72 * scale, -66 * scale, 56 * scale, -52 * scale)
    ctx.stroke()

    drawSparkle(ctx, -112 * scale, -54 * scale, 30 * scale, inkColor)
    drawSparkle(ctx, 116 * scale, 50 * scale, 34 * scale, inkColor)
    ctx.restore()
  } else if (style === 'plain') {
    // Bold hand-drawn curved right-pointing arrow
    ctx.beginPath()
    ctx.moveTo(cx - 96 * scale, cy + 24 * scale)
    ctx.bezierCurveTo(cx - 24 * scale, cy + 28 * scale, cx + 38 * scale, cy + 16 * scale, cx + 88 * scale, cy - 18 * scale)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(cx + 36 * scale, cy - 34 * scale)
    ctx.lineTo(cx + 90 * scale, cy - 18 * scale)
    ctx.lineTo(cx + 62 * scale, cy + 32 * scale)
    ctx.stroke()
  } else if (style === 'bolt') {
    // Bold hand-drawn paper airplane pointing up-right + 2 flanking sparkles
    ctx.beginPath()
    ctx.moveTo(cx + 96 * scale, cy - 52 * scale)
    ctx.lineTo(cx - 92 * scale, cy - 28 * scale)
    ctx.lineTo(cx - 12 * scale, cy + 6 * scale)
    ctx.lineTo(cx + 8 * scale, cy + 56 * scale)
    ctx.closePath()
    ctx.stroke()

    // Center crease from nose to inner fold
    ctx.beginPath()
    ctx.moveTo(cx + 96 * scale, cy - 52 * scale)
    ctx.lineTo(cx - 12 * scale, cy + 6 * scale)
    // Underside tail notch
    ctx.moveTo(cx - 12 * scale, cy + 6 * scale)
    ctx.lineTo(cx - 24 * scale, cy + 34 * scale)
    ctx.lineTo(cx + 8 * scale, cy + 56 * scale)
    ctx.stroke()

    drawSparkle(ctx, cx - 88 * scale, cy + 44 * scale, 22 * scale, inkColor)
    drawSparkle(ctx, cx + 84 * scale, cy + 38 * scale, 26 * scale, inkColor)
  }
  ctx.restore()
}

export default function DoodleQrApp() {
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawPadRef = useRef<HTMLCanvasElement | null>(null)
  const drawingActiveRef = useRef(false)
  const strokesRef = useRef<DrawStroke[]>([])
  const activeStrokeRef = useRef<DrawStroke | null>(null)

  const [url, setUrl] = useState('https://idavid.dev')
  const [message, setMessage] = useState('Hello there!')
  const [drawMode, setDrawMode] = useState(false)
  const [strokeCount, setStrokeCount] = useState(0)
  const [drawVersion, setDrawVersion] = useState(0)
  const [fontsLoaded, setFontsLoaded] = useState(0)
  const [doodleStyle, setDoodleStyle] = useState<DoodleStyle>('stars')
  const [inkColor, setInkColor] = useState('#191821')
  const [fillerStyle, setFillerStyle] = useState<FillerStyle>('doodles')
  const [doodleColor, setDoodleColor] = useState('#7956C6')
  const [customDoodleColor, setCustomDoodleColor] = useState(true)
  const [printFriendly, setPrintFriendly] = useState(false)
  const [scanVerified, setScanVerified] = useState(true)
  const [copied, setCopied] = useState(false)
  const [dlFormat, setDlFormat] = useState<'png' | 'svg'>('png')
  const [showHow, setShowHow] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [savedCodes, setSavedCodes] = useState<SavedCode[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as SavedCode[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    document.title = 'DoodleQR - Make a Scannable Doodle QR Code'
    if (document.fonts) {
      void Promise.all([
        document.fonts.load('400 48px "Gochi Hand"'),
        document.fonts.load('400 180px "Gochi Hand"'),
        document.fonts.ready,
      ]).then(() => setFontsLoaded((v) => v + 1))
    }
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  const effectiveDoodleColor = customDoodleColor ? doodleColor : inkColor
  const wordCount = useMemo(() => {
    const trimmed = message.trim()
    return trimmed ? trimmed.split(/\s+/).length : 0
  }, [message])

  const renderQr = useCallback(
    (targetCanvas: HTMLCanvasElement, sizePx: number) => {
      const ctx = targetCanvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return
      targetCanvas.width = sizePx
      targetCanvas.height = sizePx

      const encodedUrl = encodeUrlForCompactQr(url)

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, sizePx, sizePx)

      if (printFriendly) {
        const qr = QRCode.create(encodedUrl, { errorCorrectionLevel: 'L' })
        const count = qr.modules.size
        const data = qr.modules.data
        const qrSize = sizePx * 0.64
        const cell = qrSize / count
        const ox = (sizePx - qrSize) / 2
        const oy = sizePx * 0.08
        ctx.fillStyle = inkColor
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (isFinderZone(r, c, count)) continue
            if (data[r * count + c]) {
              ctx.beginPath()
              ctx.roundRect(ox + c * cell, oy + r * cell, cell * 0.92, cell * 0.92, cell * 0.16)
              ctx.fill()
            }
          }
        }
        drawFinderPattern(ctx, ox, oy, cell, inkColor, false)
        drawFinderPattern(ctx, ox + (count - 7) * cell, oy, cell, inkColor, false)
        drawFinderPattern(ctx, ox, oy + (count - 7) * cell, cell, inkColor, false)

        const bottomY = oy + qrSize + sizePx * 0.12
        const allStrokes = activeStrokeRef.current
          ? [...strokesRef.current, activeStrokeRef.current]
          : strokesRef.current
        if (drawMode && allStrokes.length > 0) {
          drawFreehandStrokes(
            ctx,
            allStrokes,
            sizePx * 0.18,
            bottomY - sizePx * 0.08,
            sizePx * 0.64,
            sizePx * 0.16,
            Math.max(5, sizePx * 0.014),
            inkColor,
          )
        } else if (!drawMode) {
          if (doodleStyle !== 'plain') {
            drawHeroDoodle(ctx, doodleStyle, sizePx * 0.24, bottomY, 0.28, inkColor)
          }
          const msg = message.trim() || 'Hello there!'
          drawHandLetteredText(
            ctx,
            msg,
            doodleStyle === 'plain' ? sizePx / 2 : sizePx * 0.56,
            bottomY,
            Math.round(sizePx * 0.068),
            sizePx * 0.58,
            inkColor,
            0.015,
          )
        }

        const imgPrint = ctx.getImageData(0, 0, sizePx, sizePx)
        const decodedPrint = jsQR(imgPrint.data, sizePx, sizePx)
        setScanVerified(Boolean(decodedPrint && decodedPrint.data.toLowerCase() === encodedUrl.toLowerCase()))
        return
      }

      // Compute compact matrix size from a base probe so artwork aligns cleanly with the grid
      const baseQr = QRCode.create(encodedUrl, { errorCorrectionLevel: 'L' })
      const count = baseQr.modules.size
      const margin = sizePx * 0.085
      const qrArea = sizePx - margin * 2
      const cell = qrArea / count

      // 1. Render bold hand-lettered text + large hero doodle onto an offscreen ink mask first
      const inkCanvas = document.createElement('canvas')
      inkCanvas.width = sizePx
      inkCanvas.height = sizePx
      const ictx = inkCanvas.getContext('2d', { willReadFrequently: true })!

      const allStrokes = activeStrokeRef.current
        ? [...strokesRef.current, activeStrokeRef.current]
        : strokesRef.current

      if (drawMode) {
        drawTopDoodle(ictx, doodleStyle, sizePx * 0.5, margin + cell * 3.55, (cell * 5.2) / 140, inkColor)
        if (allStrokes.length > 0) {
          drawFreehandStrokes(
            ictx,
            allStrokes,
            margin + cell * 0.6,
            margin + cell * 7.65,
            qrArea - cell * 1.2,
            cell * 5.7,
            Math.max(10, cell * 0.68),
            inkColor,
          )
        }
      } else {
        const words = (message.trim() || 'Hello there!').split(/\s+/)
        const topWord = words.length > 1 ? words[0] : ''
        const mainWords = words.length > 1 ? words.slice(1).join(' ') : words[0]

        // First word nestled cleanly in the top-center corridor between the two top finders
        if (topWord) {
          drawHandLetteredText(
            ictx,
            topWord,
            sizePx * 0.5,
            margin + cell * 3.55,
            Math.round(sizePx * 0.145),
            Math.max(48, qrArea - cell * 14.8),
            inkColor,
            0.012,
            false,
          )
        } else {
          drawTopDoodle(ictx, doodleStyle, sizePx * 0.5, margin + cell * 3.55, (cell * 5.2) / 140, inkColor)
        }

        // Huge bold playful lettering spanning the entire middle band
        if (mainWords) {
          const targetFont = Math.round(sizePx * (mainWords.length > 9 ? 0.19 : 0.275))
          drawHandLetteredText(
            ictx,
            mainWords,
            sizePx * 0.5,
            sizePx * 0.495,
            targetFont,
            qrArea * 0.96,
            inkColor,
            0.032,
            true,
          )
        }
      }

      // Large hero illustration in the bottom-right quadrant (clear of the bottom-left finder)
      drawHeroDoodle(
        ictx,
        doodleStyle,
        margin + cell * 7.8 + (qrArea - cell * 7.8) * 0.52,
        sizePx - margin - cell * 3.5,
        (sizePx / 680) * 0.84,
        inkColor,
      )

      const inkPixels = ictx.getImageData(0, 0, sizePx, sizePx).data

      // 2. Evaluate all 8 mask patterns (0..7) and pick the cleanest, sparsest match against the artwork
      let bestQr = baseQr
      let bestScore = Infinity
      for (let mask = 0; mask < 8; mask++) {
        const candidate = QRCode.create(encodedUrl, {
          errorCorrectionLevel: 'L',
          maskPattern: mask as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7,
        })
        const cData = candidate.modules.data
        let score = 0
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (isFinderZone(r, c, count)) continue
            const isDark = Boolean(cData[r * count + c])
            const cx = margin + (c + 0.5) * cell
            const cy = margin + (r + 0.5) * cell
            const px = Math.min(sizePx - 1, Math.max(0, Math.round(cx)))
            const py = Math.min(sizePx - 1, Math.max(0, Math.round(cy)))
            const hasInk = inkPixels[(py * sizePx + px) * 4 + 3] > 100
            if (!isDark && hasInk) score += 3
            else if (isDark && !hasInk) score += 1
          }
        }
        if (score < bestScore) {
          bestScore = score
          bestQr = candidate
        }
      }

      const data = bestQr.modules.data

      // Paint ink artwork onto main canvas
      ctx.drawImage(inkCanvas, 0, 0)

      // Compute light tint for cutouts inside dark strokes (matches reference lavender cutouts)
      const cutoutColor = fillerStyle === 'lines' ? '#ffffff' : makeLightTint(effectiveDoodleColor)
      const consumedLines = new Set<string>()

      // 3. Render clean, sparse filler shapes on QR=1 modules & crisp cutouts on QR=0 modules inside ink
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (isFinderZone(r, c, count)) continue
          const isDark = Boolean(data[r * count + c])
          const cx = margin + (c + 0.5) * cell
          const cy = margin + (r + 0.5) * cell
          const px = Math.min(sizePx - 1, Math.max(0, Math.round(cx)))
          const py = Math.min(sizePx - 1, Math.max(0, Math.round(cy)))
          const hasInk = inkPixels[(py * sizePx + px) * 4 + 3] > 100

          if (isDark && !hasInk) {
            if (fillerStyle === 'lines') {
              const key = `${r},${c}`
              if (consumedLines.has(key)) continue
              const rightInBounds = c + 1 < count && !isFinderZone(r, c + 1, count)
              const rightDark = rightInBounds && Boolean(data[r * count + (c + 1)])
              let rightHasInk = false
              if (rightDark) {
                const rpx = Math.min(sizePx - 1, Math.max(0, Math.round(margin + (c + 1.5) * cell)))
                rightHasInk = inkPixels[(py * sizePx + rpx) * 4 + 3] > 100
              }
              const mergeRight = rightDark && !rightHasInk && hash2d(r, c) % 2 === 0
              if (mergeRight) consumedLines.add(`${r},${c + 1}`)
              drawHandLineFiller(ctx, r, c, cx, cy, cell, inkColor, mergeRight)
            } else if (fillerStyle === 'stars') {
              drawSparkle(ctx, cx, cy, cell * 0.46, effectiveDoodleColor)
            } else {
              drawWhimsicalDoodle(ctx, hash2d(r, c), cx, cy, cell * 0.44, effectiveDoodleColor)
            }
          } else if (!isDark && hasInk) {
            if (fillerStyle === 'lines') {
              const s = cell * 0.4
              ctx.fillStyle = '#ffffff'
              ctx.fillRect(cx - s / 2, cy - s / 2, s, s)
            } else if (fillerStyle === 'stars') {
              drawSparkle(ctx, cx, cy, cell * 0.42, cutoutColor)
            } else {
              drawWhimsicalDoodle(ctx, hash2d(r + 19, c + 31), cx, cy, cell * 0.42, cutoutColor)
            }
          }
        }
      }

      // 4. Three bold rounded-square finder patterns
      drawFinderPattern(ctx, margin, margin, cell, inkColor, true)
      drawFinderPattern(ctx, margin + (count - 7) * cell, margin, cell, inkColor, true)
      drawFinderPattern(ctx, margin, margin + (count - 7) * cell, cell, inkColor, true)

      // 5. Targeted live scan verification — only patch mismatched module centers using matching shapes
      let img = ctx.getImageData(0, 0, sizePx, sizePx)
      let decoded = jsQR(img.data, sizePx, sizePx)
      if (!decoded || decoded.data.toLowerCase() !== encodedUrl.toLowerCase()) {
        const pxData = img.data
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (isFinderZone(r, c, count)) continue
            const isDark = Boolean(data[r * count + c])
            const cx = margin + (c + 0.5) * cell
            const cy = margin + (r + 0.5) * cell
            const px = Math.min(sizePx - 1, Math.max(0, Math.round(cx)))
            const py = Math.min(sizePx - 1, Math.max(0, Math.round(cy)))
            const off = (py * sizePx + px) * 4
            const luma = 0.299 * pxData[off] + 0.587 * pxData[off + 1] + 0.114 * pxData[off + 2]
            if (isDark && luma > 135) {
              if (fillerStyle === 'stars') drawSparkle(ctx, cx, cy, cell * 0.52, inkColor)
              else if (fillerStyle === 'lines') {
                const angle = ((hash2d(r, c) % 7) - 3) * 0.22
                const rad = cell * 0.32
                const dx = Math.cos(angle) * rad
                const dy = Math.sin(angle) * rad
                ctx.save()
                ctx.strokeStyle = inkColor
                ctx.lineWidth = Math.max(4, cell * 0.48)
                ctx.lineCap = 'round'
                ctx.beginPath()
                ctx.moveTo(cx - dx, cy - dy)
                ctx.lineTo(cx + dx, cy + dy)
                ctx.stroke()
                ctx.restore()
              } else drawWhimsicalDoodle(ctx, hash2d(r, c), cx, cy, cell * 0.52, inkColor)
            } else if (!isDark && luma < 145) {
              if (fillerStyle === 'stars') drawSparkle(ctx, cx, cy, cell * 0.48, '#ffffff')
              else if (fillerStyle === 'lines') {
                const s = cell * 0.48
                ctx.fillStyle = '#ffffff'
                ctx.fillRect(cx - s / 2, cy - s / 2, s, s)
              } else drawWhimsicalDoodle(ctx, hash2d(r + 19, c + 31), cx, cy, cell * 0.48, '#ffffff')
            }
          }
        }
        img = ctx.getImageData(0, 0, sizePx, sizePx)
        decoded = jsQR(img.data, sizePx, sizePx)

        // Final surgical 5-point cross average luma pass if jsQR still needs cleaner contrast
        if (!decoded || decoded.data.toLowerCase() !== encodedUrl.toLowerCase()) {
          const pxData2 = img.data
          const sampleLuma = (sx: number, sy: number) => {
            const x = Math.min(sizePx - 1, Math.max(0, Math.round(sx)))
            const y = Math.min(sizePx - 1, Math.max(0, Math.round(sy)))
            const off = (y * sizePx + x) * 4
            return 0.299 * pxData2[off] + 0.587 * pxData2[off + 1] + 0.114 * pxData2[off + 2]
          }
          const delta = cell * 0.16
          for (let r = 0; r < count; r++) {
            for (let c = 0; c < count; c++) {
              if (isFinderZone(r, c, count)) continue
              const isDark = Boolean(data[r * count + c])
              const cx = margin + (c + 0.5) * cell
              const cy = margin + (r + 0.5) * cell
              const avgLuma =
                (sampleLuma(cx, cy) +
                  sampleLuma(cx - delta, cy - delta) +
                  sampleLuma(cx + delta, cy - delta) +
                  sampleLuma(cx - delta, cy + delta) +
                  sampleLuma(cx + delta, cy + delta)) /
                5
              if (isDark && avgLuma > 135) {
                ctx.save()
                ctx.fillStyle = inkColor
                ctx.beginPath()
                ctx.arc(cx, cy, cell * 0.28, 0, Math.PI * 2)
                ctx.fill()
                ctx.restore()
              } else if (!isDark && avgLuma < 145) {
                const s = cell * 0.54
                ctx.fillStyle = '#ffffff'
                ctx.fillRect(cx - s / 2, cy - s / 2, s, s)
              }
            }
          }
          img = ctx.getImageData(0, 0, sizePx, sizePx)
          decoded = jsQR(img.data, sizePx, sizePx)
        }
      }
      setScanVerified(Boolean(decoded && decoded.data.toLowerCase() === encodedUrl.toLowerCase()))
    },
    [url, message, drawMode, doodleStyle, inkColor, fillerStyle, effectiveDoodleColor, printFriendly],
  )

  const redrawPad = useCallback(() => {
    const pad = drawPadRef.current
    if (!pad) return
    const ctx = pad.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, pad.width, pad.height)
    const allStrokes = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current]
      : strokesRef.current
    if (allStrokes.length === 0) return
    ctx.save()
    ctx.strokeStyle = inkColor
    ctx.fillStyle = inkColor
    ctx.lineWidth = 16
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (const stroke of allStrokes) {
      if (stroke.length === 0) continue
      if (stroke.length === 1) {
        ctx.beginPath()
        ctx.arc(stroke[0].x, stroke[0].y, 8, 0, Math.PI * 2)
        ctx.fill()
        continue
      }
      ctx.beginPath()
      ctx.moveTo(stroke[0].x, stroke[0].y)
      for (let i = 1; i < stroke.length - 1; i++) {
        const mx = (stroke[i].x + stroke[i + 1].x) / 2
        const my = (stroke[i].y + stroke[i + 1].y) / 2
        ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, mx, my)
      }
      const last = stroke[stroke.length - 1]
      ctx.lineTo(last.x, last.y)
      ctx.stroke()
    }
    ctx.restore()
  }, [inkColor])

  useEffect(() => {
    if (drawMode) redrawPad()
  }, [drawMode, drawVersion, inkColor, redrawPad])

  useEffect(() => {
    const canvas = previewCanvasRef.current
    if (!canvas) return
    renderQr(canvas, 760)
  }, [renderQr, drawVersion, fontsLoaded])

  const handleMessageChange = (val: string) => {
    const words = val.trim().split(/\s+/).filter(Boolean)
    if (words.length <= 6 || val.length < message.length) {
      setMessage(val)
    }
  }

  const handlePadPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pad = drawPadRef.current
    if (!pad) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = pad.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * pad.width
    const y = ((e.clientY - rect.top) / rect.height) * pad.height
    drawingActiveRef.current = true
    activeStrokeRef.current = [{ x, y }]
    redrawPad()
    setDrawVersion((v) => v + 1)
  }

  const handlePadPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingActiveRef.current || !activeStrokeRef.current) return
    const pad = drawPadRef.current
    if (!pad) return
    const rect = pad.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * pad.width
    const y = ((e.clientY - rect.top) / rect.height) * pad.height
    const pts = activeStrokeRef.current
    const prev = pts[pts.length - 1]
    if (prev && Math.hypot(x - prev.x, y - prev.y) < 2) return
    pts.push({ x, y })
    redrawPad()
    setDrawVersion((v) => v + 1)
  }

  const finishPadStroke = () => {
    if (activeStrokeRef.current && activeStrokeRef.current.length > 0) {
      strokesRef.current = [...strokesRef.current, activeStrokeRef.current]
      activeStrokeRef.current = null
      drawingActiveRef.current = false
      setStrokeCount(strokesRef.current.length)
      setDrawVersion((v) => v + 1)
    } else {
      drawingActiveRef.current = false
    }
  }

  const undoDrawPad = () => {
    if (strokesRef.current.length === 0) return
    strokesRef.current = strokesRef.current.slice(0, -1)
    setStrokeCount(strokesRef.current.length)
    setDrawVersion((v) => v + 1)
  }

  const clearDrawPad = () => {
    strokesRef.current = []
    activeStrokeRef.current = null
    setStrokeCount(0)
    setDrawVersion((v) => v + 1)
  }

  const handleDownload = () => {
    const canvas = previewCanvasRef.current
    if (!canvas) return
    const a = document.createElement('a')
    if (dlFormat === 'png') {
      a.href = canvas.toDataURL('image/png')
      a.download = 'doodle-qr.png'
    } else {
      const pngUrl = canvas.toDataURL('image/png')
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="760" viewBox="0 0 760 760"><image href="${pngUrl}" width="760" height="760"/></svg>`
      a.href = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
      a.download = 'doodle-qr.svg'
    }
    a.click()
  }

  const handleCopy = async () => {
    const canvas = previewCanvasRef.current
    if (!canvas || !navigator.clipboard?.write) return
    try {
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'))
      if (!blob) return
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard errors
    }
  }

  const handleSaveCode = () => {
    const canvas = previewCanvasRef.current
    if (!canvas) return
    const next: SavedCode = {
      id: `${Date.now()}`,
      url: url.trim() || 'https://idavid.dev',
      message: message.trim() || 'Doodle',
      style: doodleStyle,
      inkColor,
      doodleColor: effectiveDoodleColor,
      dataUrl: canvas.toDataURL('image/png'),
      createdAt: Date.now(),
    }
    const updated = [next, ...savedCodes].slice(0, 12)
    setSavedCodes(updated)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {
      // ignore storage errors
    }
    setShowSaved(true)
  }

  return (
    <div className="dqr-app">
      <header className="dqr-header">
        <div className="dqr-header-left">
          <a href="/" className="dqr-back-pill">← Back</a>
          <div className="dqr-brand">
            <span className="dqr-brand-icon" aria-hidden="true">✦</span>
            <span>DoodleQR</span>
          </div>
        </div>
        <div className="dqr-header-right">
          <button type="button" className="dqr-ghost-btn" onClick={() => setShowHow(true)}>
            ? How it works
          </button>
          <button type="button" className="dqr-codes-btn" onClick={() => setShowSaved(true)}>
            My codes
            {savedCodes.length > 0 && <span className="dqr-codes-count">{savedCodes.length}</span>}
          </button>
        </div>
      </header>

      <main className="dqr-main">
        <section className="dqr-hero">
          <h1>
            Make a{' '}
            <span className="dqr-doodle-word">
              doodle
              <svg viewBox="0 0 140 14" fill="none" aria-hidden="true">
                <path d="M3 10C38 3 92 2 137 8" stroke="#7049D6" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{' '}
            QR code
          </h1>
          <p>Turn a link and a few words into a scannable doodle.</p>
        </section>

        <section className="dqr-card">
          <div className="dqr-controls">
            <div>
              <div className="dqr-field-head">
                <label htmlFor="dqr-url" className="dqr-label">Destination link</label>
              </div>
              <div className="dqr-input-box">
                <span aria-hidden="true">🔗</span>
                <input
                  id="dqr-url"
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div>
              <div className="dqr-field-head">
                <label htmlFor="dqr-msg" className="dqr-label">
                  {drawMode ? 'Your drawing' : 'Your message'}
                </label>
                <button
                  type="button"
                  className="dqr-inline-link"
                  onClick={() => setDrawMode((v) => !v)}
                >
                  {drawMode ? 'T Type instead' : '✎ Draw instead'}
                </button>
              </div>

              {drawMode ? (
                <div className="dqr-draw-wrap">
                  <canvas
                    ref={drawPadRef}
                    width={1000}
                    height={315}
                    className="dqr-draw-canvas"
                    onPointerDown={handlePadPointerDown}
                    onPointerMove={handlePadPointerMove}
                    onPointerUp={finishPadStroke}
                    onPointerCancel={finishPadStroke}
                  />
                  <div className="dqr-draw-bar">
                    <span>Draw in this box</span>
                    <div className="dqr-draw-actions">
                      <button type="button" onClick={undoDrawPad} disabled={strokeCount === 0}>
                        Undo
                      </button>
                      <button type="button" onClick={clearDrawPad} disabled={strokeCount === 0}>
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="dqr-msg-box">
                  <textarea
                    id="dqr-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => handleMessageChange(e.target.value)}
                    placeholder="Hello there!"
                  />
                  <div className="dqr-msg-foot">
                    <button
                      type="button"
                      className="dqr-idea-btn"
                      onClick={() => {
                        const next = IDEAS[(IDEAS.indexOf(message) + 1) % IDEAS.length]
                        setMessage(next)
                      }}
                    >
                      ⇄ Try an idea
                    </button>
                    <span>{wordCount} / 6 words</span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="dqr-field-head">
                <span className="dqr-label">Doodle style</span>
              </div>
              <div className="dqr-style-grid">
                {(
                  [
                    ['plain', 'Aa', 'Plain'],
                    ['happy', '☺', 'Happy'],
                    ['love', '♡', 'Love'],
                    ['stars', '✦', 'Stars'],
                    ['bolt', '⚡', 'Bolt'],
                  ] as const
                ).map(([key, icon, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`dqr-style-btn${doodleStyle === key ? ' is-active' : ''}`}
                    onClick={() => setDoodleStyle(key)}
                  >
                    <span style={{ fontSize: 17 }}>{icon}</span>
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="dqr-field-head">
                <span className="dqr-label">Ink color</span>
                <span className="dqr-hex">{inkColor.toUpperCase()}</span>
              </div>
              <div className="dqr-swatches">
                {INK_PRESETS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Select ink color ${hex}`}
                    className={`dqr-swatch${inkColor.toLowerCase() === hex.toLowerCase() ? ' is-active' : ''}`}
                    style={{ background: hex }}
                    onClick={() => setInkColor(hex)}
                  />
                ))}
                <label className="dqr-swatch-picker" title="Custom ink color">
                  <span>+</span>
                  <input
                    type="color"
                    value={inkColor}
                    onChange={(e) => setInkColor(e.target.value)}
                  />
                </label>
              </div>
            </div>

            {!printFriendly && (
              <>
                <div className="dqr-inline-row">
                  <span className="dqr-label">Filler style</span>
                  <div className="dqr-seg">
                    {(['stars', 'lines', 'doodles'] as const).map((fs) => (
                      <button
                        key={fs}
                        type="button"
                        className={fillerStyle === fs ? 'is-active' : ''}
                        onClick={() => setFillerStyle(fs)}
                      >
                        {fs === 'stars' ? '✦ Stars' : fs === 'lines' ? '⫽ Lines' : '♥ Doodles'}
                      </button>
                    ))}
                  </div>
                </div>

                {fillerStyle !== 'lines' && (
                  <div className="dqr-inline-row">
                    <span className="dqr-label">
                      {fillerStyle === 'stars' ? 'Star color' : 'Doodle color'}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {customDoodleColor && (
                        <button
                          type="button"
                          className="dqr-inline-link"
                          onClick={() => setCustomDoodleColor(false)}
                        >
                          Reset
                        </button>
                      )}
                      <label className="dqr-swatch-picker" style={{ background: effectiveDoodleColor }}>
                        <input
                          type="color"
                          value={effectiveDoodleColor}
                          onChange={(e) => {
                            setDoodleColor(e.target.value)
                            setCustomDoodleColor(true)
                          }}
                        />
                      </label>
                      <span className="dqr-hex">{effectiveDoodleColor.toUpperCase()}</span>
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="dqr-inline-row">
              <span className="dqr-label">Print-friendly mode</span>
              <button
                type="button"
                role="switch"
                aria-checked={printFriendly}
                className={`dqr-switch${printFriendly ? ' is-on' : ''}`}
                onClick={() => setPrintFriendly((v) => !v)}
              >
                <span />
              </button>
            </div>
          </div>

          <div className="dqr-preview-pane">
            <div className="dqr-preview-top">
              <span className={`dqr-verified-pill${scanVerified ? '' : ' is-warn'}`}>
                {scanVerified ? '✓ Scan verified' : '⚠ Low contrast - try Print-friendly'}
              </span>
              <div className="dqr-preview-tools">
                <button
                  type="button"
                  className="dqr-tool-icon"
                  title="Save to My codes"
                  aria-label="Save to My codes"
                  onClick={handleSaveCode}
                >
                  🔖
                </button>
                <button
                  type="button"
                  className="dqr-tool-icon"
                  title="Fullscreen preview"
                  aria-label="Fullscreen preview"
                  onClick={() => setFullscreen(true)}
                >
                  ⛶
                </button>
              </div>
            </div>

            <div className="dqr-canvas-card">
              <canvas ref={previewCanvasRef} />
            </div>

            <div className="dqr-preview-actions">
              <div className="dqr-dl-group">
                <button type="button" className="dqr-dl-btn" onClick={handleDownload}>
                  ⬇ Download {dlFormat.toUpperCase()}
                </button>
                <button
                  type="button"
                  className="dqr-dl-fmt"
                  aria-label="Switch download format"
                  onClick={() => setDlFormat((f) => (f === 'png' ? 'svg' : 'png'))}
                >
                  ▾
                </button>
              </div>
              <button type="button" className="dqr-copy-btn" onClick={handleCopy}>
                {copied ? '✓ Copied!' : '⧉ Copy'}
              </button>
            </div>
          </div>
        </section>

        <p className="dqr-foot">🔒 Made in your browser. Your links and doodles stay on your device.</p>
      </main>

      {showHow && (
        <div className="dqr-backdrop" onClick={() => setShowHow(false)}>
          <div className="dqr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dqr-modal-head">
              <h2>How DoodleQR works</h2>
              <button type="button" className="dqr-tool-icon" onClick={() => setShowHow(false)}>✕</button>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#554f6b', margin: 0 }}>
              DoodleQR encodes your destination link into the cleanest, sparsest QR matrix (Level L with optimal mask selection across all 8 masks), renders playful silhouettes (or organic dashes and sparkles) on dark modules with light-tinted cutouts inside overlapping strokes, and runs a live <strong>jsQR decoder check</strong> on the rendered pixels so you always see <strong>Scan verified</strong>.
            </p>
          </div>
        </div>
      )}

      {showSaved && (
        <div className="dqr-backdrop" onClick={() => setShowSaved(false)}>
          <div className="dqr-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dqr-modal-head">
              <h2>My saved codes</h2>
              <button type="button" className="dqr-tool-icon" onClick={() => setShowSaved(false)}>✕</button>
            </div>
            {savedCodes.length ? (
              <div className="dqr-saved-list">
                {savedCodes.map((item) => (
                  <div key={item.id} className="dqr-saved-item">
                    <img src={item.dataUrl} alt={item.message} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <strong style={{ display: 'block', fontSize: 13 }}>{item.message}</strong>
                      <small style={{ display: 'block', fontSize: 11.5, color: '#7c7691', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.url}</small>
                    </div>
                    <button
                      type="button"
                      className="dqr-codes-btn"
                      onClick={() => {
                        setUrl(item.url)
                        setMessage(item.message)
                        setDoodleStyle(item.style)
                        setInkColor(item.inkColor)
                        setDoodleColor(item.doodleColor)
                        setShowSaved(false)
                      }}
                    >
                      Load
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: '#7c7691', margin: 0 }}>
                No saved doodle QR codes yet. Click the bookmark icon on the preview to save one locally.
              </p>
            )}
          </div>
        </div>
      )}

      {fullscreen && previewCanvasRef.current && (
        <div className="dqr-backdrop" onClick={() => setFullscreen(false)}>
          <div className="dqr-modal" style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div className="dqr-modal-head">
              <h2>Scan preview</h2>
              <button type="button" className="dqr-tool-icon" onClick={() => setFullscreen(false)}>✕</button>
            </div>
            <img
              src={previewCanvasRef.current.toDataURL('image/png')}
              alt="Doodle QR fullscreen preview"
              style={{ width: 'min(100%, 360px)', borderRadius: 16, border: '1px solid #ebe7f5' }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
