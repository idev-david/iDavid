import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { MAIN_START_INDEX, TIMED_PARAGRAPHS } from './story-timings'
import { ScrollCue } from './ScrollCue'

const AUDIO_SRC = '/audio/a-little-about-me.mp3'
const TOTAL_DURATION = 124.9
const SPEEDS = [1, 1.25, 1.5, 2] as const

// Downsampled 44-bar RMS waveform from A LITTLE ABOUT ME.MP3 for crisp mobile touch scrubbing
const MOBILE_WAVEFORM = [
  0.789, 0.672, 0.705, 0.604, 0.621, 0.618, 0.582, 0.582, 0.541, 0.675, 1.0,
  0.616, 0.611, 0.605, 0.6, 0.566, 0.518, 0.604, 0.597, 0.567, 0.539, 0.58,
  0.565, 0.572, 0.555, 0.589, 0.557, 0.587, 0.553, 0.545, 0.542, 0.542, 0.69,
  0.601, 0.594, 0.704, 0.699, 0.573, 0.717, 0.711, 0.663, 0.653, 0.594, 0.574,
]

export function MobileStoryHero({ dark }: { dark: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const rebufferingRef = useRef(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const paraRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const scrubbingRef = useRef(false)
  const programmaticScrollRef = useRef(false)
  const userScrolledRef = useRef(false)
  const idleReturnTimerRef = useRef<number | null>(null)
  const scrollStartTopRef = useRef<number | null>(null)

  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(TOTAL_DURATION)
  const [speedIndex, setSpeedIndex] = useState(0)
  const [showNow, setShowNow] = useState(false)
  const [nowPointUp, setNowPointUp] = useState(true)
  const [playPillScale, setPlayPillScale] = useState(1)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    if (!fullscreen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [fullscreen])

  const playbackRate = SPEEDS[speedIndex]
  const isIdle = !playing && currentTime === 0

  const activeIndex = useMemo(() => {
    if (isIdle) return MAIN_START_INDEX
    for (let i = 0; i < TIMED_PARAGRAPHS.length; i++) {
      if (currentTime < TIMED_PARAGRAPHS[i].end) return i
    }
    return TIMED_PARAGRAPHS.length - 1
  }, [currentTime, isIdle])

  // Start cleanly positioned on "I’m a software engineer..." with nothing peeking above
  useEffect(() => {
    const scroller = scrollRef.current
    const el = paraRefs.current[MAIN_START_INDEX]
    if (!scroller || !el) return
    programmaticScrollRef.current = true
    scroller.scrollTop = Math.max(0, el.offsetTop - 10)
    const t = window.setTimeout(() => { programmaticScrollRef.current = false }, 100)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = playbackRate
  }, [playbackRate])

  const getBufferedAhead = useCallback((audio: HTMLAudioElement) => {
    const t = audio.currentTime || 0
    for (let i = 0; i < audio.buffered.length; i++) {
      const start = audio.buffered.start(i)
      const end = audio.buffered.end(i)
      if (t >= start - 0.05 && t <= end + 0.05) {
        return Math.max(0, end - t)
      }
    }
    return 0
  }, [])

  const hasEnoughLeadBuffer = useCallback((audio: HTMLAudioElement, minSec = 1.5) => {
    if (audio.readyState >= 4) return true
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : TOTAL_DURATION
    const remaining = Math.max(0, dur - (audio.currentTime || 0))
    const required = Math.min(minSec, Math.max(0.25, remaining))
    return audio.readyState >= 3 && getBufferedAhead(audio) >= required
  }, [getBufferedAhead])

  const tryResumeFromRebuffer = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !rebufferingRef.current) return
    if (!hasEnoughLeadBuffer(audio, 1.5)) return
    rebufferingRef.current = false
    void audio.play()
      .then(() => {
        setPlaying(true)
        setLoading(false)
      })
      .catch(() => {
        setPlaying(false)
        setLoading(false)
      })
  }, [hasEnoughLeadBuffer])

  const startOrBufferPlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (hasEnoughLeadBuffer(audio, 1.5)) {
      rebufferingRef.current = false
      setLoading(false)
      void audio.play()
        .then(() => {
          setPlaying(true)
          setLoading(false)
        })
        .catch(() => {
          setPlaying(false)
          setLoading(false)
        })
      return
    }
    rebufferingRef.current = true
    setLoading(true)
    if (!audio.paused) audio.pause()
    audio.load()
  }, [hasEnoughLeadBuffer])

  useEffect(() => {
    if (!playing) return
    let rafId = 0
    const sync = () => {
      const audio = audioRef.current
      if (audio) {
        if (!hasEnoughLeadBuffer(audio, 0.15)) {
          rebufferingRef.current = true
          setLoading(true)
          setPlaying(false)
          audio.pause()
          return
        }
        setCurrentTime(audio.currentTime)
      }
      rafId = window.requestAnimationFrame(sync)
    }
    rafId = window.requestAnimationFrame(sync)
    return () => window.cancelAnimationFrame(rafId)
  }, [playing, hasEnoughLeadBuffer])

  const scrollToParagraph = useCallback((idx: number, smooth = true) => {
    const scroller = scrollRef.current
    const el = paraRefs.current[idx]
    if (!scroller || !el) return
    const targetTop = Math.max(0, el.offsetTop - scroller.clientHeight * 0.28)
    programmaticScrollRef.current = true
    scroller.scrollTo({ top: targetTop, behavior: smooth ? 'smooth' : 'auto' })
    window.setTimeout(() => { programmaticScrollRef.current = false }, 500)
  }, [])

  useEffect(() => {
    if (!playing || userScrolledRef.current) return
    scrollToParagraph(activeIndex, true)
  }, [activeIndex, playing, scrollToParagraph])

  const startFromBeginning = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
    userScrolledRef.current = false
    setShowNow(false)
    scrollToParagraph(0, true)
    startOrBufferPlay()
  }, [scrollToParagraph, startOrBufferPlay])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused && !rebufferingRef.current) {
      if (audio.ended || audio.currentTime >= (audio.duration || TOTAL_DURATION) - 0.2 || audio.currentTime === 0) {
        startFromBeginning()
        return
      }
      userScrolledRef.current = false
      setShowNow(false)
      startOrBufferPlay()
    } else {
      rebufferingRef.current = false
      audio.pause()
      setPlaying(false)
      setLoading(false)
    }
  }, [startFromBeginning, startOrBufferPlay])

  const seekByClientX = useCallback((clientX: number, el: HTMLDivElement) => {
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const next = ratio * (duration || TOTAL_DURATION)
    if (audioRef.current) audioRef.current.currentTime = next
    setCurrentTime(next)
    userScrolledRef.current = false
    setShowNow(false)
  }, [duration])

  const progressRatio = Math.max(0, Math.min(1, currentTime / (duration || TOTAL_DURATION)))

  return (
    <div className={`mobile-story${dark ? ' is-dark' : ''}`}>
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="auto"
        onLoadedMetadata={e => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration)
          }
        }}
        onPlay={() => {
          const audio = audioRef.current
          if (!audio || !hasEnoughLeadBuffer(audio, 0.35)) {
            rebufferingRef.current = true
            setLoading(true)
            setPlaying(false)
            audio?.pause()
            return
          }
          setPlaying(true)
          setLoading(false)
        }}
        onPlaying={() => {
          rebufferingRef.current = false
          setPlaying(true)
          setLoading(false)
        }}
        onWaiting={() => {
          if (!audioRef.current?.paused || rebufferingRef.current) {
            rebufferingRef.current = true
            setLoading(true)
            setPlaying(false)
            audioRef.current?.pause()
          }
        }}
        onStalled={() => {
          const audio = audioRef.current
          if (audio && (!audio.paused || rebufferingRef.current) && !hasEnoughLeadBuffer(audio, 0.35)) {
            rebufferingRef.current = true
            setLoading(true)
            setPlaying(false)
            audio.pause()
          }
        }}
        onProgress={tryResumeFromRebuffer}
        onCanPlay={() => {
          tryResumeFromRebuffer()
          const audio = audioRef.current
          if (audio && !rebufferingRef.current && hasEnoughLeadBuffer(audio, 0.5)) {
            setLoading(false)
          }
        }}
        onCanPlayThrough={tryResumeFromRebuffer}
        onSeeked={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime)
          if (rebufferingRef.current) tryResumeFromRebuffer()
        }}
        onPause={() => {
          setPlaying(false)
          if (!rebufferingRef.current) setLoading(false)
        }}
        onEnded={() => {
          rebufferingRef.current = false
          setPlaying(false)
          setLoading(false)
          setShowNow(false)
        }}
        onError={() => {
          rebufferingRef.current = false
          setPlaying(false)
          setLoading(false)
        }}
      />

      <div className={`mobile-story-ring${fullscreen ? ' is-fullscreen' : ''}`}>
        <div className="mobile-story-card">
        {/* Compact Top Audio Controller so the story gets maximum space */}
        <div className="mobile-story-head">
          <div className="mobile-story-toprow">
            <h2 className="mobile-story-title">A little About Me</h2>
            <div className="mobile-story-topmeta">
              <button
                type="button"
                className="mobile-story-speed"
                onClick={() => setSpeedIndex(i => (i + 1) % SPEEDS.length)}
                aria-label={`Playback speed ${playbackRate}x`}
              >
                <span>{playbackRate}×</span>
              </button>
            </div>
          </div>

          <div className="mobile-story-player">
            <button
              type="button"
              className="mobile-story-play"
              onClick={togglePlay}
              aria-busy={loading}
              aria-label={loading ? 'Loading audio' : playing ? 'Pause A Little About Me' : 'Play A Little About Me'}
            >
              {loading ? (
                <span className="mobile-story-spinner" aria-hidden="true" />
              ) : playing ? (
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
              className="mobile-story-wave"
              role="slider"
              tabIndex={0}
              aria-label="Audio playback position"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onPointerDown={e => {
                scrubbingRef.current = true
                try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignore */ }
                seekByClientX(e.clientX, e.currentTarget)
              }}
              onPointerMove={e => {
                if (!scrubbingRef.current) return
                seekByClientX(e.clientX, e.currentTarget)
              }}
              onPointerUp={e => {
                scrubbingRef.current = false
                try {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId)
                  }
                } catch { /* ignore */ }
              }}
              onPointerCancel={() => { scrubbingRef.current = false }}
            >
              {MOBILE_WAVEFORM.map((h, i) => (
                <span
                  key={i}
                  className={`mobile-story-bar${i / (MOBILE_WAVEFORM.length - 1) <= progressRatio ? ' is-played' : ''}`}
                  style={{ height: `${Math.round(h * 100)}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Synced Captions */}
        <div className="mobile-story-lyrics-wrap">
          <div
            ref={scrollRef}
            className="mobile-story-lyrics"
            onScroll={() => {
              if (programmaticScrollRef.current) return
              const scroller = scrollRef.current
              if (!scroller) return
              if (isIdle) {
                if (scrollStartTopRef.current === null) scrollStartTopRef.current = scroller.scrollTop
                const travel = Math.abs(scroller.scrollTop - scrollStartTopRef.current)
                setPlayPillScale(Math.max(0, Math.min(1, 1 - travel / 110)))
                if (idleReturnTimerRef.current !== null) window.clearTimeout(idleReturnTimerRef.current)
                idleReturnTimerRef.current = window.setTimeout(() => {
                  scrollStartTopRef.current = scroller.scrollTop
                  setPlayPillScale(1)
                }, 2000)
                return
              }
              const activeEl = paraRefs.current[activeIndex]
              if (!activeEl) return
              const focusedTop = Math.max(0, activeEl.offsetTop - scroller.clientHeight * 0.28)
              const delta = scroller.scrollTop - focusedTop
              const away = Math.abs(delta) > scroller.clientHeight * 0.24
              userScrolledRef.current = away
              setShowNow(away)
              setNowPointUp(delta > 0)
            }}
          >
            {TIMED_PARAGRAPHS.map((para, pIdx) => {
              const isActive = pIdx === activeIndex
              const stateCls = !playing
                ? 'is-solid'
                : pIdx <= activeIndex
                  ? 'is-solid'
                  : pIdx === activeIndex + 1
                    ? 'is-near'
                    : 'is-far'
              return (
                <p
                  key={para.id}
                  ref={el => { paraRefs.current[pIdx] = el }}
                  className={`mobile-story-para ${stateCls}`}
                >
                  {para.words.map((w, wIdx) => {
                    const isHighlighterActive = playing && !loading
                    const isCurrent = isActive && isHighlighterActive && currentTime >= w.start && currentTime < w.end
                    const fillPct = isCurrent
                      ? Math.round(Math.max(0, Math.min(1, (currentTime - w.start) / Math.max(0.06, w.end - w.start))) * 100)
                      : 0
                    const cls = !isHighlighterActive
                      ? 'mobile-word is-solid'
                      : isActive
                        ? isCurrent
                          ? 'mobile-word is-current'
                          : currentTime >= w.end
                            ? 'mobile-word is-solid'
                            : 'mobile-word is-dim'
                        : 'mobile-word'
                    return (
                      <span
                        key={wIdx}
                        className={cls}
                        style={isCurrent ? ({ '--word-fill': `${fillPct}%` } as CSSProperties) : undefined}
                        onClick={() => {
                          if (audioRef.current) audioRef.current.currentTime = w.start
                          setCurrentTime(w.start)
                          userScrolledRef.current = false
                          setShowNow(false)
                          if (!playing) {
                            startOrBufferPlay()
                          }
                        }}
                      >
                        {w.text}{' '}
                      </span>
                    )
                  })}
                </p>
              )
            })}
          </div>

          {!isIdle && showNow ? (
            <button
              type="button"
              className="mobile-story-pill"
              onClick={() => {
                userScrolledRef.current = false
                setShowNow(false)
                scrollToParagraph(activeIndex, true)
              }}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                {nowPointUp ? (
                  <path d="M8 12.5V3.5M4.5 7 8 3.5 11.5 7" />
                ) : (
                  <path d="M8 3.5v9M4.5 9 8 12.5 11.5 9" />
                )}
              </svg>
              Now
            </button>
          ) : (!isIdle || playPillScale > 0.04) && (
            <button
              type="button"
              className="mobile-story-pill"
              style={isIdle ? { opacity: playPillScale, transform: `translateX(-50%) scale(${playPillScale})` } : undefined}
              onClick={togglePlay}
            >
              {playing || loading ? (
                <>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <rect x="4" y="3.5" width="2.8" height="9" rx="0.8" fill="currentColor" stroke="none" />
                    <rect x="9.2" y="3.5" width="2.8" height="9" rx="0.8" fill="currentColor" stroke="none" />
                  </svg>
                  Pause
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5 12.5 8 5 12.5V3.5Z" fill="currentColor" stroke="none" /></svg>
                  Play
                </>
              )}
            </button>
          )}

          <button
            type="button"
            className="mobile-story-fs-btn"
            onClick={() => setFullscreen(v => !v)}
            aria-pressed={fullscreen}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
            title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {fullscreen ? (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 2.5V6H2.5M10 2.5V6h3.5M6 13.5V10H2.5M10 13.5V10h3.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.5 6V2.5H6M13.5 6V2.5H10M2.5 10v3.5H6M13.5 10v3.5H10" />
              </svg>
            )}
          </button>
        </div>
      </div>
      </div>

      {/* Floating translucent iPhone-style Dock underneath the hero card */}
      <div className="mobile-story-dock" aria-label="Quick actions">
          <a href="/cv/Alatise_David_Professional_CV.pdf" target="_blank" rel="noreferrer" className="mobile-dock-item">
            <span className="mobile-dock-icon is-cv" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <path d="M5 9.5A3.5 3.5 0 0 1 8.5 6h6.4c1.5 0 2.6.6 3.5 1.8.8 1 1.7 1.4 3 1.4h10.1A3.5 3.5 0 0 1 35 12.7v18.8A3.5 3.5 0 0 1 31.5 35h-23A3.5 3.5 0 0 1 5 31.5V9.5Z" fill="#3da5ec" />
                <rect x="7" y="11.5" width="26" height="8" rx="2" fill="#fff" />
                <rect x="5" y="14.5" width="30" height="20.5" rx="4.5" fill="url(#cvFolderGrad)" />
                <defs>
                  <linearGradient id="cvFolderGrad" x1="0" y1="14" x2="0" y2="35" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#72c9f9" />
                    <stop offset="1" stopColor="#319be5" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span>My Resume</span>
          </a>

          <a href="https://wa.me/2349162825597" target="_blank" rel="noreferrer" className="mobile-dock-item">
            <span className="mobile-dock-icon is-wa" aria-hidden="true">
              <svg viewBox="0 0 427 427">
                <defs>
                  <linearGradient id="waGrad" x1="0" y1="0" x2="0" y2="427" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#06853a" />
                    <stop offset="1" stopColor="#4ac14b" />
                  </linearGradient>
                </defs>
                <path d="M356.46,427H70.54c-38.8,0-70.54-31.74-70.54-70.54V70.54C0,31.74,31.74,0,70.54,0h285.91c38.8,0,70.54,31.74,70.54,70.54v285.91c0,38.8-31.74,70.54-70.54,70.54Z" fill="url(#waGrad)" />
                <path d="M359.08,209.76c0,78.32-63.99,141.82-142.92,141.82-25.07,0-48.62-6.4-69.09-17.65l-79.14,25.15,25.8-76.09c-13.02-21.38-20.5-46.44-20.5-73.23,0-78.33,63.99-141.83,142.93-141.83,78.93,0,142.92,63.5,142.92,141.83h0ZM216.15,90.51c-66.28,0-120.17,53.48-120.17,119.24,0,26.08,8.5,50.25,22.89,69.91l-15.01,44.28,46.17-14.67c18.97,12.45,41.7,19.71,66.12,19.71,66.25,0,120.16-53.49,120.16-119.23,0-65.76-53.91-119.24-120.16-119.24h0ZM288.33,242.42c-.89-1.45-3.22-2.32-6.71-4.06-3.51-1.73-20.74-10.15-23.95-11.31-3.21-1.16-5.56-1.74-7.88,1.73-2.34,3.48-9.05,11.31-11.1,13.63-2.04,2.32-4.08,2.61-7.58.87-3.51-1.73-14.8-5.42-28.18-17.25-10.41-9.23-17.44-20.6-19.49-24.08-2.03-3.47-.2-5.35,1.53-7.09,1.58-1.56,3.51-4.06,5.26-6.08,1.76-2.04,2.34-3.49,3.51-5.81,1.17-2.32.59-4.34-.3-6.08-.87-1.73-7.88-18.84-10.8-25.81-2.9-6.95-5.83-6.69-7.88-6.69s-5.82.61-5.82.61c0,0-7.02.87-10.23,4.35-3.21,3.47-12.26,11.89-12.26,28.98s12.54,33.64,14.29,35.95c1.76,2.32,24.23,38.57,59.85,52.49,35.62,13.91,35.62,9.27,42.05,8.69,6.41-.57,20.72-8.4,23.65-16.52,2.92-8.12,2.92-15.09,2.05-16.53h0Z" fill="#fff" />
              </svg>
            </span>
            <span>WhatsApp</span>
          </a>

          <a href="mailto:hello@idavid.dev" className="mobile-dock-item">
            <span className="mobile-dock-icon is-mail" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <defs>
                  <linearGradient id="mailGrad" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#5ac8fa" />
                    <stop offset="1" stopColor="#0a84ff" />
                  </linearGradient>
                </defs>
                <rect width="40" height="40" rx="10" fill="url(#mailGrad)" />
                <rect x="8.5" y="12" width="23" height="16" rx="3" fill="#fff" />
                <path d="M10 13.8 20 21.2l10-7.4" fill="none" stroke="#0a84ff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>Mail</span>
          </a>

          <button
            type="button"
            className="mobile-dock-item"
            onClick={() => document.getElementById('built')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="mobile-dock-icon is-work" aria-hidden="true">
              <svg viewBox="0 0 40 40">
                <rect width="40" height="40" rx="10" fill={dark ? '#2c2c2e' : '#1d1d1f'} />
                <rect x="11" y="10" width="18" height="12" rx="3" fill="none" stroke="#fff" strokeWidth="1.8" />
                <path d="M20 25v6M16.5 28 20 31.5 23.5 28" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>My Works</span>
          </button>
      </div>

      <ScrollCue sectionId="top" targetId="built" label="Scroll down to projects I have built" />
    </div>
  )
}
