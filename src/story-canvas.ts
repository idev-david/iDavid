import { MAIN_START_INDEX, TIMED_PARAGRAPHS, type TimedWord } from './story-timings'

export const STORY_WIDTH = 2048
export const STORY_HEIGHT = 1440

const AUDIO_SRC = '/audio/a-little-about-me.mp3'
const TOTAL_DURATION = 269.9
const SPEEDS = [1, 1.25, 1.5, 2] as const
const SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif'

// Real RMS waveform envelope extracted directly from A Little About Me.MP3
const WAVEFORM_BARS = [
  0.699, 0.636, 0.553, 0.434, 0.471, 0.469, 0.326, 0.526, 0.572, 1.0, 0.436, 0.332,
  0.539, 0.324, 0.408, 0.326, 0.459, 0.439, 0.452, 0.385, 0.35, 0.43, 0.468, 0.435,
  0.373, 0.442, 0.433, 0.324, 0.428, 0.344, 0.485, 0.392, 0.41, 0.375, 0.375, 0.412,
  0.497, 0.342, 0.355, 0.523, 0.366, 0.43, 0.421, 0.339, 0.394, 0.48, 0.323, 0.468,
  0.399, 0.307, 0.445, 0.349, 0.347, 0.475, 0.357, 0.416, 0.31, 0.423, 0.308, 0.505,
  0.472, 0.415, 0.463, 0.395, 0.375, 0.447, 0.397, 0.378, 0.427, 0.454, 0.393, 0.351,
  0.485, 0.315, 0.449, 0.437, 0.368, 0.586, 0.497, 0.498, 0.579, 0.518, 0.594, 0.606,
  0.516, 0.513, 0.521, 0.4,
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
  playCy: 860,
  playR: 54,
  waveX0: 248,
  waveX1: 904,
  waveY0: 804,
  waveY1: 916,
  speedX0: 780,
  speedX1: 912,
  speedY0: 914,
  speedY1: 988,
  noteLinkX0: 190,
  noteLinkX1: 520,
  noteLinkY0: 746,
  noteLinkY1: 790,
  nowX0: 1456,
  nowX1: 1624,
  nowY0: 1280,
  nowY1: 1364,
  rightX0: 1030,
  rightX1: 2048,
}

const LYRICS_X = 1130
const LYRICS_MAX_W = 790
const LYRICS_FONT = `520 42px ${SANS}`
const LYRICS_LINE_H = 58
const LYRICS_GAP = 62
const LYRICS_FOCUS_Y = 540

export type StoryLiveScreen = {
  canvas: HTMLCanvasElement
  tick: () => boolean
  isInteractiveAt: (x: number, y: number) => boolean
  handleTap: (x: number, y: number) => boolean
  handleWheel: (x: number, y: number, deltaY: number) => boolean
  setDark: (dark: boolean) => void
  setOpen: (open: boolean) => void
  setAvatar: (img: HTMLImageElement | null) => void
  dispose: () => void
}

export function createStoryLiveScreen(onContact?: () => void): StoryLiveScreen {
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
  audio.preload = 'metadata'

  // Reading starts on "I’m a software engineer..." (index MAIN_START_INDEX) before audio plays
  const LYRICS_READING_TOP_Y = 360

  let dark = false
  let playing = false
  let speedIndex = 0
  let currentTime = 0
  let duration = TOTAL_DURATION
  let avatar: HTMLImageElement | null = null
  // Start centered cleanly on "I’m a software engineer..." with no "Now" pill
  let scrollY = Math.max(minScrollY, Math.min(maxScrollY, (layout[MAIN_START_INDEX]?.top ?? 0) - LYRICS_READING_TOP_Y))
  let targetScrollY = scrollY
  let userScrolled = false
  let dirty = true
  let lastDrawTime = -1
  let lastRaf = performance.now()
  let lastActiveIdx = MAIN_START_INDEX

  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      duration = audio.duration
      dirty = true
    }
  })
  audio.addEventListener('play', () => {
    playing = true
    userScrolled = false
    dirty = true
  })
  audio.addEventListener('pause', () => {
    playing = false
    dirty = true
  })
  audio.addEventListener('seeked', () => {
    currentTime = audio.currentTime
    const idx = getActiveIndex(currentTime)
    lastActiveIdx = idx
    if (!userScrolled) focusTime(currentTime)
    dirty = true
  })
  audio.addEventListener('ended', () => {
    playing = false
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
    const isIdle = !playing && currentTime === 0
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
      const baseAlpha = isActive ? 1 : dist === 1 ? 0.34 : i < activeIdx ? 0.22 : 0.16

      for (const w of p.words) {
        const wy = w.y - scrollY
        if (wy < -60 || wy > H + 60) continue

        if (isActive && !isIdle) {
          if (currentTime >= w.start && currentTime < w.end) {
            ctx.fillStyle = ink
            ctx.globalAlpha = 1
            ctx.font = `650 42px ${SANS}`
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
    const topFade = ctx.createLinearGradient(0, 0, 0, 320)
    topFade.addColorStop(0, bg)
    topFade.addColorStop(0.35, bg)
    topFade.addColorStop(1, bgTransparent)
    ctx.fillStyle = topFade
    ctx.fillRect(W / 2 + 2, 0, W / 2 - 2, 320)

    const botFade = ctx.createLinearGradient(0, H - 360, 0, H)
    botFade.addColorStop(0, bgTransparent)
    botFade.addColorStop(0.65, bg)
    botFade.addColorStop(1, bg)
    ctx.fillStyle = botFade
    ctx.fillRect(W / 2 + 2, H - 360, W / 2 - 2, 360)

    // Floating "Now" pill when scrolled away
    if (userScrolled) {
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

      ctx.strokeStyle = bg
      ctx.lineWidth = 3.6
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      const ix = HIT.nowX0 + 38
      const iy = HIT.nowY0 + ph / 2
      ctx.beginPath()
      ctx.moveTo(ix + 10, iy - 10)
      ctx.lineTo(ix, iy)
      ctx.lineTo(ix + 10, iy + 10)
      ctx.moveTo(ix + 2, iy)
      ctx.lineTo(ix + 18, iy)
      ctx.stroke()

      ctx.fillStyle = bg
      ctx.font = `600 28px ${SANS}`
      ctx.fillText('Now', HIT.nowX0 + 74, HIT.nowY0 + 52)
    }

    ctx.restore()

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
    ctx.fillText('A little more', leftX, 558)
    ctx.fillText('about me', leftX, 652)

    // Handwritten note + curved arrow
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
    if (playing) {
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
    ctx.fillText(curStr, wfStart, 962)
    const curW = ctx.measureText(curStr).width
    ctx.fillStyle = muted
    ctx.font = `450 25px ${SANS}`
    ctx.fillText(` / ${formatClock(duration)}`, wfStart + curW, 962)

    // Speed pill with real avatar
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
    if (avatar) {
      ctx.drawImage(avatar, 796, 930, 44, 44)
    }
    ctx.restore()

    ctx.fillStyle = ink
    ctx.font = `560 25px ${SANS}`
    ctx.fillText(`${SPEEDS[speedIndex]}×`, 850, 961)
  }

  // Initial draw
  draw()

  return {
    canvas,
    tick() {
      const now = performance.now()
      const dt = Math.min(0.05, Math.max(0.001, (now - lastRaf) / 1000))
      lastRaf = now

      const isPlayingNow = !audio.paused && !audio.ended
      if (isPlayingNow !== playing) {
        playing = isPlayingNow
        dirty = true
      }

      if (playing) {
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

      const diff = targetScrollY - scrollY
      if (Math.abs(diff) > 0.3) {
        scrollY += diff * Math.min(1, dt * 8.5)
        dirty = true
      } else if (diff !== 0) {
        scrollY = targetScrollY
        dirty = true
      }

      if (!dirty) return false
      dirty = false
      lastDrawTime = currentTime
      draw()
      return true
    },
    isInteractiveAt(x, y) {
      if (Math.hypot(x - HIT.playCx, y - HIT.playCy) <= HIT.playR) return true
      if (x >= HIT.waveX0 && x <= HIT.waveX1 && y >= HIT.waveY0 && y <= HIT.waveY1) return true
      if (x >= HIT.speedX0 && x <= HIT.speedX1 && y >= HIT.speedY0 && y <= HIT.speedY1) return true
      if (x >= HIT.noteLinkX0 && x <= HIT.noteLinkX1 && y >= HIT.noteLinkY0 && y <= HIT.noteLinkY1) return true
      if (userScrolled && x >= HIT.nowX0 && x <= HIT.nowX1 && y >= HIT.nowY0 && y <= HIT.nowY1) return true
      if (x >= HIT.rightX0 && x <= HIT.rightX1) {
        const contentY = y + scrollY
        return layout.some(p => contentY >= p.top && contentY <= p.bottom)
      }
      return false
    },
    handleTap(x, y) {
      // Play / pause
      if (Math.hypot(x - HIT.playCx, y - HIT.playCy) <= HIT.playR) {
        if (audio.paused) {
          if (audio.ended || audio.currentTime >= (audio.duration || TOTAL_DURATION) - 0.2) {
            audio.currentTime = 0
            currentTime = 0
          }
          userScrolled = false
          const targetIdx = getActiveIndex(audio.currentTime)
          lastActiveIdx = targetIdx
          // Smoothly glide up to "Good day, and thanks for tuning in." centered in the right pane
          targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, (layout[targetIdx]?.centerY ?? 0) - LYRICS_FOCUS_Y))
          void audio.play().then(() => { playing = true; dirty = true }).catch(() => { playing = false })
        } else {
          audio.pause()
          playing = false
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

      // Floating "Now" pill
      if (userScrolled && x >= HIT.nowX0 && x <= HIT.nowX1 && y >= HIT.nowY0 && y <= HIT.nowY1) {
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
            void audio.play().then(() => { playing = true; dirty = true }).catch(() => undefined)
          }
          dirty = true
          return true
        }
      }
      return false
    },
    handleWheel(x, _y, deltaY) {
      if (x < HIT.rightX0 || x > HIT.rightX1) return false
      targetScrollY = Math.max(minScrollY, Math.min(maxScrollY, targetScrollY + deltaY * 1.45))
      const focusIdx = getFocusIndex()
      const active = layout[focusIdx]
      if (active) {
        const focusedY = !playing && currentTime === 0 && focusIdx === MAIN_START_INDEX
          ? Math.max(minScrollY, Math.min(maxScrollY, active.top - LYRICS_READING_TOP_Y))
          : Math.max(minScrollY, Math.min(maxScrollY, active.centerY - LYRICS_FOCUS_Y))
        userScrolled = Math.abs(targetScrollY - focusedY) > 150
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
    setAvatar(img) {
      if (avatar === img) return
      avatar = img
      dirty = true
    },
    dispose() {
      audio.pause()
      audio.src = ''
    },
  }
}
