import { useCallback, useEffect, useRef, useState } from 'react'
import { animate } from 'motion'
import { resolveGlyphPath } from './gooey/glyphPaths'
import './gooey.css'

const NB_CIRCLES = 36
const CIRCLE_RADIUS = 16

export default function GooeyTextApp() {
  const [char, setChar] = useState<string>('a')
  const activeCharRef = useRef<string>('a')
  const hiddenInputRef = useRef<HTMLInputElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const circlesRef = useRef<Array<SVGCircleElement | null>>([])
  const animControlsRef = useRef<Array<{ stop: () => void }>>([])

  const morphToPath = useCallback((nextChar: string, immediate = false) => {
    const pathEl = pathRef.current
    if (!pathEl) return

    pathEl.setAttribute('d', resolveGlyphPath(nextChar))
    const length = pathEl.getTotalLength()
    const step = length / Math.max(1, NB_CIRCLES - 1)

    // Cancel any active per-circle animation so rapid typing flows cleanly
    animControlsRef.current.forEach((ctrl) => ctrl.stop())
    animControlsRef.current = []

    circlesRef.current.forEach((circle, i) => {
      if (!circle) return
      const { x, y } = pathEl.getPointAtLength(Math.min(length, i * step))

      if (immediate) {
        circle.setAttribute('cx', String(x))
        circle.setAttribute('cy', String(y))
      } else {
        const ctrl = animate(
          circle,
          { cx: x, cy: y },
          {
            delay: i * 0.024,
            duration: 0.72,
            ease: 'easeOut',
          },
        )
        animControlsRef.current.push(ctrl)
      }
    })
  }, [])

  const handleCharInput = useCallback(
    (raw: string) => {
      const nextChar = raw.slice(-1)
      if (!nextChar || /^\s$/.test(nextChar) || nextChar === activeCharRef.current) return
      activeCharRef.current = nextChar
      setChar(nextChar)
      morphToPath(nextChar, false)
    },
    [morphToPath],
  )

  useEffect(() => {
    document.title = 'Gooey Text'
    morphToPath('a', true)
    return () => {
      animControlsRef.current.forEach((ctrl) => ctrl.stop())
      document.title = 'David - software engineer'
    }
  }, [morphToPath])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (document.activeElement === hiddenInputRef.current) return
      if (e.key.length === 1 && !/^\s$/.test(e.key)) {
        handleCharInput(e.key)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleCharInput])

  return (
    <div
      className="goy-app"
      onClick={() => {
        if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
          hiddenInputRef.current?.focus()
        }
      }}
    >
      <a className="goy-back" href="/" onClick={(e) => e.stopPropagation()}>
        ← iDavid
      </a>

      <input
        ref={hiddenInputRef}
        className="goy-hidden-input"
        type="text"
        value=""
        onChange={(e) => {
          if (e.target.value) handleCharInput(e.target.value)
        }}
        aria-label="Type any alphabet"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
      />

      <main className="goy-center">
        <header className="goy-header">
          <h1>Gooey Text</h1>
          <p>Type any alphabet</p>
        </header>

        <svg className="goy-svg" viewBox="0 0 256 256" aria-live="polite">
          <defs>
            <filter
              id="gooey-liquid-filter"
              filterUnits="userSpaceOnUse"
              x="-64"
              y="-64"
              width="384"
              height="384"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="13" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -13"
                result="goo"
              />
              <feFlood floodColor="#ffffff" result="white" />
              <feComposite in="white" in2="goo" operator="in" />
            </filter>
          </defs>

          <path ref={pathRef} d={resolveGlyphPath('a')} className="goy-guide-path" />

          <g filter="url(#gooey-liquid-filter)">
            {Array.from({ length: NB_CIRCLES }, (_, i) => (
              <circle
                key={i}
                ref={(el) => {
                  circlesRef.current[i] = el
                }}
                cx="128"
                cy="128"
                r={CIRCLE_RADIUS}
                fill="#ffffff"
              />
            ))}
          </g>
        </svg>

        <div className="goy-showing">
          <span>Showing</span>
          <strong>{char}</strong>
        </div>
      </main>

      <footer className="goy-credit">
        <span>built by David</span>
      </footer>
    </div>
  )
}
