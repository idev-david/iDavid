import { MAIN_START_INDEX, TIMED_PARAGRAPHS, type TimedWord } from './story-timings'

export const STORY_WIDTH = 2048
export const STORY_HEIGHT = 1440

const AUDIO_SRC = '/audio/a-little-about-me.mp3'
const TOTAL_DURATION = 124.9
const SPEEDS = [1, 1.25, 1.5, 2] as const
const SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif'

// Real RMS waveform envelope extracted directly from A LITTLE ABOUT ME.MP3
const WAVEFORM_BARS = [
  0.651, 0.658, 0.628, 0.491, 0.685, 0.461, 0.52, 0.511, 0.499, 0.556, 0.449, 0.586,
  0.507, 0.49, 0.502, 0.496, 0.497, 0.436, 0.532, 0.602, 1.0, 0.518, 0.536, 0.513,
  0.46, 0.571, 0.568, 0.452, 0.475, 0.546, 0.526, 0.441, 0.474, 0.425, 0.544, 0.485,
  0.519, 0.502, 0.381, 0.56, 0.447, 0.485, 0.529, 0.461, 0.514, 0.456, 0.504, 0.479,
  0.49, 0.468, 0.481, 0.526, 0.459, 0.5, 0.501, 0.505, 0.459, 0.495, 0.442, 0.498,
  0.485, 0.453, 0.524, 0.396, 0.558, 0.601, 0.495, 0.532, 0.536, 0.478, 0.617, 0.563,
  0.59, 0.585, 0.509, 0.475, 0.679, 0.498, 0.573, 0.618, 0.586, 0.533, 0.611, 0.48,
  0.47, 0.543, 0.524, 0.459,
]

type LayoutWord = TimedWord & { x: number; y: number }
type LayoutParagraph = {
  id: number
  start: number
  end: number
  top: number
  bottom: number
  centerY: number
  words: LayoutWord[]
}

function formatClock(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

// Hitboxes in 2048 x 1440 canvas coordinates
const HIT = {
  playCx: 176,
  playCy: 768,
  playR: 54,
  waveX0: 244,
  waveX1: 908,
  waveY0: 702,
  waveY1: 834,
  speedX0: 804,
  speedX1: 908,
  speedY0: 822,
  speedY1: 896,
  noteLinkX0: 190,
  noteLinkX1: 520,
  noteLinkY0: 654,
  noteLinkY1: 698,
  dockY0: 1160,
  dockY1: 1330,
  nowX0: 1456,
  nowX1: 1624,
  nowY0: 1280,
  nowY1: 1364,
  playPillX0: 1402,
  playPillX1: 1570,
  floatFsIdleCx: 1628,
  floatFsRightCx: 1880,
  floatFsCy: 1322,
  floatFsR: 42,
  rightX0: 1030,
  rightX1: 2048,
}

const DOCK_ITEMS = [
  { id: 'cv', label: 'My Resume', cx: 214 },
  { id: 'whatsapp', label: 'WhatsApp', cx: 414 },
  { id: 'mail', label: 'Mail', cx: 614 },
  { id: 'work', label: 'My Works', cx: 814 },
] as const

const LYRICS_X = 1130
const LYRICS_MAX_W = 790
const LYRICS_FONT = `520 42px ${SANS}`
const LYRICS_LINE_H = 58
const LYRICS_GAP = 62
const LYRICS_FOCUS_Y = 540

export type StoryLiveScreen = {
  canvas: HTMLCanvasElement
  tick: () => boolean
  getVersion: () => number
  isInteractiveAt: (x: number, y: number) => boolean
  startScrub: (x: number, y: number) => boolean
  moveScrub: (x: number) => void
  endScrub: () => void
  handleTap: (x: number, y: number) => boolean
  handleWheel: (x: number, y: number, deltaY: number) => boolean
  setDark: (dark: boolean) => void
  setOpen: (open: boolean) => void
  setFullscreen: (fs: boolean) => void
  setAvatar: (img: HTMLImageElement | null) => void
  dispose: () => void
}

export function createStoryLiveScreen(onContact?: () => void, onToggleFullscreen?: () => void): StoryLiveScreen {
  const canvas = document.createElement('canvas')
  canvas.width = STORY_WIDTH
  canvas.height = STORY_HEIGHT
  const ctx = canvas.getContext('2d')!

  // Pre-compute wrapped word layout once for ultra-fast 60fps redraws
  ctx.font = LYRICS_FONT
  const spaceW = ctx.measureText(' ').width
  const layout: LayoutParagraph[] = []
  let cursorY = 0
  for (const p of TIMED_PARAGRAPHS) {
    const words: LayoutWord[] = []
    let lineX = 0
    let lineY = cursorY
    for (const w of p.words) {
      const ww = ctx.measureText(w.text).width
      if (lineX > 0 && lineX + ww > LYRICS_MAX_W) {
        lineX = 0
        lineY += LYRICS_LINE_H
      }
      words.push({ ...w, x: LYRICS_X + lineX, y: lineY })
      lineX += ww + spaceW
    }
    const top = cursorY - 40
    const bottom = lineY + 18
    layout.push({
      id: p.id,
      start: p.start,
      end: p.end,
      top,
      bottom,
      centerY: (top + bottom) / 2,
      words,
    })
    cursorY = lineY + LYRICS_LINE_H + LYRICS_GAP
  }
  const minScrollY = -LYRICS_FOCUS_Y + 40
  const maxScrollY = Math.max(0, (layout[layout.length - 1]?.bottom ?? 0) - 240)

  const audio = new Audio(AUDIO_SRC)
  audio.preload = 'auto'
  audio.muted = false
  audio.volume = 1

  // Reading starts on "I’m a software engineer..." (index MAIN_START_INDEX) before audio plays
  const LYRICS_READING_TOP_Y = 210

  const MIN_LEAD_BUFFER_SEC = 1.5
  let dark = false
  let fullscreen = false
  let playing = false
  let loading = false
  let rebuffering = false
  let spinnerAngle = 0
  let speedIndex = 0
  let currentTime = 0
  let duration = TOTAL_DURATION
  let avatar: HTMLImageElement | null = null
  // Start centered cleanly on "I’m a software engineer..." with no "Now" pill
  const idleScrollY = Math.max(minScrollY, Math.min(maxScrollY, (layout[MAIN_START_INDEX]?.top ?? 0) - LYRICS_READING_TOP_Y))
  let scrollY = idleScrollY
  let targetScrollY = scrollY
  let userScrolled = false
  let playPillScale = 1
  let floatFsSlide = 0
  let scrollTravel = 0
  let lastWheelAt = -Infinity
  let dirty = true
  let version = 0
  let lastDrawTime = -1
  let lastRaf = performance.now()
  let lastTickAt = -Infinity
  let lastActiveIdx = MAIN_START_INDEX
  let lastClockSec = Math.floor(Date.now() / 1000)
  let lastShimmerAt = -Infinity

  function formatDigitalClock(nowMs: number, timeZone?: string) {
    const opts: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      ...(timeZone ? { timeZone } : {}),
    }
    const parts = new Intl.DateTimeFormat('en-US', opts).formatToParts(nowMs)
    const h = parts.find(p => p.type === 'hour')?.value ?? '12'
    const m = parts.find(p => p.type === 'minute')?.value ?? '00'
    const s = parts.find(p => p.type === 'second')?.value ?? '00'
    const period = (parts.find(p => p.type === 'dayPeriod')?.value ?? '').toUpperCase()
    const zone =
      new Intl.DateTimeFormat('en-US', {
        timeZoneName: 'short',
        ...(timeZone ? { timeZone } : {}),
      })
        .formatToParts(nowMs)
        .find(p => p.type === 'timeZoneName')?.value ?? ''
    return { clock: `${h}:${m}:${s}`, period, zone }
  }

  function getBufferedAhead(): number {
    const t = audio.currentTime || 0
    for (let i = 0; i < audio.buffered.length; i++) {
      const start = audio.buffered.start(i)
      const end = audio.buffered.end(i)
      if (t >= start - 0.05 && t <= end + 0.05) {
        return Math.max(0, end - t)
      }
    }
    return 0
  }

  function hasEnoughLeadBuffer(minSec = MIN_LEAD_BUFFER_SEC): boolean {
    if (audio.readyState >= 4) return true
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : TOTAL_DURATION
    const remaining = Math.max(0, dur - (audio.currentTime || 0))
    const required = Math.min(minSec, Math.max(0.25, remaining))
    return audio.readyState >= 3 && getBufferedAhead() >= required
  }

  function tryResumeFromRebuffer() {
    if (!rebuffering) return
    if (!hasEnoughLeadBuffer(MIN_LEAD_BUFFER_SEC)) return
    rebuffering = false
    void audio.play()
      .then(() => {
        playing = true
        loading = false
        dirty = true
      })
      .catch(() => {
        playing = false
        loading = false
        dirty = true
      })
  }

  function startOrBufferPlay() {
    if (hasEnoughLeadBuffer(MIN_LEAD_BUFFER_SEC)) {
      rebuffering = false
      loading = false
      void audio.play()
        .then(() => {
          playing = true
          loading = false
          dirty = true
        })
        .catch(() => {
          playing = false
          loading = false
          dirty = true
        })
      return
    }
    loading = true
    rebuffering = true
    if (!audio.paused) audio.pause()
    // Nudge browser to fetch from current position
    audio.load()
    dirty = true
  }

  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      duration = audio.duration
      dirty = true
    }
  })
  audio.addEventListener('play', () => {
    if (!hasEnoughLeadBuffer(0.35)) {
      loading = true
      rebuffering = true
      audio.pause()
      dirty = true
      return
    }
    playing = true
    loading = false
    userScrolled = false
    dirty = true
  })
  audio.addEventListener('playing', () => {
    playing = true
    loading = false
    rebuffering = false
    dirty = true
  })
  audio.addEventListener('waiting', () => {
    if (!audio.paused || rebuffering) {
      loading = true
      rebuffering = true
      if (!audio.paused) audio.pause()
      dirty = true
    }
  })
  audio.addEventListener('stalled', () => {
    if ((!audio.paused || rebuffering) && !hasEnoughLeadBuffer(0.35)) {
      loading = true
      rebuffering = true
      if (!audio.paused) audio.pause()
      dirty = true
    }
  })
  audio.addEventListener('progress', tryResumeFromRebuffer)
  audio.addEventListener('canplay', () => {
    tryResumeFromRebuffer()
    if (loading && !rebuffering && hasEnoughLeadBuffer(0.5)) {
      loading = false
      dirty = true
    }
  })
  audio.addEventListener('canplaythrough', tryResumeFromRebuffer)
  audio.addEventListener('pause', () => {
    playing = false
    if (!rebuffering) loading = false
    dirty = true
  })
  audio.addEventListener('error', () => {
    playing = false
    loading = false
    rebuffering = false
    dirty = true
  })
  audio.addEventListener('seeked', () => {
    currentTime = audio.currentTime
    const idx = getActiveIndex(currentTime)
    lastActiveIdx = idx
    if (!userScrolled) focusTime(currentTime)
    if (rebuffering) tryResumeFromRebuffer()
    dirty = true
  })
  audio.addEventListener('ended', () => {
    playing = false
    loading = false
    rebuffering = false
    userScrolled = false
    dirty = true
  })

  function getActiveIndex(t: number) {
    for (let i = 0; i < layout.length; i++) {
      if (t < layout[i].end) return i
    }
    return layout.length - 1
  }

  function getFocusIndex() {
    if (!playing && currentTime === 0) return MAIN_START_INDEX
    return getActiveIndex(currentTime)
  }

  function getWordYAtTime(t: number): number | null {
    const idx = getActiveIndex(t)
    const p = layout[idx]
    if (!p || !p.words.length) return null
    for (let i = 0; i < p.words.length; i++) {
      const w = p.words[i]
      if (t <= w.end) return w.y
    }
    return p.words[p.words.length - 1].y
  }

  function focusTime(t: number) {
    if (!playing && t === 0) {
      focusParagraph(MAIN_START_INDEX)
      return
    }
    const wordY = getWordYAtTime(t)
    if (wordY !== null) {
      targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, wordY - LYRICS_FOCUS_Y))
    } else {
      focusParagraph(getActiveIndex(t))
    }
  }

  function focusParagraph(index: number) {
    const p = layout[index]
    if (!p) return
    if (!playing && currentTime === 0 && index === MAIN_START_INDEX) {
      targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, p.top - LYRICS_READING_TOP_Y))
      return
    }
    targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, (p.words[0]?.y ?? p.centerY) - LYRICS_FOCUS_Y))
  }

  function draw() {
    const W = STORY_WIDTH
    const H = STORY_HEIGHT
    const bg = dark ? '#141413' : '#ffffff'
    const bgTransparent = dark ? 'rgba(20,20,19,0)' : 'rgba(255,255,255,0)'
    const ink = dark ? '#f5f5f7' : '#1d1d1f'
    const muted = dark ? '#a1a1a6' : '#8e8e93'
    const dimBar = dark ? 'rgba(245,245,247,0.20)' : 'rgba(29,29,31,0.18)'
    const seam = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)'
    const pillBg = dark ? '#232325' : '#f5f5f7'
    const pillBorder = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'

    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)

    // Subtle vertical hinge crease
    const crease = ctx.createLinearGradient(W / 2 - 2, 0, W / 2 + 2, 0)
    crease.addColorStop(0, 'rgba(0,0,0,0)')
    crease.addColorStop(0.5, seam)
    crease.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = crease
    ctx.fillRect(W / 2 - 2, 140, 4, H - 280)

    // ---------------- RIGHT PANE: HIGH-END LYRICS CAPTIONS ----------------
    const isIdle = !playing && !rebuffering && currentTime === 0
    const isHighlighterActive = playing && !loading && !rebuffering && audio.readyState >= 3
    const activeIdx = isIdle ? MAIN_START_INDEX : getActiveIndex(currentTime)

    ctx.save()
    ctx.beginPath()
    ctx.rect(W / 2 + 2, 0, W / 2 - 2, H)
    ctx.clip()

    ctx.font = LYRICS_FONT
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'

    for (let i = 0; i < layout.length; i++) {
      const p = layout[i]
      const screenTop = p.top - scrollY
      const screenBottom = p.bottom - scrollY
      if (screenBottom < -60 || screenTop > H + 60) continue

      const dist = Math.abs(i - activeIdx)
      const isActive = i === activeIdx
      // - When paused, buffering, or idle (!isHighlighterActive): all text stays full ink without advancing highlight.
      // - When actively playing with buffered audio: past paragraphs & spoken words remain full ink, upcoming text is dimmed.
      const baseAlpha = !isHighlighterActive ? 1 : i <= activeIdx ? 1 : dist === 1 ? 0.34 : 0.18

      for (const w of p.words) {
        const wy = w.y - scrollY
        if (wy < -60 || wy > H + 60) continue

        if (isActive && isHighlighterActive) {
          if (currentTime >= w.start && currentTime < w.end) {
            ctx.font = `620 42px ${SANS}`
            const wordW = Math.max(12, ctx.measureText(w.text).width)
            const progress = Math.max(0, Math.min(1, (currentTime - w.start) / Math.max(0.06, w.end - w.start)))
            const dimInk = dark ? 'rgba(245,245,247,0.34)' : 'rgba(29,29,31,0.34)'
            const lead = Math.max(0, Math.min(1, progress - 0.16))
            const trail = Math.max(lead + 0.001, Math.min(1, progress + 0.16))
            const grad = ctx.createLinearGradient(w.x, 0, w.x + wordW, 0)
            grad.addColorStop(0, ink)
            grad.addColorStop(lead, ink)
            grad.addColorStop(trail, dimInk)
            grad.addColorStop(1, dimInk)
            ctx.fillStyle = grad
            ctx.globalAlpha = 1
          } else if (currentTime >= w.end) {
            ctx.fillStyle = ink
            ctx.globalAlpha = 1
            ctx.font = LYRICS_FONT
          } else {
            ctx.fillStyle = ink
            ctx.globalAlpha = 0.34
            ctx.font = LYRICS_FONT
          }
        } else {
          ctx.fillStyle = ink
          ctx.globalAlpha = baseAlpha
          ctx.font = LYRICS_FONT
        }
        ctx.fillText(w.text, w.x, wy)
      }
    }
    ctx.globalAlpha = 1

    // Top & bottom opaque fade masks (Apple Music lyrics look)
    const topFade = ctx.createLinearGradient(0, 0, 0, 245)
    topFade.addColorStop(0, bg)
    topFade.addColorStop(0.58, bg)
    topFade.addColorStop(1, bgTransparent)
    ctx.fillStyle = topFade
    ctx.fillRect(W / 2 + 2, 0, W / 2 - 2, 245)

    const botFade = ctx.createLinearGradient(0, H - 360, 0, H)
    botFade.addColorStop(0, bgTransparent)
    botFade.addColorStop(0.65, bg)
    botFade.addColorStop(1, bg)
    ctx.fillStyle = botFade
    ctx.fillRect(W / 2 + 2, H - 360, W / 2 - 2, 360)

    // Bottom-right floating pill:
    // - While reading (idle): "▶ Play" pill that shrinks out while scrolling and returns 100ms after scroll stops
    // - While listening: "← Now" pill when the user scrolls away from active lyrics
    if (isIdle && playPillScale > 0.03) {
      const pw = HIT.playPillX1 - HIT.playPillX0
      const ph = HIT.nowY1 - HIT.nowY0
      const cx = HIT.playPillX0 + pw / 2
      const cy = HIT.nowY0 + ph / 2
      ctx.save()
      ctx.globalAlpha = playPillScale
      ctx.translate(cx, cy)
      ctx.scale(playPillScale, playPillScale)
      ctx.translate(-cx, -cy)
      ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.22)'
      ctx.shadowBlur = 24
      ctx.shadowOffsetY = 8
      ctx.fillStyle = ink
      ctx.beginPath()
      ctx.roundRect(HIT.playPillX0, HIT.nowY0, pw, ph, ph / 2)
      ctx.fill()
      ctx.restore()

      ctx.save()
      ctx.globalAlpha = playPillScale
      ctx.translate(cx, cy)
      ctx.scale(playPillScale, playPillScale)
      ctx.translate(-cx, -cy)
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.moveTo(HIT.playPillX0 + 38, cy - 11)
      ctx.lineTo(HIT.playPillX0 + 55, cy)
      ctx.lineTo(HIT.playPillX0 + 38, cy + 11)
      ctx.closePath()
      ctx.fill()

      ctx.font = `600 28px ${SANS}`
      ctx.fillText('Play', HIT.playPillX0 + 72, HIT.nowY0 + 52)
      ctx.restore()
    } else if (!isIdle && userScrolled) {
      const pw = HIT.nowX1 - HIT.nowX0
      const ph = HIT.nowY1 - HIT.nowY0
      ctx.save()
      ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.22)'
      ctx.shadowBlur = 24
      ctx.shadowOffsetY = 8
      ctx.fillStyle = ink
      ctx.beginPath()
      ctx.roundRect(HIT.nowX0, HIT.nowY0, pw, ph, ph / 2)
      ctx.fill()
      ctx.restore()

      // Point ↑ if user scrolled below the active line, or ↓ if above it
      const activeWordY = getWordYAtTime(currentTime)
      const activeFocusY = activeWordY !== null
        ? Math.max(minScrollY, Math.min(maxScrollY, activeWordY - LYRICS_FOCUS_Y))
        : Math.max(minScrollY, Math.min(maxScrollY, (layout[activeIdx]?.centerY ?? 0) - LYRICS_FOCUS_Y))
      const pointUp = scrollY > activeFocusY

      ctx.strokeStyle = bg
      ctx.lineWidth = 3.6
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      const ix = HIT.nowX0 + 46
      const iy = HIT.nowY0 + ph / 2
      ctx.beginPath()
      ctx.moveTo(ix, iy - 10)
      ctx.lineTo(ix, iy + 10)
      if (pointUp) {
        ctx.moveTo(ix - 8, iy - 2)
        ctx.lineTo(ix, iy - 10)
        ctx.lineTo(ix + 8, iy - 2)
      } else {
        ctx.moveTo(ix - 8, iy + 2)
        ctx.lineTo(ix, iy + 10)
        ctx.lineTo(ix + 8, iy + 2)
      }
      ctx.stroke()

      ctx.fillStyle = bg
      ctx.font = `600 28px ${SANS}`
      ctx.fillText('Now', HIT.nowX0 + 74, HIT.nowY0 + 52)
    }

    // Floating fullscreen icon beside Play (center when not playing, slides smoothly right when playing)
    const floatFsScale = playing ? 1 : (isIdle ? playPillScale : 1)
    if (floatFsScale > 0.03) {
      const fCx = HIT.floatFsIdleCx + (HIT.floatFsRightCx - HIT.floatFsIdleCx) * floatFsSlide
      const fCy = HIT.floatFsCy
      ctx.save()
      ctx.globalAlpha = floatFsScale
      ctx.translate(fCx, fCy)
      ctx.scale(floatFsScale, floatFsScale)
      ctx.translate(-fCx, -fCy)
      ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.18)'
      ctx.shadowBlur = 22
      ctx.shadowOffsetY = 8
      ctx.fillStyle = pillBg
      ctx.strokeStyle = pillBorder
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.arc(fCx, fCy, HIT.floatFsR, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      ctx.restore()

      ctx.save()
      ctx.globalAlpha = floatFsScale
      ctx.translate(fCx, fCy)
      ctx.scale(floatFsScale, floatFsScale)
      ctx.translate(-fCx, -fCy)
      ctx.strokeStyle = ink
      ctx.lineWidth = 3.6
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      if (fullscreen) {
        ctx.moveTo(fCx - 14, fCy - 5); ctx.lineTo(fCx - 5, fCy - 5); ctx.lineTo(fCx - 5, fCy - 14)
        ctx.moveTo(fCx + 14, fCy - 5); ctx.lineTo(fCx + 5, fCy - 5); ctx.lineTo(fCx + 5, fCy - 14)
        ctx.moveTo(fCx - 14, fCy + 5); ctx.lineTo(fCx - 5, fCy + 5); ctx.lineTo(fCx - 5, fCy + 14)
        ctx.moveTo(fCx + 14, fCy + 5); ctx.lineTo(fCx + 5, fCy + 5); ctx.lineTo(fCx + 5, fCy + 14)
      } else {
        ctx.moveTo(fCx - 14, fCy - 5); ctx.lineTo(fCx - 14, fCy - 14); ctx.lineTo(fCx - 5, fCy - 14)
        ctx.moveTo(fCx + 5, fCy - 14); ctx.lineTo(fCx + 14, fCy - 14); ctx.lineTo(fCx + 14, fCy - 5)
        ctx.moveTo(fCx - 14, fCy + 5); ctx.lineTo(fCx - 14, fCy + 14); ctx.lineTo(fCx - 5, fCy + 14)
        ctx.moveTo(fCx + 5, fCy + 14); ctx.lineTo(fCx + 14, fCy + 14); ctx.lineTo(fCx + 14, fCy + 5)
      }
      ctx.stroke()
      ctx.restore()
    }

    ctx.restore()

    // ---------------- LEFT PANE: AUDIO CONTROLLER ----------------
    const leftX = 128

    // Minimalist dual digital clock (Yours vs Mine) with live seconds, centered in left pane
    const clockNow = Date.now()
    const yoursClock = formatDigitalClock(clockNow)
    const mineClock = formatDigitalClock(clockNow, 'Africa/Lagos')
    const sameTimeZone = yoursClock.clock === mineClock.clock && yoursClock.period === mineClock.period
    const paneCenterX = 512
    const clockTopY = 148

    const drawClockCol = (
      centerX: number,
      label: string,
      data: { clock: string; period: string; zone: string },
    ) => {
      ctx.textAlign = 'center'
      ctx.fillStyle = muted
      ctx.font = `600 17px ${SANS}`
      ctx.fillText(label, centerX, clockTopY + 18)

      ctx.font = `650 44px ui-monospace, SFMono-Regular, Menlo, monospace`
      const cw = ctx.measureText(data.clock).width
      ctx.font = `600 18px ${SANS}`
      const pw = data.period ? ctx.measureText(data.period).width + 8 : 0
      const startX = centerX - (cw + pw) / 2

      ctx.textAlign = 'left'
      ctx.fillStyle = ink
      ctx.font = `650 44px ui-monospace, SFMono-Regular, Menlo, monospace`
      ctx.fillText(data.clock, startX, clockTopY + 70)

      if (data.period) {
        ctx.fillStyle = muted
        ctx.font = `600 18px ${SANS}`
        ctx.fillText(data.period, startX + cw + 8, clockTopY + 70)
      }
    }

    const drawTimezoneLimitLine = (lineY: number) => {
      const text = 'Timezone is not a limit for me.'
      ctx.textAlign = 'center'
      ctx.font = `600 20px ${SANS}`
      const textW = ctx.measureText(text).width
      const sweepSpan = textW * 2.2
      const phase = ((performance.now() / 3600) % 1 + 1) % 1
      const gradStart = paneCenterX - textW * 1.1 + phase * sweepSpan - textW * 0.6
      const grad = ctx.createLinearGradient(gradStart, 0, gradStart + textW * 1.2, 0)
      if (dark) {
        grad.addColorStop(0, '#a1a1aa')
        grad.addColorStop(0.28, '#60a5fa')
        grad.addColorStop(0.5, '#34d399')
        grad.addColorStop(0.72, '#a78bfa')
        grad.addColorStop(1, '#a1a1aa')
      } else {
        grad.addColorStop(0, '#4b5563')
        grad.addColorStop(0.28, '#0a84ff')
        grad.addColorStop(0.5, '#1c7c6c')
        grad.addColorStop(0.72, '#6366f1')
        grad.addColorStop(1, '#4b5563')
      }
      ctx.fillStyle = grad
      ctx.fillText(text, paneCenterX, lineY)
      ctx.textAlign = 'left'
    }

    if (sameTimeZone) {
      drawClockCol(paneCenterX, `SAME TIME ZONE · ${mineClock.zone || 'WAT'}`, mineClock)
      ctx.textAlign = 'center'
      ctx.fillStyle = muted
      ctx.font = `450 18px ${SANS}`
      ctx.fillText('You and I share the same time zone.', paneCenterX, clockTopY + 112)
      drawTimezoneLimitLine(clockTopY + 142)
    } else {
      drawClockCol(paneCenterX - 160, `YOURS${yoursClock.zone ? ` · ${yoursClock.zone}` : ''}`, yoursClock)

      // Subtle vertical divider
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.12)' : 'rgba(29,29,31,0.12)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(paneCenterX, clockTopY + 6)
      ctx.lineTo(paneCenterX, clockTopY + 78)
      ctx.stroke()

      drawClockCol(paneCenterX + 160, `MINE · ${mineClock.zone || 'WAT'}`, mineClock)

      // Centered animated gradient availability note
      drawTimezoneLimitLine(clockTopY + 116)
    }

    // Subtle horizontal rule separating clock block from title
    const ruleY = sameTimeZone ? clockTopY + 172 : clockTopY + 146
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(29,29,31,0.08)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(paneCenterX - 280, ruleY)
    ctx.lineTo(paneCenterX + 280, ruleY)
    ctx.stroke()

    // Title
    ctx.fillStyle = ink
    ctx.font = `680 82px ${SANS}`
    ctx.fillText('A little About Me', leftX, 546)

    // Handwritten note + curved arrow
    ctx.strokeStyle = muted
    ctx.lineWidth = 2.8
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(leftX + 54, 626)
    ctx.quadraticCurveTo(leftX + 18, 624, leftX + 10, 662)
    ctx.moveTo(leftX + 10, 662)
    ctx.lineTo(leftX + 4, 646)
    ctx.moveTo(leftX + 10, 662)
    ctx.lineTo(leftX + 24, 654)
    ctx.stroke()

    ctx.fillStyle = muted
    ctx.font = `italic 400 26px Georgia, serif`
    ctx.fillText('you’re now listening to ', leftX + 68, 642)
    const notePrefixW = ctx.measureText('you’re now listening to ').width
    ctx.fillStyle = ink
    ctx.font = `700 26px Georgia, serif`
    ctx.fillText('A Little About Me', leftX + 68 + notePrefixW, 642)

    ctx.fillStyle = muted
    ctx.font = `italic 400 25px Georgia, serif`
    const subNote = 'let me know what you think'
    ctx.fillText(subNote, leftX + 68, 678)
    const subNoteW = ctx.measureText(subNote).width
    ctx.strokeStyle = muted
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(leftX + 68, 684)
    ctx.lineTo(leftX + 68 + subNoteW, 684)
    ctx.stroke()

    // Play / Pause circle button
    ctx.save()
    ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.16)'
    ctx.shadowBlur = 22
    ctx.shadowOffsetY = 8
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.arc(HIT.playCx, HIT.playCy, 46, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    ctx.fillStyle = bg
    if (loading) {
      ctx.save()
      ctx.lineWidth = 5
      ctx.lineCap = 'round'
      ctx.strokeStyle = dark ? 'rgba(20,20,19,0.22)' : 'rgba(255,255,255,0.24)'
      ctx.beginPath()
      ctx.arc(HIT.playCx, HIT.playCy, 18, 0, Math.PI * 2)
      ctx.stroke()
      ctx.strokeStyle = bg
      ctx.beginPath()
      ctx.arc(HIT.playCx, HIT.playCy, 18, spinnerAngle, spinnerAngle + Math.PI * 1.35)
      ctx.stroke()
      ctx.restore()
    } else if (playing) {
      ctx.beginPath()
      ctx.roundRect(HIT.playCx - 14, HIT.playCy - 17, 10, 34, 3)
      ctx.roundRect(HIT.playCx + 4, HIT.playCy - 17, 10, 34, 3)
      ctx.fill()
    } else {
      ctx.beginPath()
      ctx.moveTo(HIT.playCx - 10, HIT.playCy - 16)
      ctx.lineTo(HIT.playCx + 18, HIT.playCy)
      ctx.lineTo(HIT.playCx - 10, HIT.playCy + 16)
      ctx.closePath()
      ctx.fill()
    }

    // Real 88-bar waveform scrubber
    const wfStart = HIT.waveX0 + 4
    const wfEnd = HIT.waveX1 - 4
    const gap = (wfEnd - wfStart) / WAVEFORM_BARS.length
    const progressRatio = Math.max(0, Math.min(1, currentTime / (duration || TOTAL_DURATION)))
    for (let i = 0; i < WAVEFORM_BARS.length; i++) {
      const ratio = i / (WAVEFORM_BARS.length - 1)
      ctx.fillStyle = ratio <= progressRatio ? ink : dimBar
      const bh = Math.max(12, Math.min(82, WAVEFORM_BARS[i] * 82))
      ctx.beginPath()
      ctx.roundRect(wfStart + i * gap, HIT.playCy - bh / 2, Math.max(3, gap * 0.54), bh, 3)
      ctx.fill()
    }

    // Time readout
    ctx.fillStyle = ink
    ctx.font = `600 25px ${SANS}`
    const curStr = formatClock(currentTime)
    ctx.fillText(curStr, wfStart, 870)
    const curW = ctx.measureText(curStr).width
    ctx.fillStyle = muted
    ctx.font = `450 25px ${SANS}`
    ctx.fillText(` / ${formatClock(duration)}`, wfStart + curW, 870)

    // Clean speed pill (figures + × only)
    ctx.fillStyle = pillBg
    ctx.strokeStyle = pillBorder
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(812, 834, 88, 52, 26)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = ink
    ctx.font = `600 25px ${SANS}`
    ctx.textAlign = 'center'
    ctx.fillText(`${SPEEDS[speedIndex]}×`, 856, 868)
    ctx.textAlign = 'left'

    // ---------------- QUICK ACTION DOCK AT BOTTOM ----------------
    const iconSize = 104
    const iconTop = 1170
    for (const item of DOCK_ITEMS) {
      const ix = item.cx - iconSize / 2
      const iy = iconTop

      if (item.id === 'cv') {
        // Classic macOS / iOS Files blue folder with white paper sheet peeking out
        ctx.save()
        ctx.shadowColor = 'rgba(43, 148, 224, 0.24)'
        ctx.shadowBlur = 18
        ctx.shadowOffsetY = 6

        // Back folder silhouette with curved top-left tab
        const backGrad = ctx.createLinearGradient(ix, iy + 6, ix, iy + iconSize)
        backGrad.addColorStop(0, '#44b1f2')
        backGrad.addColorStop(1, '#268cd6')
        ctx.fillStyle = backGrad
        ctx.beginPath()
        ctx.moveTo(ix + 12, iy + 8)
        ctx.lineTo(ix + 34, iy + 8)
        ctx.quadraticCurveTo(ix + 42, iy + 8, ix + 48, iy + 15)
        ctx.quadraticCurveTo(ix + 52, iy + 20, ix + 60, iy + 20)
        ctx.lineTo(ix + iconSize - 12, iy + 20)
        ctx.quadraticCurveTo(ix + iconSize, iy + 20, ix + iconSize, iy + 32)
        ctx.lineTo(ix + iconSize, iy + iconSize - 14)
        ctx.quadraticCurveTo(ix + iconSize, iy + iconSize, ix + iconSize - 14, iy + iconSize)
        ctx.lineTo(ix + 14, iy + iconSize)
        ctx.quadraticCurveTo(ix, iy + iconSize, ix, iy + iconSize - 14)
        ctx.lineTo(ix, iy + 20)
        ctx.quadraticCurveTo(ix, iy + 8, ix + 12, iy + 8)
        ctx.closePath()
        ctx.fill()
        ctx.restore()

        // Crisp white paper sheet peeking out from behind the front pocket
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.roundRect(ix + 5, iy + 25, iconSize - 10, 26, 6)
        ctx.fill()

        // Front folder pocket gradient
        const frontGrad = ctx.createLinearGradient(ix, iy + 33, ix, iy + iconSize)
        frontGrad.addColorStop(0, '#72c9f9')
        frontGrad.addColorStop(0.55, '#49b4f3')
        frontGrad.addColorStop(1, '#319be5')
        ctx.fillStyle = frontGrad
        ctx.beginPath()
        ctx.roundRect(ix, iy + 33, iconSize, iconSize - 33, 14)
        ctx.fill()

        // Subtle top-lip highlight
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(ix + 12, iy + 34)
        ctx.lineTo(ix + iconSize - 12, iy + 34)
        ctx.stroke()
      } else if (item.id === 'whatsapp') {
        // Exact WhatsApp artwork from the closed cover screen (427 x 427 viewBox)
        const tile = new Path2D('M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z')
        const mark = new Path2D('M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z')
        ctx.save()
        ctx.shadowColor = 'rgba(6, 133, 58, 0.24)'
        ctx.shadowBlur = 18
        ctx.shadowOffsetY = 6
        ctx.translate(ix, iy)
        ctx.scale(iconSize / 427, iconSize / 427)
        const g = ctx.createLinearGradient(0, 0, 0, 427)
        g.addColorStop(0, '#06853a')
        g.addColorStop(1, '#4ac14b')
        ctx.fillStyle = g
        ctx.fill(tile)
        ctx.restore()

        ctx.save()
        ctx.translate(ix, iy)
        ctx.scale(iconSize / 427, iconSize / 427)
        ctx.fillStyle = '#ffffff'
        ctx.fill(mark)
        ctx.restore()
      } else if (item.id === 'mail') {
        const g = ctx.createLinearGradient(ix, iy, ix, iy + iconSize)
        g.addColorStop(0, '#5ac8fa')
        g.addColorStop(1, '#0a84ff')
        ctx.save()
        ctx.shadowColor = 'rgba(10,132,255,0.22)'
        ctx.shadowBlur = 18
        ctx.shadowOffsetY = 6
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.roundRect(ix, iy, iconSize, iconSize, 24)
        ctx.fill()
        ctx.restore()

        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.roundRect(item.cx - 28, iy + 32, 56, 40, 8)
        ctx.fill()
        ctx.strokeStyle = '#0a84ff'
        ctx.lineWidth = 3.6
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.moveTo(item.cx - 25, iy + 36)
        ctx.lineTo(item.cx, iy + 55)
        ctx.lineTo(item.cx + 25, iy + 36)
        ctx.stroke()
      } else if (item.id === 'work') {
        ctx.save()
        ctx.shadowColor = dark ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.18)'
        ctx.shadowBlur = 18
        ctx.shadowOffsetY = 6
        ctx.fillStyle = dark ? '#2c2c2e' : '#1d1d1f'
        ctx.beginPath()
        ctx.roundRect(ix, iy, iconSize, iconSize, 24)
        ctx.fill()
        ctx.restore()

        // Layered work / arrow-down glyph
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 4
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.roundRect(item.cx - 22, iy + 27, 44, 30, 7)
        ctx.moveTo(item.cx, iy + 65)
        ctx.lineTo(item.cx, iy + 81)
        ctx.moveTo(item.cx - 8, iy + 73)
        ctx.lineTo(item.cx, iy + 81)
        ctx.lineTo(item.cx + 8, iy + 73)
        ctx.stroke()
      }

      // Label under each icon
      ctx.fillStyle = muted
      ctx.font = `500 22px ${SANS}`
      ctx.textAlign = 'center'
      ctx.fillText(item.label, item.cx, iy + iconSize + 34)
      ctx.textAlign = 'left'
    }
  }

  // Initial draw
  draw()
  version++

  function scrubToX(x: number) {
    const ratio = Math.max(0, Math.min(1, (x - HIT.waveX0) / (HIT.waveX1 - HIT.waveX0)))
    const nextTime = ratio * (duration || TOTAL_DURATION)
    audio.currentTime = nextTime
    currentTime = nextTime
    userScrolled = false
    const idx = getActiveIndex(nextTime)
    lastActiveIdx = idx
    focusTime(nextTime)
    dirty = true
  }

  let scrubbing = false

  return {
    canvas,
    getVersion() {
      return version
    },
    tick() {
      const now = performance.now()
      if (now - lastTickAt < 6) return false
      lastTickAt = now
      const dt = Math.min(0.05, Math.max(0.001, (now - lastRaf) / 1000))
      lastRaf = now

      const nowSec = Math.floor(Date.now() / 1000)
      if (nowSec !== lastClockSec) {
        lastClockSec = nowSec
        dirty = true
      }

      if (now - lastShimmerAt >= 33) {
        lastShimmerAt = now
        dirty = true
      }

      const isPlayingNow = !audio.paused && !audio.ended && !rebuffering
      if (isPlayingNow !== playing) {
        playing = isPlayingNow
        dirty = true
      }

      if (loading) {
        spinnerAngle = (spinnerAngle + dt * Math.PI * 2.4) % (Math.PI * 2)
        dirty = true
      }

      if (playing && !loading && !rebuffering) {
        if (!hasEnoughLeadBuffer(0.15)) {
          loading = true
          rebuffering = true
          audio.pause()
          dirty = true
        } else {
          currentTime = audio.currentTime
          if (Math.abs(currentTime - lastDrawTime) > 0.015) {
            dirty = true
          }
          const activeIdx = getActiveIndex(currentTime)
          if (activeIdx !== lastActiveIdx) {
            lastActiveIdx = activeIdx
            dirty = true
          }
          if (!userScrolled) {
            focusTime(currentTime)
          }
        }
      }

      const diff = targetScrollY - scrollY
      if (Math.abs(diff) > 0.3) {
        scrollY += diff * Math.min(1, dt * 8.5)
        dirty = true
      } else if (diff !== 0) {
        scrollY = targetScrollY
        dirty = true
      }

      const isIdle = !playing && currentTime === 0
      const isResting = (now - lastWheelAt) >= 2000 && Math.abs(targetScrollY - scrollY) <= 1
      if (isResting) scrollTravel = 0
      const targetPill = isIdle
        ? (isResting ? 1 : Math.max(0, Math.min(1, 1 - scrollTravel / 180)))
        : 0
      const pillDiff = targetPill - playPillScale
      if (Math.abs(pillDiff) > 0.004) {
        playPillScale += pillDiff * Math.min(1, dt * 12)
        dirty = true
      } else if (playPillScale !== targetPill) {
        playPillScale = targetPill
        dirty = true
      }

      // Floating fullscreen button smoothly slides to the right when playing or when "Now" pill is visible,
      // and returns to center beside "Play" when paused/idle without "Now".
      const targetFsSlide = (playing || (!isIdle && userScrolled)) ? 1 : 0
      const fsDiff = targetFsSlide - floatFsSlide
      if (Math.abs(fsDiff) > 0.003) {
        floatFsSlide += fsDiff * Math.min(1, dt * 9)
        dirty = true
      } else if (floatFsSlide !== targetFsSlide) {
        floatFsSlide = targetFsSlide
        dirty = true
      }

      if (!dirty) return false
      dirty = false
      lastDrawTime = currentTime
      draw()
      version++
      return true
    },
    isInteractiveAt(x, y) {
      if (Math.hypot(x - HIT.playCx, y - HIT.playCy) <= HIT.playR) return true
      if (x >= HIT.waveX0 && x <= HIT.waveX1 && y >= HIT.waveY0 && y <= HIT.waveY1) return true
      if (x >= HIT.speedX0 && x <= HIT.speedX1 && y >= HIT.speedY0 && y <= HIT.speedY1) return true
      if (x >= HIT.noteLinkX0 && x <= HIT.noteLinkX1 && y >= HIT.noteLinkY0 && y <= HIT.noteLinkY1) return true
      if (y >= HIT.dockY0 && y <= HIT.dockY1 && DOCK_ITEMS.some(item => Math.abs(x - item.cx) <= 64)) return true
      const isIdle = !playing && currentTime === 0
      const playPillVisible = isIdle && playPillScale > 0.25
      const floatFsScale = playing ? 1 : (isIdle ? playPillScale : 1)
      const fCx = HIT.floatFsIdleCx + (HIT.floatFsRightCx - HIT.floatFsIdleCx) * floatFsSlide
      if (floatFsScale > 0.25 && Math.hypot(x - fCx, y - HIT.floatFsCy) <= HIT.floatFsR + 8) return true
      if (playPillVisible && x >= HIT.playPillX0 && x <= HIT.playPillX1 && y >= HIT.nowY0 && y <= HIT.nowY1) return true
      if (!isIdle && userScrolled && x >= HIT.nowX0 && x <= HIT.nowX1 && y >= HIT.nowY0 && y <= HIT.nowY1) return true
      if (x >= HIT.rightX0 && x <= HIT.rightX1) {
        const contentY = y + scrollY
        return layout.some(p => contentY >= p.top && contentY <= p.bottom)
      }
      return false
    },
    startScrub(x, y) {
      if (x >= HIT.waveX0 && x <= HIT.waveX1 && y >= HIT.waveY0 && y <= HIT.waveY1) {
        scrubbing = true
        scrubToX(x)
        return true
      }
      return false
    },
    moveScrub(x) {
      if (!scrubbing) return
      scrubToX(x)
    },
    endScrub() {
      scrubbing = false
    },
    handleTap(x, y) {
      // Play / pause
      if (Math.hypot(x - HIT.playCx, y - HIT.playCy) <= HIT.playR) {
        if (audio.paused && !rebuffering) {
          if (audio.ended || audio.currentTime >= (audio.duration || TOTAL_DURATION) - 0.2) {
            audio.currentTime = 0
            currentTime = 0
          }
          userScrolled = false
          const targetIdx = getActiveIndex(audio.currentTime)
          lastActiveIdx = targetIdx
          // Smoothly glide up to "Good day, and thanks for tuning in." centered in the right pane
          targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, (layout[targetIdx]?.centerY ?? 0) - LYRICS_FOCUS_Y))
          startOrBufferPlay()
        } else {
          rebuffering = false
          audio.pause()
          playing = false
          loading = false
        }
        dirty = true
        return true
      }

      // Waveform scrub
      if (x >= HIT.waveX0 && x <= HIT.waveX1 && y >= HIT.waveY0 && y <= HIT.waveY1) {
        const ratio = Math.max(0, Math.min(1, (x - HIT.waveX0) / (HIT.waveX1 - HIT.waveX0)))
        const nextTime = ratio * (duration || TOTAL_DURATION)
        audio.currentTime = nextTime
        currentTime = nextTime
        userScrolled = false
        const idx = getActiveIndex(nextTime)
        lastActiveIdx = idx
        focusParagraph(idx)
        dirty = true
        return true
      }

      // Speed cycle
      if (x >= HIT.speedX0 && x <= HIT.speedX1 && y >= HIT.speedY0 && y <= HIT.speedY1) {
        speedIndex = (speedIndex + 1) % SPEEDS.length
        audio.playbackRate = SPEEDS[speedIndex]
        dirty = true
        return true
      }

      // "let me know what you think"
      if (x >= HIT.noteLinkX0 && x <= HIT.noteLinkX1 && y >= HIT.noteLinkY0 && y <= HIT.noteLinkY1) {
        if (onContact) onContact()
        else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        return true
      }

      // Quick action dock: MyCv, WhatsApp, Mail, MyWork
      if (y >= HIT.dockY0 && y <= HIT.dockY1) {
        const hitDock = DOCK_ITEMS.find(item => Math.abs(x - item.cx) <= 64)
        if (hitDock) {
          if (hitDock.id === 'cv') window.open('/cv/Alatise_David_Professional_CV.pdf', '_blank', 'noopener,noreferrer')
          else if (hitDock.id === 'whatsapp') window.open('https://wa.me/2349162825597', '_blank', 'noopener,noreferrer')
          else if (hitDock.id === 'mail') window.location.href = 'mailto:hello@idavid.dev'
          else if (hitDock.id === 'work') {
            if (fullscreen) onToggleFullscreen?.()
            document.getElementById('built')?.scrollIntoView({ behavior: 'smooth' })
          }
          return true
        }
      }

      // Floating fullscreen icon beside Play (or slid right while playing)
      const isIdle = !playing && currentTime === 0
      const floatFsScale = playing ? 1 : (isIdle ? playPillScale : 1)
      const fCx = HIT.floatFsIdleCx + (HIT.floatFsRightCx - HIT.floatFsIdleCx) * floatFsSlide
      if (floatFsScale > 0.25 && Math.hypot(x - fCx, y - HIT.floatFsCy) <= HIT.floatFsR + 8) {
        onToggleFullscreen?.()
        dirty = true
        return true
      }

      // Floating "Play" pill (while reading) or "Now" pill (when scrolled away during playback)
      if (isIdle && playPillScale > 0.25 && x >= HIT.playPillX0 && x <= HIT.playPillX1 && y >= HIT.nowY0 && y <= HIT.nowY1) {
        audio.currentTime = 0
        currentTime = 0
        userScrolled = false
        lastActiveIdx = 0
        targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, (layout[0]?.centerY ?? 0) - LYRICS_FOCUS_Y))
        if (audio.readyState < 3) loading = true
        void audio.play().then(() => { playing = true; if (audio.readyState >= 3) loading = false; dirty = true }).catch(() => { playing = false; loading = false; dirty = true })
        dirty = true
        return true
      }
      if (!isIdle && userScrolled && x >= HIT.nowX0 && x <= HIT.nowX1 && y >= HIT.nowY0 && y <= HIT.nowY1) {
        userScrolled = false
        focusParagraph(getFocusIndex())
        dirty = true
        return true
      }

      // Tap any paragraph in the right pane to jump straight there
      if (x >= HIT.rightX0 && x <= HIT.rightX1) {
        const contentY = y + scrollY
        const hit = layout.find(p => contentY >= p.top && contentY <= p.bottom)
        if (hit) {
          audio.currentTime = hit.start
          currentTime = hit.start
          lastActiveIdx = hit.id
          userScrolled = false
          focusParagraph(hit.id)
          if (audio.paused) {
            if (audio.readyState < 3) loading = true
            void audio.play().then(() => { playing = true; if (audio.readyState >= 3) loading = false; dirty = true }).catch(() => { loading = false; dirty = true })
          }
          dirty = true
          return true
        }
      }
      return false
    },
    handleWheel(x, _y, deltaY) {
      if (x < HIT.rightX0 || x > HIT.rightX1) return false
      lastWheelAt = performance.now()
      scrollTravel = Math.min(220, scrollTravel + Math.abs(deltaY) * 1.45)
      targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, targetScrollY + deltaY * 1.45))
      if (!playing && currentTime === 0) {
        userScrolled = false
      } else {
        const focusIdx = getFocusIndex()
        const active = layout[focusIdx]
        if (active) {
          const focusedY = Math.max(minScrollY, Math.min(maxScrollY, active.centerY - LYRICS_FOCUS_Y))
          userScrolled = Math.abs(targetScrollY - focusedY) > 150
        }
      }
      dirty = true
      return true
    },
    setDark(nextDark) {
      if (dark === nextDark) return
      dark = nextDark
      dirty = true
    },
    setOpen(open) {
      if (!open && !audio.paused) {
        audio.pause()
        playing = false
        dirty = true
      }
    },
    setFullscreen(fs) {
      if (fullscreen === fs) return
      fullscreen = fs
      dirty = true
    },
    setAvatar(img) {
      if (avatar === img) return
      avatar = img
      dirty = true
    },
    dispose() {
      audio.pause()
    },
  }
}
