import { memo, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import helloSvg from './hello.svg?raw'

type Dot = { cx: string; cy: string; rx: string; ry: string }

const DOTS: Dot[] = Array.from(helloSvg.matchAll(/<ellipse[^>]*>/g), match => {
  const tag = match[0]
  const read = (name: string) => tag.match(new RegExp(`${name}="([^"]+)"`))?.[1] ?? '0'
  return { cx: read('cx'), cy: read('cy'), rx: read('rx'), ry: read('ry') }
})

const TIME_SCALE = 8
const MAX_FRAME_DELTA = 1 / 30

export const HelloLoader = memo(function HelloLoader({ leaving, onCycle }: { leaving: boolean; onCycle: () => void }) {
  const mark = useRef<HTMLDivElement>(null)
  const latestCycle = useRef(onCycle)
  latestCycle.current = onCycle

  useEffect(() => {
    const svg = mark.current?.querySelector<SVGSVGElement>('#hello-text')
    const dots = mark.current?.querySelectorAll<SVGEllipseElement>('#hello-text ellipse')
    if (!svg || !dots?.length) return

    let completed = false
    let rafId = 0
    let fallbackTimer = 0
    const complete = () => {
      if (completed) return
      completed = true
      window.clearTimeout(fallbackTimer)
      latestCycle.current()
    }

    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(dots, { autoAlpha: 1 })
        gsap.set(svg, { scale: 1, transformOrigin: '50% 50%' })
        complete()
        return
      }

      gsap.set(dots, { autoAlpha: 0 })
      gsap.set(svg, { scale: 0.5, transformOrigin: '50% 50%' })

      const timeline = gsap.timeline({ paused: true })
        .to(dots, { autoAlpha: 1, duration: 1, stagger: 0.05, ease: 'power4.out' })
        .to(svg, { scale: 1, duration: 50 }, '<')

      const totalDuration = timeline.totalDuration()
      const startMs = performance.now()
      let lastTimestamp: number | null = null
      let timelineTime = 0

      // Ensure loader completes on schedule even when the tab is unfocused (rAF paused)
      fallbackTimer = window.setTimeout(complete, Math.ceil((totalDuration / TIME_SCALE) * 1000) + 50)

      const step = (timestamp: number) => {
        if (lastTimestamp === null) {
          lastTimestamp = timestamp
        } else {
          const wallTime = ((timestamp - startMs) / 1000) * TIME_SCALE
          const dt = Math.min(MAX_FRAME_DELTA, Math.max(0, (timestamp - lastTimestamp) / 1000))
          lastTimestamp = timestamp
          timelineTime = Math.min(totalDuration, Math.max(timelineTime + dt * TIME_SCALE, wallTime))
          timeline.totalTime(timelineTime, true)
        }

        if (timelineTime >= totalDuration) {
          complete()
          return
        }
        rafId = window.requestAnimationFrame(step)
      }

      rafId = window.requestAnimationFrame(step)
    }, mark)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(fallbackTimer)
      context.revert()
    }
  }, [])

  return <div className={`hello-loader${leaving ? ' is-leaving' : ''}`} aria-label="Loading iDavid portfolio">
    <div ref={mark} className="hello-loader-mark" aria-hidden="true">
      <svg width="100%" id="hello-text" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 99.16">
        <title>hello</title>
        {DOTS.map((dot, index) => <ellipse key={index} cx={dot.cx} cy={dot.cy} rx={dot.rx} ry={dot.ry} />)}
      </svg>
    </div>
  </div>
})
