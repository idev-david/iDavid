import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useTransform } from 'motion/react'
import { HelloLoader } from './HelloLoader'
import { getCoverIconAt, loadDuoIllustrations, renderCoverSpread, renderOpenSpread } from './duo-screens'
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
  const [phoneOverlay, setPhoneOverlay] = useState<'time' | 'search' | 'wifi' | null>(null)
  const [openSkillFolder, setOpenSkillFolder] = useState<string | null>(null)
  const [phoneTime, setPhoneTime] = useState(() => new Date())
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)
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
    setCover(renderCoverSpread(timestamp, dark))
  }, [minuteKey, assets, dark])

  useEffect(() => {
    if (!helloComplete) return
    setLoaderLeaving(true)
    const timer = window.setTimeout(() => setLoaderVisible(false), 550)
    return () => window.clearTimeout(timer)
  }, [helloComplete])

  useEffect(() => {
    if (!phoneOverlay && !openSkillFolder) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPhoneOverlay(null)
        setOpenSkillFolder(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phoneOverlay, openSkillFolder])

  useEffect(() => {
    if (phoneOverlay !== 'time') return
    const update = () => setPhoneTime(new Date())
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [phoneOverlay])

  useEffect(() => {
    if (phoneOverlay !== 'search') return
    const timer = window.setTimeout(() => searchInputRef.current?.focus(), 40)
    return () => window.clearTimeout(timer)
  }, [phoneOverlay])

  const handleHelloComplete = useCallback(() => setHelloComplete(true), [])
  const visibleProjects = selectedSkill ? projects.filter(project => project.stack.includes(selectedSkill)) : projects
  const folderProjects = openSkillFolder ? projects.filter(project => project.stack.includes(openSkillFolder)) : []
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const searchResults = normalizedQuery ? [
    ...projects.filter(project => `${project.title} ${project.subtitle} ${project.description} ${project.type} ${project.stack.join(' ')}`.toLocaleLowerCase().includes(normalizedQuery)).map(project => ({
      title: project.title,
      detail: `${project.type} · ${project.stack.slice(0, 3).join(', ')}`,
      target: project.id,
      kind: 'Project',
    })),
    ...skills.filter(skill => skill.toLocaleLowerCase().includes(normalizedQuery)).map(skill => ({
      title: skill,
      detail: `${projects.filter(project => project.stack.includes(skill)).length} associated projects`,
      target: 'skills',
      kind: 'Skill',
    })),
    ...[
      { title: 'Work', detail: 'Selected projects and experience', target: 'work', kind: 'Section' },
      { title: 'Expertise', detail: 'Languages and technologies', target: 'skills', kind: 'Section' },
      { title: 'Contact', detail: 'Start a conversation', target: 'contact', kind: 'Section' },
      { title: 'Just David', detail: 'Independent software engineer', target: 'contact', kind: 'Profile' },
      { title: 'Email', detail: 'hello@idavid.dev', target: 'mailto:hello@idavid.dev', kind: 'Link' },
      { title: 'LinkedIn', detail: 'Professional profile', target: 'https://www.linkedin.com/in/idevdavid', kind: 'Link' },
      { title: 'GitHub', detail: 'Code and repositories', target: 'https://github.com/ozoneeT', kind: 'Link' },
      { title: 'WhatsApp', detail: 'Message David', target: 'https://web.whatsapp.com/', kind: 'Link' },
      { title: 'Spotify', detail: 'Spotify profile', target: 'https://open.spotify.com/', kind: 'Link' },
      { title: 'X', detail: 'Social profile', target: 'https://x.com/', kind: 'Link' },
    ].filter(item => `${item.title} ${item.detail}`.toLocaleLowerCase().includes(normalizedQuery)),
  ].slice(0, 12) : []

  const openSearchResult = (target: string, kind: string, title: string) => {
    setPhoneOverlay(null)
    if (kind === 'Link') {
      if (target.startsWith('mailto:')) window.location.href = target
      else window.open(target, '_blank', 'noopener,noreferrer')
      return
    }
    if (kind === 'Skill') setSelectedSkill(title)
    else if (target === 'work') setSelectedSkill(null)
    window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: target === 'skills' ? 'start' : 'center' }), 80)
  }

  const dateParts = (timeZone?: string) => {
    const options = (extra: Intl.DateTimeFormatOptions = {}) => new Intl.DateTimeFormat(undefined, { ...(timeZone ? { timeZone } : {}), ...extra })
    return {
      date: options({ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(phoneTime),
      time: options({ hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true }).format(phoneTime),
      zone: options({ timeZoneName: 'long' }).formatToParts(phoneTime).find(part => part.type === 'timeZoneName')?.value ?? 'Local time zone',
      offset: options({ timeZoneName: 'longOffset' }).formatToParts(phoneTime).find(part => part.type === 'timeZoneName')?.value ?? '',
      id: timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
    }
  }
  const visitorDate = dateParts()
  const davidDate = dateParts('Africa/Lagos')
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
            {screen && cover && <PhoneDevice modelSrc="/models/iphone-duo.glb" screenSrc={screen} coverSrc={cover} rotation={0} exposure={1.12} blur={44} parallax={1} onReady={() => setDeviceReady(true)} isScreenIconAt={(u, v, isCover) => isCover && getCoverIconAt(u * 1024, v * 1488) !== null} onScreenIconTap={(u, v, isCover) => {
              if (!isCover) return false
              const icon = getCoverIconAt(u * 1024, v * 1488)
              if (!icon) return false
              if (icon === 'visitor-time' || icon === 'david-time' || icon === 'status-time') {
                setPhoneTime(new Date())
                setPhoneOverlay('time')
                return true
              }
              if (icon === 'search') {
                setSearchQuery('')
                setPhoneOverlay('search')
                return true
              }
              if (icon === 'wifi') {
                setPhoneOverlay('wifi')
                return true
              }
              if (icon === 'pages-home' || icon === 'pages-work') {
                const target = icon === 'pages-home' ? 'top' : 'work'
                document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                return true
              }
              const projectId = icon === 'sydhustle' ? 'sydhustle' : icon === 'homerun' ? 'homerun' : null
              if (projectId) {
                document.getElementById(projectId)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                return true
              }
              if (icon === 'notes') {
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                return true
              }
              const destinations: Partial<Record<typeof icon, string>> = {
                whatsapp: 'https://web.whatsapp.com/',
                linkedin: 'https://www.linkedin.com/in/idevdavid',
                github: 'https://github.com/ozoneeT',
                x: 'https://x.com/',
                mail: 'mailto:hello@idavid.dev',
                spotify: 'https://open.spotify.com/',
              }
              const destination = destinations[icon]
              if (!destination) return false
              if (destination.startsWith('mailto:')) window.location.href = destination
              else window.open(destination, '_blank', 'noopener,noreferrer')
              return true
            }} />}
          </Suspense>
          <FoldModeSwitch />
        </FoldablePhone>
      </div>
    </section>

    <section className="skills-section section-shell" id="skills">
      <div className="section-heading"><div><p className="eyebrow">The tools behind the work</p><h2>Built with intention<span>.</span></h2></div><p className="section-aside">Open a tool folder to explore the projects built with it.</p></div>
      <div className="skill-folder-grid" aria-label="Languages and technologies">
        {skills.map(skill => {
          const associatedProjects = projects.filter(project => project.stack.includes(skill))
          const previewProjects = associatedProjects.slice(0, 3)
          return <button className={`skill-folder${selectedSkill === skill ? ' active' : ''}`} type="button" key={skill} aria-label={`Open ${skill} folder, ${associatedProjects.length} associated projects`} aria-haspopup="dialog" onClick={() => setOpenSkillFolder(skill)}>
            <span className="skill-folder-art" aria-hidden="true">
              <span className="skill-folder-body">
                <svg className="skill-folder-back" viewBox="0 0 456 386" aria-hidden="true">
                  <path d="M0 34C0 15.222 15.222 0 34 0h112c20 0 28 6 35 16s15 16 34 16h209c17.673 0 32 14.327 32 32v290c0 17.673-14.327 32-32 32H32c-17.673 0-32-14.327-32-32Z" />
                </svg>
                <span className={`skill-folder-preview count-${previewProjects.length}`}>
                  {previewProjects.map((project, previewIndex) => (
                    <span className={`skill-folder-thumb thumb-${previewIndex + 1}`} key={project.id}>
                      <img src={`/work/${project.id}.jpg`} alt="" />
                    </span>
                  ))}
                </span>
                <span className="skill-folder-front">
                  <svg className="skill-folder-glyph" viewBox="0 0 48 40" aria-hidden="true">
                    <rect className="glyph-back" x="5" y="7" width="23" height="18" rx="5" transform="rotate(-9 16.5 16)" />
                    <rect className="glyph-front" x="19" y="13" width="23" height="18" rx="5" />
                  </svg>
                </span>
              </span>
            </span>
            <span className="skill-folder-label">{skill}</span>
            <span className="skill-folder-count">{associatedProjects.length} {associatedProjects.length === 1 ? 'project' : 'projects'}</span>
          </button>
        })}
      </div>
      <p className="skill-hint">Hover a folder to preview its projects <span>·</span> Open one to explore the work</p>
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
    {openSkillFolder && <div className="skill-folder-backdrop" onClick={() => setOpenSkillFolder(null)}>
      <section className="skill-folder-modal" role="dialog" aria-modal="true" aria-labelledby="skill-folder-title" onClick={event => event.stopPropagation()}>
        <button className="skill-folder-close" type="button" onClick={() => setOpenSkillFolder(null)} aria-label="Close folder preview">×</button>
        <div className="skill-folder-modal-header">
          <p className="phone-overlay-kicker">Tool folder · {folderProjects.length} {folderProjects.length === 1 ? 'project' : 'projects'}</p>
          <h2 id="skill-folder-title">{openSkillFolder}</h2>
          <p>{folderProjects.length ? `A closer look at the work built with ${openSkillFolder}.` : `This skill is part of the toolkit. Project mappings for ${openSkillFolder} are not listed yet.`}</p>
        </div>
        {folderProjects.length > 0 ? <div className="skill-folder-projects">
          {folderProjects.map((project, index) => <button type="button" className="skill-folder-project" key={project.id} onClick={() => {
            setSelectedSkill(openSkillFolder)
            setOpenSkillFolder(null)
            window.setTimeout(() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
          }}>
            <span className="skill-folder-project-image"><img src={`/work/${project.id}.jpg`} alt="" loading={index > 1 ? 'lazy' : undefined} /></span>
            <span className="skill-folder-project-copy"><span>{project.type}</span><strong>{project.title}</strong><small>{project.subtitle}</small><span className="skill-folder-project-stack">{project.stack.slice(0, 5).join(' · ')}</span></span>
            <span className="skill-folder-project-arrow" aria-hidden="true">↗</span>
          </button>)}
        </div> : <div className="skill-folder-no-projects"><span>⌘</span><p>No named projects are currently mapped to this tool. The folder is ready for future work.</p></div>}
        <div className="skill-folder-modal-footer"><span>iDavid · Tools behind the work</span><button type="button" onClick={() => { setSelectedSkill(folderProjects.length ? openSkillFolder : null); setOpenSkillFolder(null); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{folderProjects.length ? `Show all ${openSkillFolder} work` : 'Browse all projects'} <span aria-hidden="true">↗</span></button></div>
      </section>
    </div>}
    {phoneOverlay && <div className="phone-overlay-backdrop" onClick={() => setPhoneOverlay(null)}>
      <section className="phone-overlay" role="dialog" aria-modal="true" aria-labelledby="phone-overlay-title" onClick={event => event.stopPropagation()}>
        <button className="phone-overlay-close" type="button" onClick={() => setPhoneOverlay(null)} aria-label="Close">×</button>
        {phoneOverlay === 'time' && <>
          <p className="phone-overlay-kicker">World clock · Live details</p>
          <h2 id="phone-overlay-title">Time, fully explained.</h2>
          <p className="phone-overlay-intro">Both clocks update live. Yours follows this browser’s time zone; Mine stays on David’s West Africa Time.</p>
          <div className="time-detail-grid">
            {[{ label: 'Yours · visitor local time', data: visitorDate }, { label: 'Mine · David’s time', data: davidDate }].map(({ label, data }) => <article className="time-detail-card" key={label}>
              <span>{label}</span><strong>{data.time}</strong><b>{data.date}</b>
              <dl><div><dt>Time zone</dt><dd>{data.zone}</dd></div><div><dt>Zone ID</dt><dd>{data.id}</dd></div><div><dt>UTC offset</dt><dd>{data.offset || 'UTC offset unavailable'}</dd></div></dl>
            </article>)}
          </div>
          <p className="phone-overlay-footnote">Current date and time are read from your device clock. Daylight saving time is applied automatically where relevant.</p>
        </>}
        {phoneOverlay === 'search' && <>
          <p className="phone-overlay-kicker">iDavid · Portfolio search</p>
          <h2 id="phone-overlay-title">Find something.</h2>
          <label className="portfolio-search-box"><span aria-hidden="true">⌕</span><input ref={searchInputRef} value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Search projects, skills, and sections" aria-label="Search the portfolio" /><kbd>ESC</kbd></label>
          <div className="portfolio-search-results" aria-live="polite">
            {!normalizedQuery && <p className="search-empty">Search across projects, tools, experience, and portfolio sections.</p>}
            {normalizedQuery && searchResults.length === 0 && <p className="search-empty">No matches for “{searchQuery.trim()}”. Try a project, skill, or section name.</p>}
            {searchResults.map((result, index) => <button type="button" className="portfolio-search-result" key={`${result.kind}-${result.title}-${index}`} onClick={() => openSearchResult(result.target, result.kind, result.title)}><span className="search-result-kind">{result.kind}</span><span className="search-result-copy"><strong>{result.title}</strong><small>{result.detail}</small></span><span aria-hidden="true">↗</span></button>)}
          </div>
        </>}
        {phoneOverlay === 'wifi' && <>
          <p className="phone-overlay-kicker">Device status</p>
          <h2 id="phone-overlay-title">You’re connected.</h2>
          <p className="phone-overlay-intro">The Wi-Fi and page indicators are part of the iPhone Duo preview. The portfolio itself is ready to explore.</p>
          <div className="status-detail"><span className="status-detail-dot" />Portfolio preview online<span>Interactive device · 2 screens</span></div>
        </>}
      </section>
    </div>}
    {loaderVisible && <HelloLoader leaving={loaderLeaving} onCycle={handleHelloComplete} />}
  </main>
}
