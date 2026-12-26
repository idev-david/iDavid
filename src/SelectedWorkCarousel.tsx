import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ScrollCue } from './ScrollCue'
import mambaAppArtwork from './projects/mamba-app.png'

export type CarouselProject = {
  id: string
  title: string
  subtitle: string
  description: string
  stack: string[]
  type: string
  url?: string
}

type ProjectVisualMeta = {
  artwork: string
  gradient: string
  scrim: string
  badge: string
  accent: string
  icon: 'signal' | 'leaf' | 'chart' | 'layers' | 'spark' | 'compass' | 'cube' | 'shield' | 'check'
}

const PROJECT_META: Record<string, ProjectVisualMeta> = {
  zapiack: {
    artwork: '/work/zapiack.jpg',
    gradient: 'radial-gradient(circle at 30% 25%, #3d6bff 0%, #1c2463 48%, #0e102b 100%)',
    scrim: 'rgba(14, 18, 52, 0.72)',
    badge: 'Backend',
    accent: '#6fa0ff',
    icon: 'signal',
  },
  growli: {
    artwork: '/work/growli.jpg',
    gradient: 'radial-gradient(circle at 65% 22%, #68b86b 0%, #1e4d32 50%, #0e2418 100%)',
    scrim: 'rgba(12, 34, 21, 0.72)',
    badge: 'Mobile',
    accent: '#7cd986',
    icon: 'leaf',
  },
  mamba: {
    artwork: '/work/mamba.jpg',
    gradient: 'radial-gradient(circle at 35% 20%, #f05a8e 0%, #4e1c5c 52%, #190b24 100%)',
    scrim: 'rgba(32, 12, 46, 0.74)',
    badge: 'Full-Stack',
    accent: '#ff85b1',
    icon: 'chart',
  },
  sydhustle: {
    artwork: '/work/sydhustle.jpg',
    gradient: 'radial-gradient(circle at 50% 22%, #cf6544 0%, #4f462d 52%, #1f1b13 100%)',
    scrim: 'rgba(36, 29, 20, 0.74)',
    badge: 'Live App',
    accent: '#f2a17b',
    icon: 'spark',
  },
  homerun: {
    artwork: '/work/homerun.jpg',
    gradient: 'radial-gradient(circle at 45% 20%, #3ba3cc 0%, #244f69 48%, #10212b 100%)',
    scrim: 'rgba(14, 30, 40, 0.72)',
    badge: 'Mobile UI',
    accent: '#7ed5f5',
    icon: 'compass',
  },
  kolomoni: {
    artwork: '/work/kolomoni.jpg',
    gradient: 'radial-gradient(circle at 42% 24%, #d99b2e 0%, #5c3a18 52%, #1f130a 100%)',
    scrim: 'rgba(33, 21, 10, 0.74)',
    badge: 'POS · QA',
    accent: '#f7c566',
    icon: 'shield',
  },
  eposnow: {
    artwork: '/work/eposnow.jpg',
    gradient: 'radial-gradient(circle at 55% 22%, #3fb5a8 0%, #174d61 52%, #0b202b 100%)',
    scrim: 'rgba(10, 31, 41, 0.72)',
    badge: 'Remote QA',
    accent: '#7be3d7',
    icon: 'check',
  },
  soundwave: {
    artwork: '/work/soundwave.jpg',
    gradient: 'radial-gradient(circle at 40% 22%, #ff5a79 0%, #591c4b 52%, #190a1f 100%)',
    scrim: 'rgba(28, 11, 34, 0.74)',
    badge: 'Streaming UI',
    accent: '#ff8da3',
    icon: 'spark',
  },
  'events-guide': {
    artwork: '/work/events-guide.jpg',
    gradient: 'radial-gradient(circle at 60% 22%, #f59e0b 0%, #6b3410 52%, #1f1108 100%)',
    scrim: 'rgba(34, 18, 8, 0.74)',
    badge: 'Discovery',
    accent: '#fbbf24',
    icon: 'compass',
  },
  'video-converter': {
    artwork: '/work/video-converter.jpg',
    gradient: 'radial-gradient(circle at 50% 20%, #38bdf8 0%, #1e1b4b 56%, #06070b 100%)',
    scrim: 'rgba(13, 5, 28, 0.74)',
    badge: 'WASM · Local',
    accent: '#a78bfa',
    icon: 'cube',
  },
  'youtube-downloader': {
    artwork: '/work/youtube-downloader.jpg',
    gradient: 'radial-gradient(circle at 50% 20%, #fb7185 0%, #3f1224 56%, #07070b 100%)',
    scrim: 'rgba(15, 7, 14, 0.74)',
    badge: 'Python · VPS',
    accent: '#fb7185',
    icon: 'spark',
  },
  'gooey-text': {
    artwork: '/work/gooey-text.jpg',
    gradient: 'radial-gradient(circle at 50% 24%, #8b5cf6 0%, #2e1d5c 52%, #110b24 100%)',
    scrim: 'rgba(18, 12, 38, 0.74)',
    badge: 'Creative Web',
    accent: '#c4b5fd',
    icon: 'cube',
  },
  campingplan: {
    artwork: '/work/campingplan.jpg',
    gradient: 'radial-gradient(circle at 45% 20%, #34d399 0%, #14533c 52%, #092118 100%)',
    scrim: 'rgba(10, 34, 24, 0.74)',
    badge: 'Trip Planner',
    accent: '#6ee7b7',
    icon: 'leaf',
  },
  stakewell: {
    artwork: '/work/stakewell.jpg',
    gradient: 'radial-gradient(circle at 38% 22%, #38bdf8 0%, #1d3a6b 52%, #0c172b 100%)',
    scrim: 'rgba(12, 23, 44, 0.74)',
    badge: 'Web3 · DeFi',
    accent: '#7dd3fc',
    icon: 'chart',
  },
  'dash-3d': {
    artwork: '/work/dash-3d.jpg',
    gradient: 'radial-gradient(circle at 50% 24%, #f97316 0%, #6d2875 48%, #1a1033 100%)',
    scrim: 'rgba(18, 12, 34, 0.74)',
    badge: '3D · Racing',
    accent: '#fb923c',
    icon: 'spark',
  },
  'dice-simulator': {
    artwork: '/work/dice-simulator.jpg',
    gradient: 'radial-gradient(circle at 46% 24%, #10b981 0%, #065f46 50%, #042f2e 100%)',
    scrim: 'rgba(4, 47, 46, 0.74)',
    badge: '3D · Physics',
    accent: '#34d399',
    icon: 'cube',
  },
  careerflow: {
    artwork: '/work/careerflow.jpg',
    gradient: 'radial-gradient(circle at 44% 22%, #6366f1 0%, #3730a3 52%, #1e1b4b 100%)',
    scrim: 'rgba(24, 22, 62, 0.74)',
    badge: 'Next.js · AI',
    accent: '#a5b4fc',
    icon: 'layers',
  },
  classbridge: {
    artwork: '/work/oakridge-portal.jpg',
    gradient: 'radial-gradient(circle at 42% 20%, #3b82f6 0%, #1e3a8a 52%, #0b1633 100%)',
    scrim: 'rgba(12, 24, 54, 0.74)',
    badge: 'EdTech · AI',
    accent: '#93c5fd',
    icon: 'layers',
  },
  'mobile-dashboard': {
    artwork: '/work/mobile-dashboard.jpg',
    gradient: 'radial-gradient(circle at 55% 22%, #2dd4bf 0%, #134e4a 52%, #07201e 100%)',
    scrim: 'rgba(8, 34, 32, 0.74)',
    badge: 'Mobile UI',
    accent: '#5eead4',
    icon: 'layers',
  },
  'web-dashboard': {
    artwork: mambaAppArtwork,
    gradient: 'radial-gradient(circle at 42% 24%, #60a5fa 0%, #1e3a8a 52%, #0b1636 100%)',
    scrim: 'rgba(12, 24, 56, 0.74)',
    badge: 'Admin UI',
    accent: '#93c5fd',
    icon: 'chart',
  },
  'invoice-generator': {
    artwork: '/work/invoice-generator.jpg',
    gradient: 'radial-gradient(circle at 40% 22%, #6366f1 0%, #312e81 52%, #0f172a 100%)',
    scrim: 'rgba(15, 23, 42, 0.74)',
    badge: 'Python · PDF',
    accent: '#a5b4fc',
    icon: 'layers',
  },
  'qr-studio': {
    artwork: '/work/qr-studio.jpg',
    gradient: 'radial-gradient(circle at 45% 24%, #10b981 0%, #1e293b 52%, #0f172a 100%)',
    scrim: 'rgba(15, 23, 42, 0.74)',
    badge: 'Python · SVG',
    accent: '#6ee7b7',
    icon: 'cube',
  },
  pulsequeue: {
    artwork: '/work/pulsequeue.jpg',
    gradient: 'radial-gradient(circle at 50% 22%, #a78bfa 0%, #3b1f6e 52%, #140b29 100%)',
    scrim: 'rgba(22, 12, 44, 0.74)',
    badge: 'AI · Webhooks',
    accent: '#c4b5fd',
    icon: 'signal',
  },
}

const PROJECT_LANDSCAPE_BACKDROPS: Record<string, string> = {
  'dice-simulator': '/work/landscape/dice-simulator.jpg',
  classbridge: '/work/landscape/classbridge.jpg',
  soundwave: '/work/landscape/soundwave.jpg',
  stakewell: '/work/landscape/stakewell.jpg',
  campingplan: '/work/landscape/campingplan.jpg',
  'web-dashboard': '/work/landscape/web-dashboard.jpg',
  'video-converter': '/work/landscape/video-converter.jpg',
  'youtube-downloader': '/work/landscape/youtube-downloader.jpg',
}

export function getProjectArtwork(projectId: string): string {
  return PROJECT_META[projectId]?.artwork || `/work/${projectId}.jpg`
}

const PHONE_PORTRAIT_PROJECTS = new Set(['web-dashboard', 'soundwave', 'stakewell', 'video-converter'])

export function isPhonePortraitProject(projectId: string): boolean {
  return PHONE_PORTRAIT_PROJECTS.has(projectId)
}

export function getProjectBackdrop(projectId: string): string {
  return PROJECT_LANDSCAPE_BACKDROPS[projectId] ?? getProjectArtwork(projectId)
}

const DEFAULT_META: ProjectVisualMeta = {
  artwork: '',
  gradient: 'radial-gradient(circle at 50% 25%, #5b5d66 0%, #26272c 55%, #121316 100%)',
  scrim: 'rgba(18, 19, 22, 0.74)',
  badge: 'Project',
  accent: '#d9dce6',
  icon: 'spark',
}

function stackMonogram(name: string): { label: string; bg: string; color: string } {
  const lower = name.toLowerCase()
  if (lower.includes('javascript')) return { label: 'JS', bg: '#f5dc52', color: '#1a1600' }
  if (lower.includes('typescript')) return { label: 'TS', bg: '#3178c6', color: '#fff' }
  if (lower.includes('react native')) return { label: 'RN', bg: '#1c2a3a', color: '#61dafb' }
  if (lower.includes('flutter')) return { label: 'Fl', bg: '#0c2c4a', color: '#47c5fb' }
  if (lower.includes('react')) return { label: 'Re', bg: '#1d323e', color: '#61dafb' }
  if (lower.includes('next')) return { label: 'Nx', bg: '#111', color: '#fff' }
  if (lower.includes('node')) return { label: 'Nd', bg: '#2f6d37', color: '#dff5e1' }
  if (lower.includes('express')) return { label: 'Ex', bg: '#2b2b2b', color: '#fff' }
  if (lower.includes('python')) return { label: 'Py', bg: '#326692', color: '#ffdf6b' }
  if (lower.includes('expo')) return { label: 'Xp', bg: '#1c1d24', color: '#fff' }
  if (lower.includes('three')) return { label: '3D', bg: '#1b1b1d', color: '#f3f3f3' }
  if (lower.includes('webgl')) return { label: 'GL', bg: '#6a1b2a', color: '#ffd9e0' }
  if (lower.includes('motion')) return { label: 'Mo', bg: '#ffe34a', color: '#1b1700' }
  if (lower.includes('vite')) return { label: 'Vt', bg: '#5a3ec8', color: '#ffe57f' }
  if (lower.includes('html')) return { label: 'H5', bg: '#e34f26', color: '#fff' }
  if (lower.includes('css')) return { label: 'C3', bg: '#264de4', color: '#fff' }
  if (lower.includes('openai')) return { label: 'AI', bg: '#1b1e23', color: '#9ef0d0' }
  if (lower.includes('webhook')) return { label: 'WH', bg: '#3f2e6b', color: '#e2d4ff' }
  if (lower.includes('api')) return { label: 'API', bg: '#203b54', color: '#b5dcff' }
  if (lower.includes('github')) return { label: 'GH', bg: '#161b22', color: '#f0f6fc' }
  if (lower.includes('git')) return { label: 'Gt', bg: '#c94a30', color: '#fff' }
  if (lower.includes('pos')) return { label: 'POS', bg: '#4a3216', color: '#ffd68c' }
  if (lower.includes('regression')) return { label: 'RG', bg: '#1d444d', color: '#aef0ff' }
  if (lower.includes('bug')) return { label: 'QA', bg: '#4a2030', color: '#ffc2d6' }
  if (lower.includes('functional')) return { label: 'FT', bg: '#1b4738', color: '#b8f5dc' }
  return { label: name.slice(0, 2).toUpperCase(), bg: 'rgba(255,255,255,0.22)', color: '#fff' }
}

function BadgeIcon({ kind }: { kind: ProjectVisualMeta['icon'] }) {
  switch (kind) {
    case 'signal':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 11.5c1.8-2.8 4-4.2 5.5-4.2s3.7 1.4 5.5 4.2M5 12.8c.9-1.4 1.9-2.1 3-2.1s2.1.7 3 2.1" /><circle cx="8" cy="4.4" r="1.6" fill="currentColor" stroke="none" /></svg>
    case 'leaf':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 3C7.2 3 3 6.2 3 12c5.8 0 10-3.2 10-9ZM3.2 12.5 8.8 7" /></svg>
    case 'chart':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 12.5h11M4.5 10V7.5M8 10V4.5M11.5 10V6" /></svg>
    case 'layers':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m8 2.5 5.5 3L8 8.5l-5.5-3 5.5-3ZM2.5 8.5 8 11.5l5.5-3M2.5 11.2 8 14.2l5.5-3" /></svg>
    case 'compass':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" /><path d="m10.5 5.5-1.6 3.4-3.4 1.6 1.6-3.4 3.4-1.6Z" /></svg>
    case 'cube':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m8 2 5 2.9v6.2L8 14l-5-2.9V4.9L8 2Zm0 6L3 5m5 3 5-3M8 8v6" /></svg>
    case 'shield':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 13 4v4c0 3.2-2.2 5.2-5 6-2.8-.8-5-2.8-5-6V4l5-2Z" /><path d="m6 8 1.4 1.4L10.3 6.5" /></svg>
    case 'check':
      return <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" /><path d="m5.7 8.1 1.6 1.6 3.2-3.3" /></svg>
    case 'spark':
    default:
      return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.2 9.4 6.6 13.8 8 9.4 9.4 8 13.8 6.6 9.4 2.2 8l4.4-1.4L8 2.2Z" fill="currentColor" stroke="none" /></svg>
  }
}

function getCardMeta(project: CarouselProject): ProjectVisualMeta {
  return PROJECT_META[project.id] ?? DEFAULT_META
}

function wrapDelta(index: number, offset: number, length: number) {
  const half = length / 2
  return ((((index - offset + half) % length) + length) % length) - half
}

function easeOutQuint(t: number) {
  return 1 - Math.pow(1 - t, 5)
}

export function SelectedWorkCarousel({
  projects,
  selectedSkill,
  onClearFilter,
}: {
  projects: CarouselProject[]
  selectedSkill: string | null
  onClearFilter: () => void
}) {
  const count = projects.length
  const canLoop = count >= 3

  // Ensure enough ring slots so wide desktop screens never show an empty edge while looping.
  const ring = useMemo(() => {
    const list: { project: CarouselProject; slotKey: string; baseIndex: number }[] = []
    if (!canLoop) return list
    const copies = Math.max(1, Math.ceil(7 / count))
    for (let c = 0; c < copies; c++) {
      projects.forEach((project, idx) => {
        list.push({ project, slotKey: `${project.id}-${c}`, baseIndex: idx })
      })
    }
    return list
  }, [canLoop, count, projects])

  const initialOffset = useMemo(() => {
    if (!canLoop) return Math.max(0, (count - 1) / 2)
    // Start sydHustle or index 4 centered when showing all projects, otherwise 0.
    const featured = projects.findIndex(p => p.id === 'sydhustle')
    return featured >= 0 ? featured : 0
  }, [canLoop, count, projects])

  const [activeIndex, setActiveIndex] = useState(() => (count ? initialOffset % count : 0))
  const [hasEntered, setHasEntered] = useState(false)
  const [modalProject, setModalProject] = useState<CarouselProject | null>(null)
  const [loadedArt, setLoadedArt] = useState<Record<string, boolean>>({})

  const viewportRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const stepRef = useRef(360)
  const offsetRef = useRef(initialOffset)
  const activeIndexRef = useRef(count ? initialOffset % count : 0)
  const ringLengthRef = useRef(canLoop ? ring.length : count)
  const inViewRef = useRef(true)
  const suppressClickRef = useRef(false)
  const sectionRef = useRef<HTMLElement>(null)
  const modalOpenRef = useRef(false)
  modalOpenRef.current = modalProject !== null
  const reducedMotionRef = useRef(false)
  const flowVelRef = useRef(0)
  const lastFrameRef = useRef<number | null>(null)
  const resumeFlowAtRef = useRef(0)

  // Animation state for manual click/drag snap glides.
  const animRef = useRef<{
    from: number
    to: number
    start: number
    duration: number
  } | null>(null)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startOffset: number
    lastX: number
    lastTime: number
    velocity: number
    moved: boolean
  } | null>(null)

  const syncTransforms = useCallback(() => {
    const list = cardRefs.current
    const step = stepRef.current
    const offset = offsetRef.current
    const total = canLoop ? ring.length : count
    if (!total) return

    for (let i = 0; i < total; i++) {
      const el = list[i]
      if (!el) continue
      const delta = canLoop ? wrapDelta(i, offset, total) : i - offset
      const abs = Math.abs(delta)

      if (canLoop && abs > 3.6) {
        el.style.opacity = '0'
        el.style.pointerEvents = 'none'
        el.style.visibility = 'hidden'
        continue
      }

      const tx = delta * step
      const ty = Math.pow(abs, 1.35) * 20
      const scale = Math.max(0.84, 1 - Math.min(abs, 2.5) * 0.045)
      const rotateZ = Math.max(-14, Math.min(14, delta * 5.2))
      const opacity = abs <= 1.35 ? 1 : Math.max(0.16, 1 - (abs - 1.35) * 0.34)

      el.style.visibility = 'visible'
      el.style.pointerEvents = abs < 2.6 ? 'auto' : 'none'
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = String(Math.round(100 - abs * 10))
      el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`
    }

    const rounded = Math.round(offset)
    const nextIdx = canLoop ? ((rounded % count) + count) % count : Math.max(0, Math.min(count - 1, rounded))
    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx
      setActiveIndex(nextIdx)
    }
  }, [canLoop, count, ring.length])

  const animateTo = useCallback((target: number, duration = 900) => {
    const clamped = canLoop ? target : Math.max(0, Math.min(count - 1, target))
    if (reducedMotionRef.current || duration <= 0) {
      animRef.current = null
      offsetRef.current = clamped
      syncTransforms()
      return
    }
    animRef.current = {
      from: offsetRef.current,
      to: clamped,
      start: performance.now(),
      duration,
    }
  }, [canLoop, count, syncTransforms])

  const stepBy = useCallback((delta: number) => {
    if (count <= 1) return
    const base = animRef.current ? animRef.current.to : Math.round(offsetRef.current)
    flowVelRef.current = 0
    animateTo(base + delta, 850)
    resumeFlowAtRef.current = performance.now() + 1400
  }, [animateTo, count])

  const goToProjectIndex = useCallback((targetIdx: number) => {
    if (count <= 1) return
    flowVelRef.current = 0
    if (!canLoop) {
      animateTo(targetIdx, 750)
      resumeFlowAtRef.current = performance.now() + 1400
      return
    }
    const current = offsetRef.current
    const currentMod = ((current % count) + count) % count
    let diff = targetIdx - currentMod
    if (diff > count / 2) diff -= count
    if (diff < -count / 2) diff += count
    animateTo(Math.round(current + diff), 850)
    resumeFlowAtRef.current = performance.now() + 1400
  }, [animateTo, canLoop, count])

  // Reset cleanly when the filtered project list changes (keep mounted card DOM refs intact).
  useLayoutEffect(() => {
    const total = canLoop ? ring.length : count
    ringLengthRef.current = total
    cardRefs.current.length = total
    animRef.current = null
    dragRef.current = null
    flowVelRef.current = 0
    offsetRef.current = initialOffset
    const nextIdx = count ? Math.round(initialOffset) % count : 0
    activeIndexRef.current = nextIdx
    setActiveIndex(nextIdx)
    resumeFlowAtRef.current = performance.now() + 450
    syncTransforms()
    const frame = window.requestAnimationFrame(syncTransforms)
    return () => window.cancelAnimationFrame(frame)
  }, [canLoop, count, initialOffset, projects, ring.length, syncTransforms])

  // Keep spacing responsive to screen size.
  useLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const measure = () => {
      const firstCard = cardRefs.current.find(Boolean)
      const cardW = firstCard?.offsetWidth || Math.min(330, Math.max(238, window.innerHeight * 0.54 * 0.61))
      const gap = window.innerWidth < 640 ? 22 : 34
      stepRef.current = cardW + gap
      syncTransforms()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [count, syncTransforms])

  // Pause auto-advance when off-screen and trigger the slide-down entrance once visible.
  useEffect(() => {
    const el = sectionRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHasEntered(true)
    }
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true)
      return
    }
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries[0]?.isIntersecting ?? false
        inViewRef.current = visible
        if (visible) {
          setHasEntered(true)
          resumeFlowAtRef.current = Math.min(resumeFlowAtRef.current, performance.now() + 300)
        }
      },
      { threshold: 0.16 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Main animation loop: continuous, peaceful river-like horizontal flow that
  // softly decelerates to rest on hover/drag/modal and gently resumes afterward.
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const FLOW_SPEED = 0.145 // cards per second (~6.9s per card, calm unhurried drift)
    let rafId = 0

    const tick = (now: number) => {
      const dt = lastFrameRef.current === null
        ? 0
        : Math.min(0.05, Math.max(0, (now - lastFrameRef.current) / 1000))
      lastFrameRef.current = now

      const anim = animRef.current
      if (anim) {
        const progress = Math.min(1, (now - anim.start) / anim.duration)
        const eased = easeOutQuint(progress)
        offsetRef.current = anim.from + (anim.to - anim.from) * eased
        if (progress >= 1) {
          const total = ringLengthRef.current
          if (canLoop && total > 0) {
            offsetRef.current = ((anim.to % total) + total) % total
          } else {
            offsetRef.current = anim.to
          }
          animRef.current = null
        }
        syncTransforms()
      } else if (canLoop && !dragRef.current && !reducedMotionRef.current) {
        const shouldFlow =
          inViewRef.current &&
          !modalOpenRef.current &&
          now >= resumeFlowAtRef.current
        const targetVel = shouldFlow ? FLOW_SPEED : 0
        const damping = shouldFlow ? 2.4 : 4.2
        flowVelRef.current += (targetVel - flowVelRef.current) * Math.min(1, dt * damping)

        if (Math.abs(flowVelRef.current) > 0.0004) {
          const total = ringLengthRef.current
          let next = offsetRef.current + flowVelRef.current * dt
          if (total > 0) next = ((next % total) + total) % total
          offsetRef.current = next
          syncTransforms()
        } else if (!shouldFlow) {
          flowVelRef.current = 0
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      lastFrameRef.current = null
    }
  }, [canLoop, syncTransforms])

  // Close modal with Escape & step with arrows.
  useEffect(() => {
    if (!modalProject) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalProject(null)
      if (event.key === 'ArrowRight' && count > 1) {
        const idx = (projects.findIndex(p => p.id === modalProject.id) + 1) % count
        setModalProject(projects[idx])
        goToProjectIndex(idx)
      }
      if (event.key === 'ArrowLeft' && count > 1) {
        const idx = (projects.findIndex(p => p.id === modalProject.id) - 1 + count) % count
        setModalProject(projects[idx])
        goToProjectIndex(idx)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [count, goToProjectIndex, modalProject, projects])

  const activeProject = projects[activeIndex] ?? projects[0]
  const activeMeta = activeProject ? getCardMeta(activeProject) : DEFAULT_META

  // Render list (virtual slots for infinite loop, or flat list for 1-2 filtered items).
  const displaySlots = useMemo(() => {
    if (canLoop) return ring
    return projects.map((project, baseIndex) => ({
      project,
      slotKey: project.id,
      baseIndex,
    }))
  }, [canLoop, projects, ring])

  const markLoaded = useCallback((id: string) => {
    setLoadedArt(prev => (prev[id] ? prev : { ...prev, [id]: true }))
  }, [])

  return (
    <section
      ref={sectionRef}
      className="invites-section"
      id="work"
      aria-label="Selected work"
      onKeyDown={event => {
        if (modalProject) return
        if (event.key === 'ArrowRight') { event.preventDefault(); stepBy(1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); stepBy(-1) }
      }}
    >
      {/* Full-bleed 100vh Apple Invites blurred ambient background taking the active card's artwork + gradient */}
      <div className="invites-backdrop" aria-hidden="true">
        <AnimatePresence mode="wait">
          {activeProject && (
            <motion.div
              key={activeProject.id}
              className="invites-backdrop-layer"
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.45 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: activeMeta.gradient }}
            >
              {activeMeta.artwork && loadedArt[activeProject.id] && (
                <img src={activeMeta.artwork} alt="" className="invites-backdrop-img" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="invites-backdrop-vignette" />
      </div>

      {/* Top minimal eyebrow / active filter pill */}
      <motion.div
        className="invites-topbar"
        initial={{ opacity: 0, y: -22 }}
        animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: -22 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="invites-eyebrow">
          {selectedSkill ? `${selectedSkill} work` : 'Selected work'}
        </h2>
        <span className="invites-counter">
          {count ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}` : '00'}
        </span>
        {selectedSkill && (
          <button className="invites-filter-pill" type="button" onClick={onClearFilter}>
            Show all projects <span>×</span>
          </button>
        )}
      </motion.div>

      {count === 0 ? (
        <div className="invites-empty">
          <h2>No matching projects yet</h2>
          <p>This skill is in David’s toolkit, though no named CV project is tagged with it yet.</p>
          <button className="invites-cta" type="button" onClick={onClearFilter}>
            Show all projects
          </button>
        </div>
      ) : (
        <>
          {/* Curved 3D Infinite Carousel */}
          <div
            ref={viewportRef}
            className="invites-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Project showcase carousel"
            onPointerDown={event => {
              if (event.button !== 0 || count <= 1) return
              animRef.current = null
              dragRef.current = {
                pointerId: event.pointerId,
                startX: event.clientX,
                startOffset: offsetRef.current,
                lastX: event.clientX,
                lastTime: performance.now(),
                velocity: 0,
                moved: false,
              }
            }}
            onPointerMove={event => {
              const drag = dragRef.current
              if (!drag || drag.pointerId !== event.pointerId) return
              const dx = event.clientX - drag.startX
              if (!drag.moved && Math.abs(dx) < 6) return
              if (!drag.moved) {
                drag.moved = true
                try {
                  event.currentTarget.setPointerCapture(event.pointerId)
                } catch {
                  // Mobile browsers may reject pointer capture once a touch gesture starts.
                }
              }
              const step = Math.max(180, stepRef.current)
              const now = performance.now()
              const dt = Math.max(8, now - drag.lastTime)
              const instVel = -(event.clientX - drag.lastX) / step / (dt / 1000)
              drag.velocity = drag.velocity * 0.6 + instVel * 0.4
              drag.lastX = event.clientX
              drag.lastTime = now

              const next = drag.startOffset - dx / step
              offsetRef.current = canLoop ? next : Math.max(-0.35, Math.min(count - 0.65, next))
              syncTransforms()
            }}
            onPointerUp={event => {
              const drag = dragRef.current
              if (!drag || drag.pointerId !== event.pointerId) return
              suppressClickRef.current = drag.moved
              dragRef.current = null
              try {
                if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                  event.currentTarget.releasePointerCapture(event.pointerId)
                }
              } catch {
                // Ignore if capture was already released by the browser.
              }
              if (drag.moved) {
                const momentum = Math.max(-1.4, Math.min(1.4, drag.velocity * 0.22))
                flowVelRef.current = 0
                animateTo(Math.round(offsetRef.current + momentum), 720)
                resumeFlowAtRef.current = performance.now() + 1600
              }
            }}
            onPointerCancel={() => {
              if (!dragRef.current) return
              suppressClickRef.current = dragRef.current.moved
              dragRef.current = null
              flowVelRef.current = 0
              animateTo(Math.round(offsetRef.current), 620)
              resumeFlowAtRef.current = performance.now() + 1200
            }}
            onWheel={event => {
              if (count <= 1 || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
              if (Math.abs(event.deltaX) < 16) return
              event.preventDefault()
              if (animRef.current) return
              stepBy(event.deltaX > 0 ? 1 : -1)
            }}
          >
            {displaySlots.map(({ project, slotKey, baseIndex }, slotIndex) => {
              const meta = getCardMeta(project)
              const badges = project.stack.slice(0, 6)
              const isActive = baseIndex === activeIndex
              const distFromStart = Math.abs(
                canLoop ? wrapDelta(slotIndex, initialOffset, ring.length) : slotIndex - initialOffset,
              )
              const enterDelay = Math.min(0.26, distFromStart * 0.075)
              return (
                <button
                  key={slotKey}
                  ref={el => { cardRefs.current[slotIndex] = el }}
                  type="button"
                  id={slotIndex === baseIndex ? project.id : undefined}
                  className={`invites-card${isActive ? ' is-active' : ''}`}
                  aria-label={`${project.title}: ${project.subtitle}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={event => {
                    if (suppressClickRef.current) {
                      suppressClickRef.current = false
                      return
                    }
                    const currentDelta = canLoop
                      ? wrapDelta(slotIndex, offsetRef.current, ring.length)
                      : slotIndex - offsetRef.current
                    if (Math.abs(currentDelta) < 0.35 && event.detail !== 0) {
                      setModalProject(project)
                    } else if (event.detail === 0 && isActive) {
                      setModalProject(project)
                    } else {
                      flowVelRef.current = 0
                      animateTo(canLoop ? Math.round(offsetRef.current + currentDelta) : slotIndex, 820)
                      resumeFlowAtRef.current = performance.now() + 1600
                    }
                  }}
                >
                  <motion.div
                    className="invites-card-inner"
                    initial={{ y: -96, opacity: 0 }}
                    animate={hasEntered ? { y: 0, opacity: 1 } : { y: -96, opacity: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: hasEntered ? enterDelay : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {/* Card Artwork */}
                    <div className="invites-card-media" style={{ background: meta.gradient }}>
                      {meta.artwork && (
                        <img
                          src={meta.artwork}
                          alt=""
                          loading="eager"
                          decoding="async"
                          onLoad={() => markLoaded(project.id)}
                          className={loadedArt[project.id] ? 'is-loaded' : ''}
                        />
                      )}
                    </div>

                    {/* Top-left frosted status pill (Apple Invites signature) */}
                    <span className="invites-card-pill">
                      <span className="invites-card-pill-icon" style={{ color: meta.accent }}>
                        <BadgeIcon kind={meta.icon} />
                      </span>
                      {meta.badge}
                    </span>

                    {/* Progressive frosted bottom scrim matching the card tint */}
                    <div
                      className="invites-card-blur"
                      aria-hidden="true"
                    />
                    <div
                      className="invites-card-scrim"
                      style={{ background: `linear-gradient(to top, ${meta.scrim} 0%, ${meta.scrim.replace(/[\d.]+\)$/, '0.35)')} 48%, transparent 100%)` }}
                      aria-hidden="true"
                    />

                    {/* Card Foreground Content */}
                    <div className="invites-card-content">
                      <div className="invites-avatar-cluster" aria-hidden="true">
                        {badges.map((tech, idx) => {
                          const mono = stackMonogram(tech)
                          return (
                            <span
                              key={tech}
                              className={`invites-avatar invites-avatar-${idx}`}
                              style={{ background: mono.bg, color: mono.color }}
                              title={tech}
                            >
                              {mono.label}
                            </span>
                          )
                        })}
                      </div>
                      <h3 className="invites-card-title">{project.title}</h3>
                      <p className="invites-card-meta">{project.type}</p>
                      <p className="invites-card-sub">{project.subtitle.split('·')[0].trim()}</p>
                    </div>
                  </motion.div>
                </button>
              )
            })}
          </div>

          {/* Apple Invites Bottom Editorial Block + Solid White Pill CTA */}
          <div className="invites-footer">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject?.id}
                className="invites-copy"
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="invites-headline">{activeProject?.title}</h2>
                <p className="invites-description">{activeProject?.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="invites-actions">
              <button
                className="invites-cta"
                type="button"
                onClick={() => activeProject && setModalProject(activeProject)}
              >
                View Project
              </button>
            </div>

            {count > 1 && (
              <div className="invites-nav" aria-label="Carousel pagination">
                <button
                  type="button"
                  className="invites-arrow"
                  aria-label="Previous project"
                  onClick={() => stepBy(-1)}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8 10 12.5" /></svg>
                </button>
                <div className="invites-dots" role="tablist" aria-label="Choose a project">
                  {projects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show ${project.title}`}
                      className={`invites-dot${idx === activeIndex ? ' is-active' : ''}`}
                      onClick={() => goToProjectIndex(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="invites-arrow"
                  aria-label="Next project"
                  onClick={() => stepBy(1)}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" /></svg>
                </button>
              </div>
            )}
          </div>
        </>
      )}

      <div className="invites-scroll-cue">
        <ScrollCue sectionId="work" targetId="contact" label="Scroll down to contact" tone="light" hideWhenVisible="#contact" />
      </div>

      {/* Apple-style frosted detail modal */}
      <AnimatePresence>
        {modalProject && (() => {
          const meta = getCardMeta(modalProject)
          const idx = projects.findIndex(p => p.id === modalProject.id)
          return (
            <motion.div
              className="invites-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setModalProject(null)}
            >
              <motion.article
                className="invites-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="invites-modal-title"
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                onClick={event => event.stopPropagation()}
              >
                <div className="invites-modal-hero" style={{ background: meta.gradient }}>
                  {meta.artwork && loadedArt[modalProject.id] && (
                    <img src={meta.artwork} alt="" />
                  )}
                  <div className="invites-modal-hero-scrim" />
                  <button
                    type="button"
                    className="invites-modal-close"
                    aria-label="Close project details"
                    onClick={() => setModalProject(null)}
                  >
                    ×
                  </button>
                  <span className="invites-card-pill">
                    <span className="invites-card-pill-icon" style={{ color: meta.accent }}>
                      <BadgeIcon kind={meta.icon} />
                    </span>
                    {meta.badge}
                  </span>
                  <div className="invites-modal-hero-copy">
                    <p>{modalProject.subtitle}</p>
                    <h3 id="invites-modal-title">{modalProject.title}</h3>
                  </div>
                </div>
                <div className="invites-modal-body">
                  <p className="invites-modal-description">{modalProject.description}</p>
                  <ul className="invites-modal-tags" aria-label="Technologies used">
                    {modalProject.stack.map(item => <li key={item}>{item}</li>)}
                  </ul>
                  {modalProject.url && (
                    <a className="invites-modal-link" href={modalProject.url} target="_blank" rel="noreferrer">
                      {modalProject.url.replace(/^https?:\/\//, '')} ↗
                    </a>
                  )}
                  {count > 1 && (
                    <div className="invites-modal-footer">
                      <button
                        type="button"
                        onClick={() => {
                          const prev = projects[(idx - 1 + count) % count]
                          setModalProject(prev)
                          goToProjectIndex((idx - 1 + count) % count)
                        }}
                      >
                        ← Previous
                      </button>
                      <span>{String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = projects[(idx + 1) % count]
                          setModalProject(next)
                          goToProjectIndex((idx + 1) % count)
                        }}
                      >
                        Next →
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </section>
  )
}
