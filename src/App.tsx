import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useTransform } from 'motion/react'
import { HelloLoader } from './HelloLoader'
import { getCoverIconAt, loadDuoIllustrations, renderCoverSpread, renderOpenSpread } from './duo-screens'
import { FoldablePhone, PhoneBackground, useFoldablePhone } from './iphone-duo/FoldablePhone'
import { getProjectArtwork, getProjectBackdrop, isPhonePortraitProject, SelectedWorkCarousel, type CarouselProject } from './SelectedWorkCarousel'
import { BuiltProjectsSection } from './BuiltProjectsSection'
import { ProjectInquiryModal } from './ProjectInquiryModal'
import { ScrollCue } from './ScrollCue'
import { createStoryLiveScreen } from './story-canvas'
import { ToolLogo } from './ToolLogos'
import { PhoneFallbackDevice } from './iphone-duo/PhoneFallbackDevice'
import { MobileStoryHero } from './MobileStoryHero'

const PhoneDevice = lazy(() => import('./iphone-duo/PhoneDevice').then(module => ({ default: module.PhoneDevice })))

type Project = CarouselProject

const projects: Project[] = [
  {
    id: 'careerflow',
    title: 'Careerflow',
    subtitle: 'AI Resume & Application Tailoring Workspace',
    description:
      'An AI-powered job application workspace built with Next.js, Supabase, and OpenAI, parsing uploaded PDF/DOCX CVs, matching requirements against job descriptions, and drafting role-specific resumes and cover letters without inventing experience.',
    stack: ['Next.js', 'TypeScript', 'React', 'REST APIs', 'AI agent workflows'],
    type: 'Full-Stack · AI',
    url: 'https://idavid.dev/careerflow',
  },
  {
    id: 'youtube-downloader',
    title: 'YTDL: YouTube Downloader',
    subtitle: 'FastAPI · yt-dlp · FFmpeg on VPS',
    description: 'Full-stack YouTube video and audio extractor backed by a Python FastAPI + yt-dlp + FFmpeg worker running on a dedicated VPS, streaming 1080p/4K MP4 and 192kbps MP3 directly to the browser.',
    stack: ['Python', 'FastAPI', 'REST APIs', 'TypeScript', 'React'],
    type: 'Media utility',
    url: 'https://idavid.dev/youtube',
  },
  {
    id: 'classbridge',
    title: 'Oakridge Portal',
    subtitle: 'Secondary School Portal · Student, Parent & Teacher Views',
    description: 'A secondary school portal for class groups, subject results, attendance, timetables, assignments, and communication between students, parents, teachers, and the principal.',
    stack: ['TypeScript', 'React', 'Python', 'REST API', 'CSS', 'Motion'],
    type: 'SaaS Portal',
    url: 'https://idavid.dev/schoolportal',
  },
  {
    id: 'dash-3d',
    title: 'Dash 3D',
    subtitle: '3D Arcade Highway Racer · Three.js & WebGL',
    description:
      'A lightweight 3D reimagining of the OutRun-inspired Dash highway racer featuring a sculpted 3D sports coupe, curved and hilly procedural tarmac, 3-lane traffic, nitro boost, dynamic skies, and procedural Web Audio engine synthesis.',
    stack: ['Three.js', 'Motion', 'WebGL', 'TypeScript', 'React'],
    type: '3D WebGL Game',
    url: 'https://idavid.dev/dash',
  },
  {
    id: 'soundwave',
    title: 'Soundwave',
    subtitle: 'Music streaming · Live audio & playlists',
    description: 'A live music streaming web application with curated playlists, real-time artist & track search, liked songs persistence, and a persistent audio player with shuffle, repeat, and seek controls.',
    stack: ['TypeScript', 'React', 'Motion', 'HTML', 'CSS', 'API integration'],
    type: 'Web application',
    url: 'https://idavid.dev/soundwave',
  },
  {
    id: 'growli',
    title: 'Growli',
    subtitle: 'iOS plant care companion · AI diagnosis',
    description: 'An intelligent plant care mobile experience featuring AI-powered diagnosis, species identification, daily care routines, and a light meter built for practical, ongoing plant maintenance.',
    stack: ['React Native', 'Expo', 'OpenAI Moderation API', 'AI agent workflows'],
    type: 'Mobile application',
    url: 'https://www.getgrowli.app/',
  },
  {
    id: 'dice-simulator',
    title: 'RollCraft 3D',
    subtitle: '3D Dice Rolling Simulator · Three.js & Motion',
    description: 'A real-time 3D WebGL 6-sided dice rolling simulator with custom rigid-body physics, felt & wall collisions, synthesized Web Audio clatter, material presets, and session roll analytics.',
    stack: ['Three.js', 'Motion', 'WebGL', 'TypeScript', 'React'],
    type: '3D WebGL Studio',
    url: 'https://idavid.dev/dice',
  },
  {
    id: 'invoice-generator',
    title: 'Invoice Generator',
    subtitle: 'Python Invoice Generator · Decimal & PDF Engine',
    description: 'A clean, interactive invoice studio backed by a Python REST API, supporting logo uploads, customizable header designs, multi-currency billing, flexible %/flat tax & discounts, and pure-Python binary PDF generation.',
    stack: ['Python', 'REST APIs', 'TypeScript', 'React', 'HTML', 'CSS'],
    type: 'SaaS Tool · Python',
    url: 'https://idavid.dev/invoiceGenerator',
  },
  {
    id: 'qr-studio',
    title: 'QR Studio',
    subtitle: 'Python Vector QR Encoder · ISO/IEC 18004',
    description: 'A customizable QR code studio powered by a zero-dependency Python Reed-Solomon encoder, supporting URL, Wi-Fi, vCard, and Email payloads with styled modules, gradients, center logo cutouts, and SVG/PNG exports.',
    stack: ['Python', 'REST APIs', 'TypeScript', 'React', 'HTML', 'CSS'],
    type: 'SaaS Tool · Python',
    url: 'https://idavid.dev/qr',
  },
  {
    id: 'sydhustle',
    title: 'sydHustle',
    subtitle: 'Service marketplace · iOS, Android & Backend',
    description: 'A two-sided mobile marketplace for getting tasks done and finding paid work: post requests, discover skilled providers nearby, chat in-app, moderate content, and settle payments through an integrated wallet.',
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'REST APIs', 'Webhooks', 'OpenAI Moderation API'],
    type: 'Live marketplace',
    url: 'https://sydhustle.com',
  },
  {
    id: 'homerun',
    title: 'Homerun',
    subtitle: 'Cross-platform mobile app · Product engineering',
    description: 'End-to-end mobile product experience with intuitive user flows, deliberate visual hierarchy, and clean API integrations tailored to how real users complete core daily tasks.',
    stack: ['Flutter', 'REST APIs', 'API integration'],
    type: 'Mobile application',
    url: 'https://idavid.dev/homerun',
  },
  {
    id: 'stakewell',
    title: 'Stakewell',
    subtitle: 'Prediction markets & Python quant forecaster',
    description: 'A real-time prediction market and quantitative forecasting platform powered by Python, combining live Polymarket YES/NO odds, interactive USDC order tickets, and 90-day Bear/Base/Bull volatility cones.',
    stack: ['Python', 'REST APIs', 'TypeScript', 'React', 'Motion', 'API integration'],
    type: 'Web3 · Quant',
    url: 'https://idavid.dev/stakewell',
  },
  {
    id: 'campingplan',
    title: 'CampingPlan',
    subtitle: 'Outdoor trip planner · Live weather & gear',
    description: 'An interactive outdoor trip planner combining real-time 7-day park weather forecasts, trail & campsite maps, day-by-day itineraries, and smart weather-aware packing checklists.',
    stack: ['TypeScript', 'React', 'HTML', 'CSS', 'REST APIs', 'API integration', 'Motion'],
    type: 'Web application',
    url: 'https://idavid.dev/campingplan',
  },
  {
    id: 'gooey-text',
    title: 'Gooey Text',
    subtitle: 'Interactive typography · Fluid WebGL motion',
    description: 'An interactive typography experiment exploring fluid, morphing letterforms, combining creative shader motion with smooth 60fps front-end engineering.',
    stack: ['HTML', 'CSS', 'Three.js', 'Motion', 'WebGL'],
    type: 'Creative engineering',
    url: 'https://idavid.dev/gooey-text',
  },
  {
    id: 'web-dashboard',
    title: 'Mamba.app',
    subtitle: 'TikTok Shop analytics · Profit reporting',
    description: 'An analytics dashboard for TikTok Shop sellers to track gross merchandise value, net profit, order trends, and creator campaign performance.',
    stack: ['TypeScript', 'React', 'Next.js', 'REST APIs'],
    type: 'E-commerce analytics',
    url: 'https://mamba.app',
  },
  {
    id: 'events-guide',
    title: 'LUMO-lumaReplica',
    subtitle: 'Delightful events platform · Luma replica',
    description: 'A Luma-inspired event hosting and community discovery platform featuring floating event posters, global communities, category browsing, live event creation, one-click RSVP passes, and .ics calendar exports.',
    stack: ['TypeScript', 'React', 'Next.js', 'HTML', 'CSS'],
    type: 'Discovery platform',
    url: 'https://idavid.dev/eventguide',
  },
  {
    id: 'video-converter',
    title: 'LocalMux: MKV to MP4',
    subtitle: '100% local in-browser video converter · WebAssembly',
    description: 'Privacy-first client-side video converter powered by FFmpeg WebAssembly in a Web Worker. Remuxes MKV, WebM, MOV, and AVI streams to MP4 losslessly on-device so videos never leave your browser.',
    stack: ['TypeScript', 'React', 'Vite', 'HTML', 'CSS'],
    type: 'Browser utility',
    url: 'https://idavid.dev/videoconverter',
  },
]

const skills = ['JavaScript', 'React', 'Next.js', 'HTML', 'CSS', 'TypeScript', 'React Native', 'Expo', 'Flutter', 'Node.js', 'Express', 'PHP', 'Python', 'FastAPI', 'Flask', 'Django', 'REST APIs', 'API integration', 'Webhooks', 'Three.js', 'Motion', 'WebGL', 'Vite', 'Git', 'GitHub', 'Claude Code', 'OpenAI Moderation API', 'AI agent workflows']

interface ToolFolder {
  name: string
  tools: string[]
  priority: string[]
}

const toolFolders: ToolFolder[] = [
  {
    name: 'TypeScript · React · Next.js',
    tools: ['TypeScript', 'React', 'Next.js'],
    priority: ['classbridge', 'web-dashboard', 'events-guide', 'careerflow'],
  },
  {
    name: 'Node.js · Express · API Integration',
    tools: ['Node.js', 'Express', 'API integration'],
    priority: ['stakewell', 'sydhustle', 'campingplan', 'soundwave', 'homerun'],
  },
  {
    name: 'React Native · Expo · Flutter',
    tools: ['React Native', 'Expo', 'Flutter'],
    priority: ['growli', 'homerun', 'sydhustle'],
  },
  {
    name: 'Three.js · Motion · WebGL',
    tools: ['Three.js', 'Motion', 'WebGL'],
    priority: ['dash-3d', 'dice-simulator', 'gooey-text', 'soundwave'],
  },
  {
    name: 'Python · FastAPI · Flask · Django',
    tools: ['Python', 'FastAPI', 'Flask', 'Django'],
    priority: ['youtube-downloader', 'invoice-generator', 'qr-studio', 'stakewell', 'classbridge'],
  },
  {
    name: 'HTML · CSS · JavaScript',
    tools: ['HTML', 'CSS', 'JavaScript'],
    priority: ['events-guide', 'soundwave', 'gooey-text', 'campingplan'],
  },
  {
    name: 'REST APIs · Webhooks · PHP',
    tools: ['REST APIs', 'Webhooks', 'PHP'],
    priority: ['campingplan', 'careerflow', 'sydhustle', 'stakewell', 'homerun'],
  },
  {
    name: 'AI Engineering · OpenAI · Agents',
    tools: ['OpenAI Moderation API', 'AI agent workflows'],
    priority: ['careerflow', 'growli', 'sydhustle'],
  },
]

function getFolderProjects(folder: ToolFolder): Project[] {
  const matched = projects.filter(project => folder.tools.some(tool => project.stack.includes(tool)))
  return [...matched].sort((a, b) => {
    const ia = folder.priority.indexOf(a.id)
    const ib = folder.priority.indexOf(b.id)
    if (ia !== -1 && ib !== -1) return ia - ib
    if (ia !== -1) return -1
    if (ib !== -1) return 1
    return 0
  })
}

function FoldModeSwitch() {
  const { progress, setValue, goTo } = useFoldablePhone()
  const [open, setOpen] = useState(progress.get() >= 0.5)
  const [angle, setAngle] = useState(() => Math.round(progress.get() * 180))
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ active: boolean }>({ active: false })
  const knobLeft = useTransform(progress, [0, 1], ['0%', '100%'])
  const fillScale = useTransform(progress, [0, 1], [0, 1])

  useMotionValueEvent(progress, 'change', value => {
    setOpen(value >= 0.5)
    setAngle(Math.round(Math.max(0, Math.min(1, value)) * 180))
  })

  const valueFromClientX = (clientX: number) => {
    const rect = track.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return 0
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  }

  return <div className="duo-hinge-dock" role="group" aria-label="iPhone Duo fold control">
    <div className="duo-hinge-bar">
      <button
        type="button"
        className={`duo-hinge-btn${!open ? ' is-active' : ''}`}
        aria-pressed={!open}
        onClick={event => goTo(0, event.detail === 0)}
      >
        <span className="duo-mode-icon duo-mode-icon-closed" aria-hidden="true" />
        <span>Closed</span>
      </button>

      <div
        ref={track}
        className="duo-hinge-track"
        role="slider"
        tabIndex={0}
        aria-label="Fold angle"
        aria-valuemin={0}
        aria-valuemax={180}
        aria-valuenow={angle}
        aria-valuetext={`${angle} degrees open`}
        onPointerDown={event => {
          if (event.button !== 0) return
          drag.current.active = true
          event.currentTarget.setPointerCapture(event.pointerId)
          setValue(valueFromClientX(event.clientX))
        }}
        onPointerMove={event => {
          if (!drag.current.active) return
          setValue(valueFromClientX(event.clientX))
        }}
        onPointerUp={event => {
          if (!drag.current.active) return
          drag.current.active = false
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
          }
        }}
        onPointerCancel={() => { drag.current.active = false }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
            event.preventDefault()
            setValue(progress.get() + 0.08)
          } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
            event.preventDefault()
            setValue(progress.get() - 0.08)
          } else if (event.key === 'Home') {
            event.preventDefault()
            goTo(0, true)
          } else if (event.key === 'End') {
            event.preventDefault()
            goTo(1, true)
          }
        }}
      >
        <span className="duo-hinge-rail" aria-hidden="true">
          <motion.span className="duo-hinge-fill" style={{ scaleX: fillScale }} />
        </span>
        <span className="duo-hinge-ticks" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </span>
        <motion.span className="duo-hinge-knob" aria-hidden="true" style={{ left: knobLeft }} />
      </div>

      <button
        type="button"
        className={`duo-hinge-btn${open ? ' is-active' : ''}`}
        aria-pressed={open}
        onClick={event => goTo(1, event.detail === 0)}
      >
        <span className="duo-mode-icon duo-mode-icon-open" aria-hidden="true" />
        <span>Open</span>
      </button>
    </div>
    <p className="duo-hinge-readout" aria-hidden="true">
      <span>{angle}°</span> · {angle === 0 ? 'Folded' : angle === 180 ? 'Fully open' : 'Unfolding'} · Drag phone or slide
    </p>
    <ScrollCue sectionId="top" targetId="built" label="Scroll down to projects I have built" />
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
    const timer = window.setTimeout(() => currentToggle.current(), 120)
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

function ContactMenuItems({ onSelect }: { onSelect: () => void }) {
  return (
    <div className="nav-dropdown-menu" role="menu" aria-label="Contact options">
      <a role="menuitem" href="mailto:hello@idavid.dev" onClick={onSelect}>
        <span>Mail</span>
        <small>hello@idavid.dev</small>
      </a>
      <a role="menuitem" href="https://wa.me/2349162825597" target="_blank" rel="noreferrer" onClick={onSelect}>
        <span>WhatsApp</span>
        <small>↗</small>
      </a>
      <a role="menuitem" href="https://t.me/iamdaviid" target="_blank" rel="noreferrer" onClick={onSelect}>
        <span>Telegram</span>
        <small>↗</small>
      </a>
      <a role="menuitem" href="https://www.linkedin.com/in/idevdavid" target="_blank" rel="noreferrer" onClick={onSelect}>
        <span>LinkedIn</span>
        <small>↗</small>
      </a>
    </div>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 800px)').matches,
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const [openHeaderMenu, setOpenHeaderMenu] = useState<'contact' | 'available' | null>(null)
  const contactMenuRef = useRef<HTMLDivElement>(null)
  const availableMenuRef = useRef<HTMLDivElement>(null)
  const menuCloseTimerRef = useRef<number | null>(null)
  const openMenu = useCallback((which: 'contact' | 'available') => {
    if (menuCloseTimerRef.current !== null) {
      window.clearTimeout(menuCloseTimerRef.current)
      menuCloseTimerRef.current = null
    }
    setOpenHeaderMenu(which)
  }, [])
  const scheduleCloseMenu = useCallback(() => {
    if (menuCloseTimerRef.current !== null) {
      window.clearTimeout(menuCloseTimerRef.current)
    }
    menuCloseTimerRef.current = window.setTimeout(() => {
      menuCloseTimerRef.current = null
      setOpenHeaderMenu(null)
    }, 120)
  }, [])
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [phoneOverlay, setPhoneOverlay] = useState<'time' | 'search' | 'wifi' | null>(null)
  const [openSkillFolder, setOpenSkillFolder] = useState<string | null>(null)
  const [selectedPreviewProjectId, setSelectedPreviewProjectId] = useState<string | null>(null)
  const [phoneTime, setPhoneTime] = useState(() => new Date())
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [deviceReady, setDeviceReady] = useState(false)
  const [fallbackAllowed, setFallbackAllowed] = useState(false)
  const [storyFullscreen, setStoryFullscreen] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const skipHello = (() => {
    if (typeof window === 'undefined') return false
    if (Boolean((document as Document & { wasDiscarded?: boolean }).wasDiscarded)) return true
    try {
      if (window.sessionStorage.getItem('idavid-hello-seen') === '1') return true
      if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
        return true
      }
    } catch {
      // ignore storage or URL errors
    }
    return false
  })()
  const [helloComplete, setHelloComplete] = useState(skipHello)
  const storyScreenRef = useRef<ReturnType<typeof createStoryLiveScreen> | null>(null)
  if (!storyScreenRef.current && typeof document !== 'undefined') {
    storyScreenRef.current = createStoryLiveScreen(
      () => {
        setStoryFullscreen(false)
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      },
      () => setStoryFullscreen(v => !v),
    )
  }
  const [loaderLeaving, setLoaderLeaving] = useState(skipHello)
  const [loaderVisible, setLoaderVisible] = useState(!skipHello)
  // Preload and decode the phone cues via Web Audio so playback never waits on
  // `<audio>` readyState/seeking. Never queue blocked cues for later replay.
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
    if (!soundEnabledRef.current && !force) return
    const ctx = getAudioContext()
    if (!ctx) return

    const buffer = decodedSoundsRef.current[endpoint]
    if (ctx.state === 'running' && buffer) {
      setSoundBlocked(false)
      startBuffer(ctx, buffer)
      return
    }

    if (ctx.state !== 'running') {
      void ctx.resume().then(() => {
        if (ctx.state === 'running') {
          setSoundBlocked(false)
          if (force) {
            void ensureDecoded(endpoint).then(decoded => {
              if (decoded && ctx.state === 'running') startBuffer(ctx, decoded)
            })
          }
        } else {
          setSoundBlocked(true)
        }
      }).catch(() => setSoundBlocked(true))
      return
    }

    void ensureDecoded(endpoint).then(decoded => {
      if (!soundEnabledRef.current && !force) return
      if (decoded && ctx.state === 'running') {
        setSoundBlocked(false)
        startBuffer(ctx, decoded)
      }
    })
  }, [ensureDecoded, getAudioContext, startBuffer])

  const handlePhoneProgress = useCallback((value: number) => {
    storyScreenRef.current?.setOpen(value >= 0.5)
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
      stopActiveSound()
      return
    }
    setSoundEnabled(true)
    const ctx = getAudioContext()
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (ctx.state === 'running') setSoundBlocked(false)
      }).catch(() => undefined)
    } else if (ctx && ctx.state === 'running') {
      setSoundBlocked(false)
    }
    void ensureDecoded('open')
    void ensureDecoded('closed')
  }, [ensureDecoded, getAudioContext, stopActiveSound])

  // Pre-fetch and decode both sound files immediately on mount so they're ready
  // before the hello animation finishes and the phone opens.
  useEffect(() => {
    for (const endpoint of ['open', 'closed'] as const) {
      void ensureDecoded(endpoint)
    }
  }, [ensureDecoded])

  useEffect(() => {
    const handleGesture = (event: Event) => {
      if (!soundEnabledRef.current) return
      const target = event.target
      if (target instanceof Element && target.closest('[data-sound-toggle]')) return

      const ctx = getAudioContext()
      if (!ctx || ctx.state === 'running') return

      void ctx.resume().then(() => {
        if (ctx.state === 'running') setSoundBlocked(false)
      }).catch(() => undefined)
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
    storyScreenRef.current?.setDark(dark)
    storyScreenRef.current?.setAvatar(loungeImg)
    setScreen(renderOpenSpread(timestamp, deskImg, loungeImg, dark))
    setCover(renderCoverSpread(timestamp, dark))
  }, [minuteKey, assets, dark])

  useEffect(() => {
    storyScreenRef.current?.setFullscreen(storyFullscreen)
    if (!storyFullscreen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStoryFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [storyFullscreen])

  useEffect(() => () => {
    storyScreenRef.current?.dispose()
    storyScreenRef.current = null
  }, [])

  useEffect(() => {
    if (isMobile) return
    void import('./iphone-duo/PhoneDevice')
    void fetch('/models/iphone-duo.glb').catch(() => undefined)
  }, [isMobile])

  useEffect(() => {
    if (isMobile || deviceReady) return
    const timer = window.setTimeout(() => setFallbackAllowed(true), 3000)
    return () => window.clearTimeout(timer)
  }, [isMobile, deviceReady])

  useEffect(() => {
    if (!helloComplete) return
    setLoaderLeaving(true)
    const timer = window.setTimeout(() => setLoaderVisible(false), 220)
    return () => window.clearTimeout(timer)
  }, [helloComplete])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 800px)')
    const onChange = () => {
      setIsMobile(mq.matches)
      if (!mq.matches) setMobileMenuOpen(false)
    }
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!openHeaderMenu) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      const insideContact = contactMenuRef.current?.contains(target)
      const insideAvailable = availableMenuRef.current?.contains(target)
      if (!insideContact && !insideAvailable) {
        setOpenHeaderMenu(null)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenHeaderMenu(null)
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openHeaderMenu])

  useEffect(() => {
    if (!phoneOverlay && !openSkillFolder) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPhoneOverlay(null)
        setOpenSkillFolder(null)
      } else if (openSkillFolder && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        const folder = toolFolders.find(item => item.name === openSkillFolder)
        const folderProjects = folder ? getFolderProjects(folder) : []
        if (folderProjects.length > 1) {
          event.preventDefault()
          const currentIndex = Math.max(0, folderProjects.findIndex(project => project.id === selectedPreviewProjectId))
          const nextIndex = (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + folderProjects.length) % folderProjects.length
          setSelectedPreviewProjectId(folderProjects[nextIndex].id)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phoneOverlay, openSkillFolder, selectedPreviewProjectId])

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

  const handleHelloComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem('idavid-hello-seen', '1')
    } catch {
      // ignore storage errors
    }
    setHelloComplete(true)
  }, [])
  const selectedWorkIds = ['campingplan', 'gooey-text', 'events-guide', 'dash-3d', 'growli', 'dice-simulator', 'soundwave', 'video-converter', 'youtube-downloader']
  const selectedWorkProjects = selectedWorkIds
    .map(id => projects.find(project => project.id === id))
    .filter((project): project is Project => Boolean(project))
  const selectedFolder = toolFolders.find(folder => folder.name === selectedSkill)
  const visibleProjects = selectedFolder ? getFolderProjects(selectedFolder) : selectedWorkProjects
  const openFolder = toolFolders.find(folder => folder.name === openSkillFolder)
  const folderProjects = openFolder ? getFolderProjects(openFolder) : []
  const currentPreviewIndex = Math.max(0, folderProjects.findIndex(project => project.id === selectedPreviewProjectId))
  const moveFolderPreview = (direction: -1 | 1) => {
    if (!folderProjects.length) return
    const nextIndex = (currentPreviewIndex + direction + folderProjects.length) % folderProjects.length
    setSelectedPreviewProjectId(folderProjects[nextIndex].id)
  }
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
      { title: 'David - Software Engineer', detail: 'Independent software engineer', target: 'contact', kind: 'Profile' },
      { title: 'Email', detail: 'hello@idavid.dev', target: 'mailto:hello@idavid.dev', kind: 'Link' },
      { title: 'LinkedIn', detail: 'Professional profile', target: 'https://www.linkedin.com/in/idevdavid', kind: 'Link' },
      { title: 'GitHub', detail: 'Code and repositories', target: 'https://github.com/ozoneeT', kind: 'Link' },
      { title: 'WhatsApp', detail: 'Message David', target: 'https://wa.me/2349162825597', kind: 'Link' },
      { title: 'Telegram', detail: 'Direct message @iamdaviid', target: 'https://t.me/iamdaviid', kind: 'Link' },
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
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#built">My Works</a>
          <a href="#skills">My Expertise</a>
          <a href="/cv/Alatise_David_Professional_CV.pdf" target="_blank" rel="noreferrer">My Resume</a>
          <div
            className="nav-dropdown"
            ref={contactMenuRef}
            onPointerEnter={e => { if (e.pointerType === 'mouse') openMenu('contact') }}
            onPointerLeave={e => { if (e.pointerType === 'mouse') scheduleCloseMenu() }}
          >
            <button
              type="button"
              className={`nav-dropdown-trigger nav-contact-cta${openHeaderMenu === 'contact' ? ' is-open' : ''}`}
              aria-expanded={openHeaderMenu === 'contact'}
              aria-haspopup="menu"
              onClick={() => (openHeaderMenu === 'contact' ? setOpenHeaderMenu(null) : openMenu('contact'))}
            >
              <span>Contact Me</span>
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
            </button>
            {openHeaderMenu === 'contact' && (
              <ContactMenuItems onSelect={() => setOpenHeaderMenu(null)} />
            )}
          </div>
        </nav>
        <div className="site-header-actions">
          <div
            className="nav-dropdown"
            ref={availableMenuRef}
            onPointerEnter={e => { if (e.pointerType === 'mouse') openMenu('available') }}
            onPointerLeave={e => { if (e.pointerType === 'mouse') scheduleCloseMenu() }}
          >
            <button
              type="button"
              className={`availability${openHeaderMenu === 'available' ? ' is-open' : ''}`}
              aria-expanded={openHeaderMenu === 'available'}
              aria-haspopup="menu"
              onClick={() => (openHeaderMenu === 'available' ? setOpenHeaderMenu(null) : openMenu('available'))}
            >
              <span /> Available
            </button>
            {openHeaderMenu === 'available' && (
              <ContactMenuItems onSelect={() => setOpenHeaderMenu(null)} />
            )}
          </div>
          <button
            className="header-icon-btn header-sound-btn"
            type="button"
            data-sound-toggle
            onClick={enablePhoneSounds}
            aria-pressed={soundEnabled && !soundBlocked}
            aria-label={!soundEnabled ? 'Turn phone sounds on' : soundBlocked ? 'Tap to enable phone sounds' : 'Turn phone sounds off'}
            title={!soundEnabled ? 'Sound off' : soundBlocked ? 'Enable sound' : 'Sound on'}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 8h3l4-3v10l-4-3H3z" />
              {soundEnabled ? (
                <path className={soundBlocked ? 'sound-wave' : 'sound-wave is-on'} d="M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" />
              ) : (
                <path d="M13 8l4 4m0-4l-4 4" />
              )}
            </svg>
          </button>
          <button
            className="header-icon-btn"
            type="button"
            onClick={() => setDark(!dark)}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={dark ? 'Light mode' : 'Dark mode'}
          >
            {dark ? (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="3.6" />
                <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7 14 6M6 14l-1.3 1.3" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M15.8 11.8A6.2 6.2 0 0 1 8.2 4.2a6.4 6.4 0 1 0 7.6 7.6Z" />
              </svg>
            )}
          </button>
          <div className="mobile-menu-wrap" ref={mobileMenuRef}>
            <button
              className={`header-icon-btn mobile-menu-btn${mobileMenuOpen ? ' is-open' : ''}`}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen(v => !v)}
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
              ) : (
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 6.5h13M3.5 10h13M3.5 13.5h13" /></svg>
              )}
            </button>
            {mobileMenuOpen && (
              <div className="mobile-nav-drawer" role="menu" aria-label="Mobile navigation">
                <a role="menuitem" href="#built" onClick={() => setMobileMenuOpen(false)}>My Works <span>↓</span></a>
                <a role="menuitem" href="#skills" onClick={() => setMobileMenuOpen(false)}>My Expertise <span>↓</span></a>
                <a role="menuitem" href="/cv/Alatise_David_Professional_CV.pdf" target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)}>My Resume <span>↗</span></a>
                <div className="mobile-nav-divider" />
                <a role="menuitem" href="mailto:hello@idavid.dev" onClick={() => setMobileMenuOpen(false)}>Mail <span>hello@idavid.dev</span></a>
                <a role="menuitem" href="https://wa.me/2349162825597" target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)}>WhatsApp <span>↗</span></a>
                <a role="menuitem" href="https://t.me/iamdaviid" target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)}>Telegram <span>↗</span></a>
                <a role="menuitem" href="https://www.linkedin.com/in/idevdavid" target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)}>LinkedIn <span>↗</span></a>
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="hero" id="top" aria-label="Interactive iPhone Duo">
        {isMobile ? (
          <MobileStoryHero dark={dark} />
        ) : (
          <div className="device-stage" aria-label="Interactive iPhone Duo project preview">
            <FoldablePhone defaultValue={0} duration={3.1} className="portfolio-phone" onValueChange={handlePhoneProgress}>
              <AutoOpen active={deviceReady && !loaderVisible} />
              <PhoneBackground data-background="Studio" />
              <div className="duo-stage-frame">
                {storyScreenRef.current && (
                  <PhoneFallbackDevice
                    liveScreen={storyScreenRef.current}
                    visible={!deviceReady && fallbackAllowed}
                  />
                )}
                <Suspense fallback={<div className="duo-device" aria-hidden="true" />}>
                  {cover && <PhoneDevice modelSrc="/models/iphone-duo.glb" screenSrc={screen || cover} coverSrc={cover} liveScreen={storyScreenRef.current ?? undefined} className={!deviceReady ? 'is-preloading' : ''} rotation={0} exposure={1.12} blur={44} parallax={1} onReady={() => setDeviceReady(true)} isScreenIconAt={(u, v, isCover) => {
                    if (isCover) return getCoverIconAt(u * 1024, v * 1488) !== null
                    return storyScreenRef.current?.isInteractiveAt(u * 2048, v * 1440) ?? false
                  }} onScreenIconTap={(u, v, isCover) => {
                    if (!isCover) {
                      return storyScreenRef.current?.handleTap(u * 2048, v * 1440) ?? false
                    }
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
                      const target = icon === 'pages-home' ? 'top' : 'built'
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
                      whatsapp: 'https://wa.me/2349162825597',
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
              </div>
              {!deviceReady ? (
                <div className="duo-hinge-dock">
                  <p className="duo-hinge-readout">Lightweight device mounted · Slow connection detected, 3D device loading in background…</p>
                  <ScrollCue sectionId="top" targetId="built" label="Scroll down to projects I have built" />
                </div>
              ) : (
                <FoldModeSwitch />
              )}
            </FoldablePhone>
          </div>
        )}
      </section>

      <BuiltProjectsSection
        projects={projects}
        onOpenInquiry={() => setInquiryOpen(true)}
        onInspectProject={project => {
          const match = toolFolders.find(folder => folder.tools.some(tool => project.stack.includes(tool)))
          if (match) {
            setSelectedPreviewProjectId(project.id)
            setOpenSkillFolder(match.name)
          } else {
            document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }}
      />

      <section className="skills-section section-shell" id="skills">
        <div className="section-heading"><div><p className="eyebrow">The tools behind the work</p><h2>Grouped by tools used<span>.</span></h2></div><p className="section-aside">Open a folder to explore projects built with those tools.</p></div>
        <div className="skill-folder-grid" aria-label="Languages and technologies">
          {toolFolders.map(folder => {
            const associatedProjects = getFolderProjects(folder)
            const previewProjects = associatedProjects.slice(0, 3)
            return <button className={`skill-folder${selectedSkill === folder.name ? ' active' : ''}`} type="button" key={folder.name} aria-label={`Open ${folder.name} folder, ${associatedProjects.length} associated projects`} aria-haspopup="dialog" onClick={() => { setSelectedPreviewProjectId(associatedProjects[0]?.id ?? null); setOpenSkillFolder(folder.name) }}>
              <span className="skill-folder-art" aria-hidden="true">
                <span className="skill-folder-body">
                  <svg className="skill-folder-back" viewBox="0 0 456 386" aria-hidden="true">
                    <path d="M0 34C0 15.222 15.222 0 34 0h112c20 0 28 6 35 16s15 16 34 16h209c17.673 0 32 14.327 32 32v290c0 17.673-14.327 32-32 32H32c-17.673 0-32-14.327-32-32Z" />
                  </svg>
                  <span className={`skill-folder-tab-logos count-${folder.tools.length}`} aria-hidden="true">
                    {folder.tools.map(tool => (
                      <span className="skill-folder-tab-logo" key={tool} title={tool}>
                        <ToolLogo tool={tool} />
                      </span>
                    ))}
                  </span>
                  <span className={`skill-folder-preview count-${previewProjects.length}`}>
                    {previewProjects.map((project, previewIndex) => (
                      <span className={`skill-folder-thumb thumb-${previewIndex + 1}`} key={project.id}>
                        <img className={isPhonePortraitProject(project.id) ? 'is-phone' : undefined} src={getProjectArtwork(project.id)} alt="" />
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
              <span className="skill-folder-label">{folder.name}</span>
              <span className="skill-folder-count">{associatedProjects.length} {associatedProjects.length === 1 ? 'project' : 'projects'}</span>
            </button>
          })}
        </div>
        <p className="skill-hint">Each folder groups related tools <span>·</span> Open one to explore the work</p>
        <div className="section-scroll-cue">
          <ScrollCue sectionId="skills" targetId="work" label="Scroll down to selected work" />
        </div>
      </section>

      <SelectedWorkCarousel
        projects={visibleProjects}
        selectedSkill={selectedSkill}
        onClearFilter={() => setSelectedSkill(null)}
      />

      <section className="contact-section" id="contact">
        <div className="contact-inner"><p className="eyebrow">Have something in mind?</p><h2>Let’s make it<br /><span>mean something.</span></h2><a className="contact-link" href="#contact" onClick={e => { e.preventDefault(); setInquiryOpen(true) }}>Start a conversation <span>↗</span></a></div>
        <div className="contact-bottom"><span>David - software engineer</span><div className="footer-links"><a href="mailto:hello@idavid.dev">Email</a><a href="https://t.me/iamdaviid" target="_blank" rel="noreferrer">Telegram</a><a href="https://www.linkedin.com/in/idevdavid" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/ozoneeT" target="_blank" rel="noreferrer">GitHub</a><a href="#top">Back to top ↑</a></div></div>
      </section>
      <ProjectInquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <footer className="site-footer"><span>© {new Date().getFullYear()} iDavid</span><span>Made with curiosity and care.</span><span>Designed for people, not just pixels.</span></footer>
      {storyFullscreen && storyScreenRef.current && (
        <div
          className="duo-fullscreen-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="A little About Me fullscreen"
          onClick={() => setStoryFullscreen(false)}
        >
          <div className="duo-fullscreen-modal" onClick={e => e.stopPropagation()}>
            <PhoneFallbackDevice liveScreen={storyScreenRef.current} visible fullscreen />
          </div>
        </div>
      )}
      {openSkillFolder && (() => {
        const selectedIndex = Math.max(0, folderProjects.findIndex(project => project.id === selectedPreviewProjectId))
        const selectedProject = folderProjects[selectedIndex] ?? folderProjects[0]
        return <div className="skill-folder-backdrop" onClick={() => setOpenSkillFolder(null)}>
          <section className="skill-folder-modal" role="dialog" aria-modal="true" aria-labelledby="skill-folder-title" onClick={event => event.stopPropagation()}>
            {selectedProject && <div className="skill-folder-gallery-ambient" aria-hidden="true">
              <img key={selectedProject.id} src={getProjectBackdrop(selectedProject.id)} alt="" />
            </div>}
            <header className="skill-folder-gallery-header">
              <div className="skill-folder-gallery-heading">
                <h2 id="skill-folder-title">{openSkillFolder}</h2>
                <p>
                  {folderProjects.length} {folderProjects.length === 1 ? 'project' : 'projects'}
                  {folderProjects.length > 1 && selectedProject && <span> · {String(selectedIndex + 1).padStart(2, '0')} / {String(folderProjects.length).padStart(2, '0')}</span>}
                </p>
              </div>
              <button className="skill-folder-close" type="button" onClick={() => setOpenSkillFolder(null)} aria-label="Close folder preview">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
              </button>
            </header>
            {selectedProject ? <>
              <div className="skill-folder-gallery-stage">
                <div className="skill-folder-gallery-frame">
                  {folderProjects.length > 1 && <button className="skill-folder-gallery-arrow is-left" type="button" onClick={() => moveFolderPreview(-1)} aria-label="Previous project">
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>
                  </button>}
                  <div key={selectedProject.id} className="skill-folder-gallery-split">
                    <div className="skill-folder-gallery-media">
                      <div className={`skill-folder-gallery-card${isPhonePortraitProject(selectedProject.id) ? ' is-phone' : ''}`}>
                        <img className="skill-folder-gallery-image" src={getProjectArtwork(selectedProject.id)} alt={`${selectedProject.title} project preview`} />
                      </div>
                    </div>
                    <div className="skill-folder-gallery-details">
                      <p className="skill-folder-gallery-kicker">{selectedProject.type}</p>
                      <h3 className="skill-folder-gallery-title">{selectedProject.title}</h3>
                      <p className="skill-folder-gallery-subtitle">{selectedProject.subtitle}</p>
                      <p className="skill-folder-gallery-description">{selectedProject.description}</p>
                      {selectedProject.url && (
                        <a className="skill-folder-gallery-link" href={selectedProject.url} target="_blank" rel="noreferrer">
                          {selectedProject.url.replace(/^https?:\/\//, '')} <span>↗</span>
                        </a>
                      )}
                      <div className="skill-folder-gallery-meta">
                        <span className="skill-folder-gallery-meta-label">Built with</span>
                        <ul className="skill-folder-gallery-tags" aria-label="Technologies used">
                          {selectedProject.stack.map(item => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                  {folderProjects.length > 1 && <button className="skill-folder-gallery-arrow is-right" type="button" onClick={() => moveFolderPreview(1)} aria-label="Next project">
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg>
                  </button>}
                </div>
              </div>
              <div className="skill-folder-gallery-thumbnails" aria-label="Projects in this folder">
                {folderProjects.map(project => <button type="button" className={`skill-folder-gallery-thumb${selectedProject.id === project.id ? ' active' : ''}`} key={project.id} onClick={() => setSelectedPreviewProjectId(project.id)} aria-label={`Preview ${project.title}`} aria-pressed={selectedProject.id === project.id}>
                  <img className={isPhonePortraitProject(project.id) ? 'is-phone' : undefined} src={getProjectArtwork(project.id)} alt="" loading="lazy" />
                </button>)}
              </div>
            </> : <div className="skill-folder-gallery-empty">No projects in this folder yet.</div>}
            <button className="skill-folder-gallery-action" type="button" onClick={() => { setSelectedSkill(folderProjects.length ? openSkillFolder : null); setOpenSkillFolder(null); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{folderProjects.length ? `View ${openSkillFolder} projects` : 'Browse all projects'} <span aria-hidden="true">↗</span></button>
          </section>
        </div>
      })()}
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
