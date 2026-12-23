import { useEffect, useRef } from 'react'
import type { StoryLiveScreen } from '../story-canvas'

export function PhoneFallbackDevice({
  liveScreen,
  visible,
  fullscreen = false,
}: {
  liveScreen: StoryLiveScreen
  visible: boolean
  fullscreen?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scrubbingRef = useRef(false)

  useEffect(() => {
    if (!visible) return
    const target = canvasRef.current
    if (!target) return
    const ctx = target.getContext('2d')
    if (!ctx) return

    let lastVersion = -1
    const syncFrame = () => {
      ctx.drawImage(liveScreen.canvas, 0, 0, target.width, target.height)
      lastVersion = liveScreen.getVersion()
    }
    syncFrame()

    let rafId = 0
    const loop = () => {
      liveScreen.tick()
      if (liveScreen.getVersion() !== lastVersion) syncFrame()
      rafId = window.requestAnimationFrame(loop)
    }
    rafId = window.requestAnimationFrame(loop)
    return () => window.cancelAnimationFrame(rafId)
  }, [liveScreen, visible])

  useEffect(() => {
    const el = canvasRef.current
    if (!el || !visible) return
    const onWheel = (event: WheelEvent) => {
      const rect = el.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const x = ((event.clientX - rect.left) / rect.width) * liveScreen.canvas.width
      const y = ((event.clientY - rect.top) / rect.height) * liveScreen.canvas.height
      if (liveScreen.handleWheel(x, y, event.deltaY)) {
        event.preventDefault()
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [liveScreen, visible])

  const toCoords = (clientX: number, clientY: number) => {
    const el = canvasRef.current
    if (!el) return null
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return null
    return {
      x: ((clientX - rect.left) / rect.width) * liveScreen.canvas.width,
      y: ((clientY - rect.top) / rect.height) * liveScreen.canvas.height,
    }
  }

  return (
    <div
      className={`duo-fallback-shell${visible ? ' is-visible' : ''}${fullscreen ? ' is-fullscreen' : ''}`}
      aria-hidden={!visible}
    >
      <div className="duo-fallback-frame">
        <span className="duo-fallback-hinge is-top" aria-hidden="true" />
        <span className="duo-fallback-hinge is-bottom" aria-hidden="true" />
        <canvas
          ref={canvasRef}
          width={liveScreen.canvas.width}
          height={liveScreen.canvas.height}
          className="duo-fallback-canvas"
          onPointerDown={event => {
            if (event.button !== 0) return
            const pt = toCoords(event.clientX, event.clientY)
            if (!pt) return
            if (liveScreen.startScrub(pt.x, pt.y)) {
              scrubbingRef.current = true
              event.currentTarget.setPointerCapture(event.pointerId)
            }
          }}
          onPointerMove={event => {
            const pt = toCoords(event.clientX, event.clientY)
            if (!pt) return
            if (scrubbingRef.current) {
              liveScreen.moveScrub(pt.x)
              return
            }
            event.currentTarget.style.cursor = liveScreen.isInteractiveAt(pt.x, pt.y) ? 'pointer' : 'default'
          }}
          onPointerUp={event => {
            if (scrubbingRef.current) {
              scrubbingRef.current = false
              liveScreen.endScrub()
              if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId)
              }
              return
            }
            const pt = toCoords(event.clientX, event.clientY)
            if (pt) liveScreen.handleTap(pt.x, pt.y)
          }}
          onPointerCancel={() => {
            if (scrubbingRef.current) {
              scrubbingRef.current = false
              liveScreen.endScrub()
            }
          }}
        />
      </div>
    </div>
  )
}
