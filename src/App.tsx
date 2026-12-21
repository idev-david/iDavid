import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useTransform } from 'motion/react'
import { HelloLoader } from './HelloLoader'
import { loadDuoIllustrations, renderCoverSpread, renderOpenSpread } from './duo-screens'
import { FoldablePhone, PhoneBackground, useFoldablePhone } from './iphone-duo/FoldablePhone'
import { SelectedWorkCarousel, type CarouselProject } from './SelectedWorkCarousel'

const PhoneDevice = lazy(() => import('./iphone-duo/PhoneDevice').then(module => ({ default: module.PhoneDevice })))

type Project = CarouselProject

const projects: Project[] = [
  {
    id: 'zapiack', title: 'Zapiack', subtitle: 'Communications platform · Backend services',
    description: 'Contributed to API-driven communication workflows that bring email, SMS, and messaging automation into a unified platform.',
    stack: ['JavaScript', 'Node.js', 'Express', 'REST APIs', 'Webhooks', 'Git', 'GitHub'], type: 'Platform engineering',
  },
  { id: 'growli', title: 'Growli', subtitle: 'Mobile productivity · Product contribution', description: 'Helped build a productivity experience that pairs intentional screen time with focused tasks, progress, streaks, and social challenges.', stack: ['JavaScript', 'React Native', 'Expo', 'Git', 'GitHub'], type: 'Mobile application' },
  { id: 'mamba', title: 'Mamba.app', subtitle: 'TikTok Shop analytics · Full-stack contribution', description: 'Built frontend analytics experiences and contributed to backend work, connecting platform data to clear, useful product views.', stack: ['JavaScript', 'React', 'Node.js', 'API integration', 'HTML', 'CSS', 'Git'], type: 'Analytics platform' },
  { id: 'enlyte', title: 'Enlyte', subtitle: 'Software engineering · Contract contribution', description: 'Worked across frontend and backend features, connecting user-facing application workflows with services and APIs.', stack: ['JavaScript', 'React', 'Node.js', 'Python', 'API integration', 'Git', 'GitHub'], type: 'Product engineering' },
  { id: 'sydhustle', title: 'sydHustle', subtitle: 'Service marketplace · Software engineering', description: 'Contributed across marketplace features, backend services, payment flows, webhooks, and content moderation for iOS and Android.', stack: ['JavaScript', 'React Native', 'Node.js', 'Express', 'REST APIs', 'Webhooks', 'OpenAI Moderation API', 'Git', 'GitHub'], type: 'Live marketplace' },
  { id: 'homerun', title: 'HomeRun', subtitle: 'Mobile application · Frontend contribution', description: 'Developed mobile frontend experiences and API integrations that connect product workflows to backend services.', stack: ['JavaScript', 'React Native', 'API integration', 'Git'], type: 'Mobile application' },
  { id: 'idavid-portfolio', title: 'iDavid Portfolio', subtitle: 'Personal portfolio · Interactive 3D experience', description: 'An editorial portfolio with a live world clock, an interactive folding-phone hero, and a project explorer that connects tools to the work.', stack: ['React', 'TypeScript', 'HTML', 'CSS', 'Three.js', 'Motion', 'WebGL', 'Vite'], type: 'Personal project' },
  { id: 'kolomoni', title: 'Kolomoni', subtitle: 'POS systems · Quality engineering', description: 'Tested POS workflows, reported reproducible issues, and supported functional and regression checks to improve operational reliability.', stack: ['Functional testing', 'Regression testing', 'POS testing', 'Bug reporting'], type: 'Quality engineering' },
  { id: 'eposnow', title: 'Eposnow', subtitle: 'Remote software testing · QA contribution', description: 'Checked software features and user workflows, documented defects, and communicated findings to support release quality.', stack: ['Functional testing', 'Bug reporting'], type: 'Quality engineering' },
]

const skills = ['JavaScript', 'React', 'Next.js', 'HTML', 'CSS', 'TypeScript', 'React Native', 'Expo', 'Node.js', 'Express', 'Python', 'REST APIs', 'API integration', 'Webhooks', 'Three.js', 'Motion', 'WebGL', 'Vite', 'Git', 'GitHub', 'Claude Code', 'OpenAI Moderation API', 'AI agent workflows', 'Functional testing', 'Regression testing', 'POS testing', 'Bug reporting']

function FoldModeSwitch() {
  const { progress, setValue, goTo } = useFoldablePhone()
  // Portrait rotation paused for now
  // const { orientation, toggleOrientation } = useFoldablePhone()
  const [open, setOpen] = useState(progress.get() >= 0.5)
  // const [portrait, setPortrait] = useState(orientation.get() >= 0.5)
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ startX: number; moved: boolean } | null>(null)
  const thumbX = useTransform(progress, [0, 1], ['0%', '100%'])
  const closedOpacity = useTransform(progress, [0, 1], [1, 0.52])
  const openOpacity = useTransform(progress, [0, 1], [0.52, 1])
  // const rotateDeg = useTransform(orientation, [0, 1], [0, 90])

  useMotionValueEvent(progress, 'change', value => setOpen(value >= 0.5))
  // useMotionValueEvent(orientation, 'change', value => setPortrait(value >= 0.5))

  const valueFromClientX = (clientX: number, snap = false) => {
    const rect = track.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return 0
    const pad = 5
    const inner = Math.max(1, rect.width - pad * 2)
    const raw = (clientX - rect.left - pad) / inner
    if (snap) return raw < 0.5 ? 0 : 1
    return Math.max(0, Math.min(1, (raw - 0.25) / 0.5))
  }

  return <div className="duo-controls">
    {/* Portrait rotation toggle paused for now
    <button
      type="button"
      className={`duo-rotate-button${portrait ? ' is-portrait' : ''}`}
      aria-label={portrait ? 'Rotate to landscape' : 'Rotate to portrait'}
      aria-pressed={portrait}
      title={portrait ? 'Rotate to landscape (or drag vertically on phone)' : 'Rotate to portrait (or drag vertically on phone)'}
      onClick={event => toggleOrientation(event.detail === 0)}
    >
      <motion.svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ rotate: rotateDeg }}
      >
        <rect x="4" y="7" width="16" height="10" rx="2.5" />
      </motion.svg>
      <span>{portrait ? 'Portrait' : 'Landscape'}</span>
    </button>
    */}
    <div
      ref={track}
      className="duo-mode-switch"
      role="group"
      aria-label="iPhone Duo fold state"
      onPointerDown={event => {
        if (event.button !== 0) return
        drag.current = { startX: event.clientX, moved: false }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={event => {
        if (!drag.current) return
        if (!drag.current.moved && Math.abs(event.clientX - drag.current.startX) < 5) return
        drag.current.moved = true
        setValue(valueFromClientX(event.clientX))
      }}
      onPointerUp={event => {
        const state = drag.current
        drag.current = null
        if (!state) return
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
        if (!state.moved) {
          goTo(valueFromClientX(event.clientX, true), false)
        }
      }}
      onPointerCancel={() => { drag.current = null }}
    >
      <motion.span className="duo-mode-thumb" aria-hidden="true" style={{ x: thumbX }} />
      <motion.button
        type="button"
        className={!open ? 'is-active' : ''}
        style={{ opacity: closedOpacity }}
        aria-pressed={!open}
        onClick={event => { if (event.detail === 0) goTo(0, true) }}
      >
        <span className="duo-mode-icon duo-mode-icon-closed" aria-hidden="true" />
        <span>Closed</span>
      </motion.button>
      <motion.button
        type="button"
        className={open ? 'is-active' : ''}
        style={{ opacity: openOpacity }}
        aria-pressed={open}
        onClick={event => { if (event.detail === 0) goTo(1, true) }}
      >
        <span className="duo-mode-icon duo-mode-icon-open" aria-hidden="true" />
        <span>Open</span>
      </motion.button>
    </div>
  </div>
}

function AutoOpen({ active }: { active: boolean }) {
  const { toggle } = useFoldablePhone()
  const opened = useRef(false)
  const currentToggle = useRef(toggle)
  currentToggle.current = toggle
  useEffect(() => {
    if (!active || opened.current) return
    opened.current = true
    const timer = window.setTimeout(() => currentToggle.current(), 420)
    return () => window.clearTimeout(timer)
  }, [active])
  return null
}

const SOUND_URLS = {
  open: '/sounds/UIAlert.mp3',
  closed: '/sounds/UIClick.mp3',
} as const

type SoundEndpoint = keyof typeof SOUND_URLS

function getAudioContextConstructor(): typeof AudioContext | undefined {
  if (typeof window === 'undefined') return undefined
  return window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [deviceReady, setDeviceReady] = useState(false)
  const [helloComplete, setHelloComplete] = useState(false)
  const [loaderLeaving, setLoaderLeaving] = useState(false)
  const [loaderVisible, setLoaderVisible] = useState(true)
  // Preload and decode the phone cues via Web Audio so playback never waits on
  // `<audio>` readyState/seeking. If the browser still blocks un-gestured
  // autoplay, queue the cue and unlock automatically on the first interaction.
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [soundBlocked, setSoundBlocked] = useState(false)
  const soundEnabledRef = useRef(true)
  soundEnabledRef.current = soundEnabled
  const soundBlockedRef = useRef(false)
  soundBlockedRef.current = soundBlocked
  const [minuteKey, setMinuteKey] = useState(() => Math.floor(Date.now() / 60000))
  const [assets, setAssets] = useState<[HTMLImageElement | null, HTMLImageElement | null] | null>(null)
  const [screen, setScreen] = useState('')
  const [cover, setCover] = useState('')
  const audioContextRef = useRef<AudioContext | null>(null)
  const rawSoundsRef = useRef<Partial<Record<SoundEndpoint, ArrayBuffer>>>({})
  const decodedSoundsRef = useRef<Partial<Record<SoundEndpoint, AudioBuffer>>>({})
  const decodingSoundsRef = useRef<Partial<Record<SoundEndpoint, Promise<AudioBuffer | null>>>>({})
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null)
  const lastPhoneEndpoint = useRef<SoundEndpoint | null>('closed')
  const pendingPhoneSound = useRef<SoundEndpoint | null>(null)

  const stopActiveSound = useCallback(() => {
    const source = activeSourceRef.current
    if (!source) return
    activeSourceRef.current = null
    try {
      source.stop()
    } catch {
      // Source may have already finished.
    }
    source.disconnect()
  }, [])

  const getAudioContext = useCallback(() => {
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      return audioContextRef.current
    }
    const AudioCtx = getAudioContextConstructor()
    if (!AudioCtx) return null
    const ctx = new AudioCtx()
    audioContextRef.current = ctx
    return ctx
  }, [])

  const ensureDecoded = useCallback((endpoint: SoundEndpoint): Promise<AudioBuffer | null> => {
    const existing = decodedSoundsRef.current[endpoint]
    if (existing) return Promise.resolve(existing)
    const inFlight = decodingSoundsRef.current[endpoint]
    if (inFlight) return inFlight

    const promise = (async () => {
      const ctx = getAudioContext()
      if (!ctx) return null
      let raw = rawSoundsRef.current[endpoint]
      if (!raw) {
        const response = await fetch(SOUND_URLS[endpoint])
        if (!response.ok) return null
        raw = await response.arrayBuffer()
        rawSoundsRef.current[endpoint] = raw
      }
      const buffer = await ctx.decodeAudioData(raw.slice(0))
      if (ctx.state === 'closed' || audioContextRef.current !== ctx) return null
      decodedSoundsRef.current[endpoint] = buffer
      return buffer
    })().catch(() => null).finally(() => {
      delete decodingSoundsRef.current[endpoint]
    })

    decodingSoundsRef.current[endpoint] = promise
    return promise
  }, [getAudioContext])

  const startBuffer = useCallback((ctx: AudioContext, buffer: AudioBuffer) => {
    stopActiveSound()
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.connect(ctx.destination)
    activeSourceRef.current = source
    source.onended = () => {
      if (activeSourceRef.current === source) activeSourceRef.current = null
      source.disconnect()
    }
    source.start(0, 0, Math.min(2, buffer.duration))
  }, [stopActiveSound])

  const playPhoneSound = useCallback((endpoint: SoundEndpoint, force = false) => {
    if (!soundEnabledRef.current && !force) {
      pendingPhoneSound.current = endpoint
      return
    }
    const ctx = getAudioContext()
    if (!ctx) return

    const buffer = decodedSoundsRef.current[endpoint]
    if (ctx.state === 'running' && buffer) {
      pendingPhoneSound.current = null
      setSoundBlocked(false)
      startBuffer(ctx, buffer)
      return
    }

    // Queue immediately so we can play as soon as decode/resume completes.
    pendingPhoneSound.current = endpoint
    const resumeAttempt = ctx.state === 'suspended' ? ctx.resume().catch(() => undefined) : Promise.resolve()

    void Promise.all([resumeAttempt, ensureDecoded(endpoint)]).then(([, decoded]) => {
      if (!soundEnabledRef.current && !force) return
      if (ctx.state !== 'running') {
        setSoundBlocked(true)
        return
      }
      setSoundBlocked(false)
      // Only play the latest queued cue so rapid toggles don't overlap stale sounds.
      if (decoded && (pendingPhoneSound.current === endpoint || force)) {
        pendingPhoneSound.current = null
        startBuffer(ctx, decoded)
      }
    })
  }, [ensureDecoded, getAudioContext, startBuffer])

  const handlePhoneProgress = useCallback((value: number) => {
    if (value > 0.001 && value < 0.999) {
      lastPhoneEndpoint.current = null
      return
    }
    const endpoint: SoundEndpoint = value >= 0.999 ? 'open' : 'closed'
    if (lastPhoneEndpoint.current === endpoint) return
    lastPhoneEndpoint.current = endpoint
    playPhoneSound(endpoint)
  }, [playPhoneSound])

  const enablePhoneSounds = useCallback(() => {
    if (soundEnabledRef.current && !soundBlockedRef.current) {
      setSoundEnabled(false)
      setSoundBlocked(false)
      pendingPhoneSound.current = null
      stopActiveSound()
      return
    }
    setSoundEnabled(true)
    const ctx = getAudioContext()
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (ctx.state === 'running') setSoundBlocked(false)
      }).catch(() => undefined)
    }
    void ensureDecoded('open')
    void ensureDecoded('closed')
    const pending = pendingPhoneSound.current
    if (pending) {
      pendingPhoneSound.current = null
      playPhoneSound(pending, true)
    } else if (ctx && ctx.state === 'running') {
      setSoundBlocked(false)
    }
  }, [ensureDecoded, getAudioContext, playPhoneSound, stopActiveSound])

  // Pre-fetch and decode both sound files immediately on mount so they're ready
  // before the hello animation finishes and the phone opens.
  useEffect(() => {
    let cancelled = false
    for (const endpoint of ['open', 'closed'] as const) {
      void ensureDecoded(endpoint).then(buffer => {
        if (cancelled || !buffer) return
        const ctx = audioContextRef.current
        if (
          soundEnabledRef.current &&
          pendingPhoneSound.current === endpoint &&
          ctx?.state === 'running'
        ) {
          pendingPhoneSound.current = null
          setSoundBlocked(false)
          startBuffer(ctx, buffer)
        }
      })
    }
    return () => {
      cancelled = true
    }
  }, [ensureDecoded, startBuffer])

  useEffect(() => {
    const handleGesture = (event: Event) => {
      if (!soundEnabledRef.current) return
      const target = event.target
      if (target instanceof Element && target.closest('.sound-toggle')) return

      const ctx = getAudioContext()
      if (!ctx) return
      const pending = pendingPhoneSound.current
      if (ctx.state === 'running' && !pending && !soundBlockedRef.current) return

      const resumePromise = ctx.state === 'suspended' ? ctx.resume().catch(() => undefined) : Promise.resolve()
      void resumePromise.then(() => {
        if (ctx.state === 'running') setSoundBlocked(false)
        if (pending && soundEnabledRef.current && ctx.state === 'running') {
          pendingPhoneSound.current = null
          playPhoneSound(pending)
        }
      })
    }

    const listenerOptions: AddEventListenerOptions = { capture: true, passive: true }
    window.addEventListener('pointerdown', handleGesture, listenerOptions)
    window.addEventListener('touchstart', handleGesture, listenerOptions)
    window.addEventListener('keydown', handleGesture, listenerOptions)
    return () => {
      window.removeEventListener('pointerdown', handleGesture, listenerOptions)
      window.removeEventListener('touchstart', handleGesture, listenerOptions)
      window.removeEventListener('keydown', handleGesture, listenerOptions)
    }
  }, [getAudioContext, playPhoneSound])

  useEffect(() => () => {
    stopActiveSound()
    decodingSoundsRef.current = {}
    decodedSoundsRef.current = {}
    const ctx = audioContextRef.current
    audioContextRef.current = null
    if (ctx && ctx.state !== 'closed') {
      void ctx.close().catch(() => undefined)
    }
  }, [stopActiveSound])

  useEffect(() => {
    let active = true
    loadDuoIllustrations().then(loaded => {
      if (active) setAssets(loaded)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (loaderVisible) return
    setMinuteKey(Math.floor(Date.now() / 60000))
    const timer = window.setInterval(() => setMinuteKey(Math.floor(Date.now() / 60000)), 15000)
    return () => window.clearInterval(timer)
  }, [loaderVisible])

  useEffect(() => {
    const timestamp = minuteKey * 60000
    const [deskImg, loungeImg] = assets ?? [null, null]
    setScreen(renderOpenSpread(timestamp, deskImg, loungeImg, dark))
    setCover(renderCoverSpread(timestamp, loungeImg, dark))
  }, [minuteKey, assets, dark])

  useEffect(() => {
    if (!helloComplete) return
    setLoaderLeaving(true)
    const timer = window.setTimeout(() => setLoaderVisible(false), 550)
    return () => window.clearTimeout(timer)
  }, [helloComplete])

  const handleHelloComplete = useCallback(() => setHelloComplete(true), [])
  const visibleProjects = selectedSkill ? projects.filter(project => project.stack.includes(selectedSkill)) : projects
  return <main className={`portfolio ${dark ? 'portfolio-dark' : ''}`}>
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="iDavid home"><img src="/id-logo.svg" alt="" /><span>iDavid</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#skills">Expertise</a><a href="#contact">Contact</a></nav>
      <a className="availability" href="#contact"><span /> Available for select projects</a>
    </header>

    <section className="hero" id="top" aria-label="Interactive iPhone Duo">
      <div className="device-stage" aria-label="Interactive iPhone Duo project preview">
        <FoldablePhone defaultValue={0} duration={3.1} className="portfolio-phone" onValueChange={handlePhoneProgress}>
          <AutoOpen active={deviceReady && !loaderVisible} />
          <PhoneBackground data-background="Studio" />
          <Suspense fallback={<div className="duo-device" aria-hidden="true" />}>
            {screen && cover && <PhoneDevice modelSrc="/models/iphone-duo.glb" screenSrc={screen} coverSrc={cover} rotation={0} exposure={1.12} blur={44} parallax={1} onReady={() => setDeviceReady(true)} />}
          </Suspense>
          <FoldModeSwitch />
        </FoldablePhone>
      </div>
    </section>

    <section className="skills-section section-shell" id="skills">
      <div className="section-heading"><div><p className="eyebrow">The tools behind the work</p><h2>Built with intention<span>.</span></h2></div><p className="section-aside">Select a tool to see the projects where it comes to life.</p></div>
      <div className="skill-carousel" aria-label="Languages and technologies">
        {skills.map((skill, index) => <button className={`skill-card${selectedSkill === skill ? ' active' : ''}`} type="button" key={skill} aria-label={`${skill}: ${projects.filter(project => project.stack.includes(skill)).length} associated projects`} onClick={() => { setSelectedSkill(selectedSkill === skill ? null : skill); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>
          <span className="skill-index">{String(index + 1).padStart(2, '0')}</span><span className="skill-name">{skill}</span><span className="skill-count">{projects.filter(project => project.stack.includes(skill)).length} {projects.filter(project => project.stack.includes(skill)).length === 1 ? 'project' : 'projects'}</span><span className="skill-arrow" aria-hidden="true">↗</span>
        </button>)}
      </div>
      <p className="skill-hint">Hover to preview project count <span>·</span> Select to filter work</p>
    </section>

    <SelectedWorkCarousel
      projects={visibleProjects}
      selectedSkill={selectedSkill}
      onClearFilter={() => setSelectedSkill(null)}
    />

    <section className="contact-section" id="contact">
      <div className="contact-inner"><p className="eyebrow">Have something in mind?</p><h2>Let’s make it<br /><span>mean something.</span></h2><a className="contact-link" href="mailto:hello@idavid.dev">Start a conversation <span>↗</span></a></div>
      <div className="contact-bottom"><span>Just David · Independent software engineer</span><div className="footer-links"><a href="mailto:hello@idavid.dev">Email</a><a href="https://www.linkedin.com/in/idevdavid" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/ozoneeT" target="_blank" rel="noreferrer">GitHub</a><a href="#top">Back to top ↑</a></div></div>
    </section>
    <footer className="site-footer"><span>© {new Date().getFullYear()} iDavid</span><span>Made with curiosity and care.</span><span>Designed for people, not just pixels.</span></footer>

    <button className="theme-toggle" type="button" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}><span />{dark ? 'Light' : 'Dark'}</button>
    <button className="sound-toggle" type="button" onClick={enablePhoneSounds} aria-pressed={soundEnabled && !soundBlocked} aria-label={soundEnabled && !soundBlocked ? 'Turn phone sounds off' : 'Enable phone sounds'}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8h3l4-3v10l-4-3H3z" /><path className={soundEnabled && !soundBlocked ? 'sound-wave is-on' : 'sound-wave'} d="M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" /></svg>{!soundEnabled ? 'Sound off' : soundBlocked ? 'Tap sound' : 'Sound on'}</button>
    {loaderVisible && <HelloLoader leaving={loaderLeaving} onCycle={handleHelloComplete} />}
  </main>
}
