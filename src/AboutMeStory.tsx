import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const AUDIO_SRC = '/audio/a-little-about-me.mp3'
const TOTAL_DURATION = 275.98

// Real RMS waveform envelope extracted directly from A little About Me.MP3
export const WAVEFORM_BARS = [
  0.795, 0.654, 0.479, 0.47, 0.473, 0.447, 0.459, 0.427, 0.655, 1.0, 0.465, 0.486,
  0.51, 0.41, 0.51, 0.388, 0.483, 0.439, 0.445, 0.46, 0.434, 0.457, 0.446, 0.448,
  0.46, 0.496, 0.523, 0.442, 0.48, 0.463, 0.43, 0.42, 0.427, 0.443, 0.478, 0.439,
  0.498, 0.458, 0.443, 0.509, 0.416, 0.539, 0.452, 0.481, 0.502, 0.496, 0.419, 0.496,
  0.444, 0.458, 0.449, 0.47, 0.502, 0.494, 0.448, 0.478, 0.455, 0.433, 0.443, 0.577,
  0.437, 0.51, 0.405, 0.481, 0.433, 0.492, 0.437, 0.43, 0.409, 0.486, 0.453, 0.446,
  0.472, 0.471, 0.528, 0.399, 0.546, 0.621, 0.593, 0.558, 0.581, 0.648, 0.632, 0.58,
  0.559, 0.569, 0.63, 0.63,
]

type RawSection = {
  start: number
  end: number
  paragraphs: string[]
}

// Section boundaries aligned to the actual energy & silence cues in the recording:
// - Intro music sting: 0s–4.5s
// - Beginning narration: 4.5s–25.1s (silence detected 25.13s–25.90s)
// - Musical transition sting: 25.9s–31.4s (silence detected 30.77s–31.41s)
// - Main story: 31.4s–239.2s (energy dip 238s–240s)
// - Outro: 240.0s–274.0s
const RAW_SECTIONS: RawSection[] = [
  {
    start: 4.5,
    end: 25.1,
    paragraphs: [
      'Good day, and thanks for tuning in.',
      "I'm David.",
      "In today's episode, I'll be sharing a little about myself, my journey into software engineering, the experiences that have shaped how I build, and why I've developed such a strong appreciation for the details.",
      "We'll explore a little bit of technology, product thinking, creativity and the occasional obsession with getting things just right.",
      'This should take about four minutes, so get comfortable.',
      "Let's get into it.",
    ],
  },
  {
    start: 31.4,
    end: 239.2,
    paragraphs: [
      'I’m a software engineer with over a decade of experience turning ideas into working software. Somewhere along that journey, I developed a habit of questioning almost everything, especially the little details that determine whether a product feels thoughtfully made or simply put together.',
      "My journey started with HTML and website templates. At university, I spent time creating blogs and experimenting with websites. What caught my attention wasn't how quickly I could put a page together, but the decisions behind its appearance and behaviour. I wanted to understand what made certain designs appealing, why some layouts felt natural and why others didn't.",
      'I was developing an appreciation for the craft long before I knew what to call it.',
      "During my first year at university, I met someone building a mobile application. Watching him work opened up a world I hadn't properly considered. I was curious about how an idea could become something people could hold, interact with and depend on. I asked him to teach me, and that eventually became my introduction to programming.",
      'That experience changed the direction of my curiosity.',
      "I started paying attention to the relationship between what engineers create and how people respond to it. A seemingly minor design decision could completely change how someone understood an application. It made me realise that the success of an interface isn't determined by the code alone. There's an entire human experience behind every interaction.",
      "Learning alongside my friend also brought out my competitive side. I wanted to improve, understand more and build things I could genuinely be proud of. That mindset eventually became part of how I approach every project: I'm rarely satisfied simply because something works.",
      "Over the years, I've built and contributed to products across different teams, businesses and industries. From web and mobile applications to backend infrastructure and integrations, I've had the opportunity to work through different stages of bringing software to life. Some of my work remains private under professional confidentiality agreements, but the experiences have all contributed to my growth.",
      'I enjoy moving between understanding a problem, shaping a solution and engineering the details that make it possible. To me, product thinking, design and engineering belong in the same conversation.',
      "I'm particularly interested in building software that combines thoughtful experiences with strong technical foundations. Performance, accessibility, maintainability, visual consistency and the smallest interaction details all matter to me.",
      'My curiosity has also taken me into artificial intelligence, particularly intelligent agents and the new possibilities they introduce to software. I enjoy exploring emerging technologies, not just for the excitement of something new, but for the problems they might help us solve differently.',
      "I still find the process of creating something from an idea incredibly rewarding. There's always another approach to explore, another detail to improve and another opportunity to make something better.",
      'Ultimately, I want the things I build to be useful, dependable and enjoyable to experience. I want people to recognise the thought behind them, even when they never see the work that went into making them.',
      "That's the kind of work I want my name associated with.",
    ],
  },
  {
    start: 240.0,
    end: 274.0,
    paragraphs: [
      "And that's a little about me.",
      "If you've made it this far, perhaps there's a reason our paths crossed.",
      "I'm always interested in meeting people with ambitious ideas, challenging problems and a genuine appreciation for building great products.",
      "Whether you're starting something new, rethinking an existing product or looking for someone who can bring a technical vision to life, I'd love to be part of that journey.",
      "If you think we could build something meaningful together, I'd be glad to hear from you.",
      'You can explore some of my work around here, find me on LinkedIn, or simply reach out.',
      'Until then, keep building interesting things.',
      "I'm David. It's been a pleasure having you here.",
    ],
  },
]

type TimedWord = {
  text: string
  start: number
  end: number
}

type TimedParagraph = {
  id: number
  start: number
  end: number
  words: TimedWord[]
}

function wordWeight(word: string) {
  let w = Math.max(2, word.replace(/[^\w]/g, '').length)
  if (/[.!?]$/.test(word)) w += 6
  else if (/[,;:—]$/.test(word)) w += 3.2
  return w
}

function buildTimedParagraphs(): TimedParagraph[] {
  const result: TimedParagraph[] = []
  let id = 0
  for (const section of RAW_SECTIONS) {
    const splitParagraphs = section.paragraphs.map(text => text.split(/\s+/).filter(Boolean))
    const sectionWeights = splitParagraphs.map(words =>
      words.reduce((sum, w) => sum + wordWeight(w), 0) + 5, // natural breath between paragraphs
    )
    const totalWeight = sectionWeights.reduce((sum, w) => sum + w, 0)
    const span = section.end - section.start
    let cursor = section.start

    splitParagraphs.forEach((words, pIdx) => {
      const pSpan = (sectionWeights[pIdx] / totalWeight) * span
      const pStart = cursor
      const pEnd = pStart + pSpan
      const innerWeight = words.reduce((sum, w) => sum + wordWeight(w), 0)
      let wordCursor = pStart
      const usableSpan = pSpan * 0.94 // leave tiny pause at paragraph end

      const timedWords: TimedWord[] = words.map(text => {
        const wSpan = (wordWeight(text) / innerWeight) * usableSpan
        const start = wordCursor
        wordCursor += wSpan
        return { text, start, end: wordCursor }
      })

      result.push({ id: id++, start: pStart, end: pEnd, words: timedWords })
      cursor = pEnd
    })
  }
  return result
}

const TIMED_PARAGRAPHS = buildTimedParagraphs()
const SPEEDS = [1, 1.25, 1.5, 2] as const

function formatClock(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${String(r).padStart(2, '0')}`
}

export function AboutMeStory({
  visible,
  dark,
  bounds,
  onOpenContact,
}: {
  visible: boolean
  dark: boolean
  bounds: { left: number; top: number; width: number; height: number } | null
  onOpenContact?: () => void
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const userScrolledRef = useRef(false)
  const programmaticScrollRef = useRef(false)

  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(TOTAL_DURATION)
  const [speedIndex, setSpeedIndex] = useState(0)
  const [showNow, setShowNow] = useState(false)

  const playbackRate = SPEEDS[speedIndex]

  // Active paragraph & word indices derived cleanly from currentTime
  const activeParagraphIndex = useMemo(() => {
    for (let i = 0; i < TIMED_PARAGRAPHS.length; i++) {
      const p = TIMED_PARAGRAPHS[i]
      if (currentTime < p.end) return i
    }
    return TIMED_PARAGRAPHS.length - 1
  }, [currentTime])

  // High-frequency time sync while playing so word highlights stay buttery smooth
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.playbackRate = playbackRate
  }, [playbackRate])

  useEffect(() => {
    if (!playing) return
    let rafId = 0
    const sync = () => {
      const audio = audioRef.current
      if (audio) setCurrentTime(audio.currentTime)
      rafId = window.requestAnimationFrame(sync)
    }
    rafId = window.requestAnimationFrame(sync)
    return () => window.cancelAnimationFrame(rafId)
  }, [playing])

  // Pause audio if the phone is folded closed
  useEffect(() => {
    if (visible) return
    const audio = audioRef.current
    if (audio && !audio.paused) {
      audio.pause()
      setPlaying(false)
    }
  }, [visible])

  // Auto-scroll to keep the active paragraph centered in the right lyrics pane
  useEffect(() => {
    if (!playing || userScrolledRef.current) return
    const scroller = scrollRef.current
    const el = paragraphRefs.current[activeParagraphIndex]
    if (!scroller || !el) return

    const elCenter = el.offsetTop + el.offsetHeight / 2
    const targetTop = Math.max(0, elCenter - scroller.clientHeight * 0.44)
    if (Math.abs(scroller.scrollTop - targetTop) < 10) return

    programmaticScrollRef.current = true
    scroller.scrollTo({ top: targetTop, behavior: 'smooth' })
    const timer = window.setTimeout(() => {
      programmaticScrollRef.current = false
    }, 550)
    return () => window.clearTimeout(timer)
  }, [activeParagraphIndex, playing])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      if (audio.ended || audio.currentTime >= (audio.duration || TOTAL_DURATION) - 0.2) {
        audio.currentTime = 0
        setCurrentTime(0)
      }
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      audio.pause()
      setPlaying(false)
    }
  }, [])

  const seekTo = useCallback((time: number) => {
    const audio = audioRef.current
    const clamped = Math.max(0, Math.min(duration || TOTAL_DURATION, time))
    if (audio) audio.currentTime = clamped
    setCurrentTime(clamped)
    userScrolledRef.current = false
    setShowNow(false)
  }, [duration])

  const jumpToNow = useCallback(() => {
    const scroller = scrollRef.current
    const el = paragraphRefs.current[activeParagraphIndex]
    userScrolledRef.current = false
    setShowNow(false)
    if (!scroller || !el) return
    programmaticScrollRef.current = true
    const elCenter = el.offsetTop + el.offsetHeight / 2
    scroller.scrollTo({ top: Math.max(0, elCenter - scroller.clientHeight * 0.44), behavior: 'smooth' })
    window.setTimeout(() => { programmaticScrollRef.current = false }, 550)
  }, [activeParagraphIndex])

  const handleWaveformClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    seekTo(ratio * (duration || TOTAL_DURATION))
  }, [duration, seekTo])

  const progressRatio = Math.max(0, Math.min(1, currentTime / (duration || TOTAL_DURATION)))

  if (!bounds) return null

  return (
    <div
      className={`story-screen${visible ? ' is-visible' : ''}${dark ? ' is-dark' : ''}`}
      style={{
        left: `${bounds.left}%`,
        top: `${bounds.top}%`,
        width: `${bounds.width}%`,
        height: `${bounds.height}%`,
      }}
      aria-hidden={!visible}
      onPointerDown={event => event.stopPropagation()}
    >
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="metadata"
        onLoadedMetadata={event => {
          if (Number.isFinite(event.currentTarget.duration) && event.currentTarget.duration > 0) {
            setDuration(event.currentTarget.duration)
          }
        }}
        onTimeUpdate={event => {
          if (!playing) setCurrentTime(event.currentTarget.currentTime)
        }}
        onEnded={() => {
          setPlaying(false)
          setShowNow(false)
        }}
      />

      <div className="story-split">
        {/* Left screen: Audio controller */}
        <aside className="story-pane-left">
          <div className="story-left-inner">
            <p className="story-meta">
              <img src="/id-logo.svg" alt="" className="story-meta-avatar" />
              <span>About ↗</span>
              <span>·</span>
              <span>22 Dec 2026</span>
              <span>·</span>
              <span>4 min listen</span>
            </p>

            <h2 className="story-title">A little more<br />about me</h2>

            <div className="story-note" aria-hidden="true">
              <svg className="story-note-arrow" viewBox="0 0 38 22">
                <path d="M36 4C22 2 10 8 5 19M5 19l-2-6M5 19l6-2" />
              </svg>
              <span>
                you’re now listening to <strong>A Little About Me</strong>{' '}
                <button
                  type="button"
                  className="story-note-link"
                  onClick={() => {
                    if (onOpenContact) onOpenContact()
                    else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  let me know what you think
                </button>
              </span>
            </div>

            <div className="story-player">
              <button
                type="button"
                className="story-play-btn"
                onClick={togglePlay}
                aria-label={playing ? 'Pause A Little About Me' : 'Play A Little About Me'}
              >
                {playing ? (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <rect x="5" y="4" width="3.6" height="12" rx="1" />
                    <rect x="11.4" y="4" width="3.6" height="12" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M6.2 4.2 15.6 10l-9.4 5.8V4.2Z" />
                  </svg>
                )}
              </button>

              <div
                className="story-waveform"
                role="slider"
                tabIndex={visible ? 0 : -1}
                aria-label="Audio playback position"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
                onClick={handleWaveformClick}
                onKeyDown={event => {
                  if (event.key === 'ArrowRight') { event.preventDefault(); seekTo(currentTime + 5) }
                  if (event.key === 'ArrowLeft') { event.preventDefault(); seekTo(currentTime - 5) }
                }}
              >
                {WAVEFORM_BARS.map((height, idx) => {
                  const barRatio = idx / (WAVEFORM_BARS.length - 1)
                  const passed = barRatio <= progressRatio
                  return (
                    <span
                      key={idx}
                      className={`story-bar${passed ? ' is-played' : ''}`}
                      style={{ height: `${Math.round(height * 100)}%` }}
                    />
                  )
                })}
              </div>
            </div>

            <div className="story-controls-meta">
              <span className="story-time">
                <strong>{formatClock(currentTime)}</strong>
                <span> / {formatClock(duration)}</span>
              </span>
              <button
                type="button"
                className="story-speed"
                onClick={() => setSpeedIndex(i => (i + 1) % SPEEDS.length)}
                aria-label={`Playback speed ${playbackRate}x. Click to change.`}
                title="Change playback speed"
              >
                <img src="/illustrations/david-lounge.png" alt="" className="story-speed-avatar" />
                <span>{playbackRate}×</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Subtle center fold seam */}
        <span className="story-fold-seam" aria-hidden="true" />

        {/* Right screen: High-end music lyrics captions */}
        <div className="story-pane-right">
          <div
            ref={scrollRef}
            className="story-scroll"
            onScroll={() => {
              if (programmaticScrollRef.current) return
              const scroller = scrollRef.current
              const el = paragraphRefs.current[activeParagraphIndex]
              if (!scroller || !el) return
              const elCenter = el.offsetTop + el.offsetHeight / 2
              const dist = Math.abs(scroller.scrollTop - Math.max(0, elCenter - scroller.clientHeight * 0.44))
              const away = dist > scroller.clientHeight * 0.24
              userScrolledRef.current = away
              setShowNow(away)
            }}
          >
            <div className="story-transcript">
              {TIMED_PARAGRAPHS.map((paragraph, pIdx) => {
                const isIdle = !playing && currentTime === 0
                const distance = Math.abs(pIdx - activeParagraphIndex)
                const isActive = isIdle ? pIdx === 0 : pIdx === activeParagraphIndex
                const isPast = !isIdle && currentTime >= paragraph.end
                const depthClass = isActive
                  ? ' is-active'
                  : distance === 1
                    ? ' is-near'
                    : isPast
                      ? ' is-past'
                      : ' is-far'
                return (
                  <p
                    key={paragraph.id}
                    ref={el => { paragraphRefs.current[pIdx] = el }}
                    className={`story-paragraph${depthClass}`}
                  >
                    {paragraph.words.map((word, wIdx) => {
                      const isWordActive = !isIdle && isActive && currentTime >= word.start && currentTime < word.end
                      const isWordPassed = !isIdle && isActive && currentTime >= word.end
                      const cls = isIdle
                        ? pIdx === 0
                          ? 'story-word is-spoken'
                          : 'story-word'
                        : isWordActive
                          ? 'story-word is-current'
                          : isWordPassed
                            ? 'story-word is-spoken'
                            : 'story-word'
                      return (
                        <span
                          key={wIdx}
                          className={cls}
                          onClick={() => {
                            seekTo(word.start)
                            if (!playing) {
                              const audio = audioRef.current
                              if (audio) void audio.play().then(() => setPlaying(true)).catch(() => undefined)
                            }
                          }}
                        >
                          {word.text}{' '}
                        </span>
                      )
                    })}
                  </p>
                )
              })}
            </div>
          </div>

          {/* Floating "Now" jump-back pill inside right lyrics screen */}
          <button
            type="button"
            className={`story-now-pill${showNow ? ' is-visible' : ''}`}
            tabIndex={visible && showNow ? 0 : -1}
            onClick={jumpToNow}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3.5 2.5 7 6 10.5M3 7h7a3.5 3.5 0 0 1 0 7H8.5" />
            </svg>
            Now
          </button>
        </div>
      </div>
    </div>
  )
}
