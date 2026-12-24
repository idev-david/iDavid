import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { AnimatePresence, motion } from 'motion/react'
import {
  MATERIAL_PRESETS,
  type DieConfig,
  type DieResult,
  type MaterialPreset,
  type RollRecord,
} from './dice/types'
import { createDieMesh, disposeDieMesh } from './dice/geometry'
import { launchDie, stepPhysics, type DieBody, type TrayBounds } from './dice/physics'
import { diceAudio } from './dice/sound'
import './dice.css'

const DESKTOP_BOUNDS: TrayBounds = {
  halfX: 5.2,
  halfZ: 3.1,
  floorY: 0,
}

const MOBILE_BOUNDS: TrayBounds = {
  halfX: 2.3,
  halfZ: 3.7,
  floorY: 0,
}

const PIP_SELECTOR_COORDS: Record<number, Array<[number, number]>> = {
  1: [[50, 50]],
  2: [[30, 30], [70, 70]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[30, 30], [70, 30], [30, 70], [70, 70]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[30, 24], [70, 24], [30, 50], [70, 50], [30, 76], [70, 76]],
}

function createStudioFloorTexture(bgHex: string, spotHex: string): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.48,
  )
  grad.addColorStop(0, spotHex)
  grad.addColorStop(0.65, bgHex)
  grad.addColorStop(1, bgHex)

  ctx.fillStyle = bgHex
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export default function DiceRollerApp() {
  const appRef = useRef<HTMLDivElement | null>(null)
  const mountRef = useRef<HTMLDivElement | null>(null)

  const [diceCount, setDiceCount] = useState<number>(3)
  const [presetIdx, setPresetIdx] = useState<number>(0)
  const [muted, setMuted] = useState<boolean>(false)
  const [isRolling, setIsRolling] = useState<boolean>(false)
  const [latestRoll, setLatestRoll] = useState<RollRecord | null>(null)
  const [history, setHistory] = useState<RollRecord[]>([])
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false)
  const [themeMenuOpen, setThemeMenuOpen] = useState<boolean>(false)

  const preset: MaterialPreset = MATERIAL_PRESETS[presetIdx]

  const sceneRef = useRef<THREE.Scene | null>(null)
  const floorMatRef = useRef<THREE.MeshStandardMaterial | null>(null)
  const bodiesRef = useRef<DieBody[]>([])
  const boundsRef = useRef<TrayBounds>(DESKTOP_BOUNDS)
  const rollingRef = useRef<boolean>(false)
  const mutedRef = useRef<boolean>(muted)
  const dragStartRef = useRef<{ x: number; y: number } | null>(null)

  mutedRef.current = muted

  const activeDice = useMemo<DieConfig[]>(
    () =>
      Array.from({ length: diceCount }, (_, i) => ({
        id: `d6-${i + 1}`,
        sides: 6,
      })),
    [diceCount],
  )

  useEffect(() => {
    document.title = 'RollCraft — 3D Dice Studio'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  // Initialize Seamless Studio WebGL Scene
  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(preset.studioBg)
    scene.fog = new THREE.Fog(preset.studioBg, 18, 36)
    sceneRef.current = scene

    const initAspect = container.clientWidth / Math.max(1, container.clientHeight)
    const isPortraitInit = initAspect < 0.85
    boundsRef.current = isPortraitInit ? MOBILE_BOUNDS : DESKTOP_BOUNDS

    const camera = new THREE.PerspectiveCamera(
      isPortraitInit ? Math.min(50, 34 / Math.pow(Math.max(0.4, initAspect), 0.42)) : 34,
      initAspect,
      0.1,
      60,
    )
    if (isPortraitInit) {
      camera.position.set(0, 10.6, 12.6)
    } else {
      camera.position.set(0, 7.6, 11.2)
    }
    camera.lookAt(0, 0.35, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 0.35, 0)
    controls.enableDamping = true
    controls.dampingFactor = 0.075
    controls.enablePan = true
    controls.screenSpacePanning = false
    controls.minPolarAngle = 0.2
    controls.maxPolarAngle = Math.PI / 2 - 0.06
    controls.minDistance = 6.5
    controls.maxDistance = 22
    controls.update()

    // Soft studio overhead & rim lights for glossy beveled highlights
    const hemi = new THREE.HemisphereLight('#ffffff', preset.studioBg, 1.05)
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight('#fffdf8', 2.05)
    keyLight.position.set(4.5, 11.5, 5.8)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(2048, 2048)
    keyLight.shadow.camera.near = 2
    keyLight.shadow.camera.far = 28
    keyLight.shadow.camera.left = -8
    keyLight.shadow.camera.right = 8
    keyLight.shadow.camera.top = 6
    keyLight.shadow.camera.bottom = -6
    keyLight.shadow.bias = -0.0004
    keyLight.shadow.radius = 4
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight('#ffffff', 0.65)
    fillLight.position.set(-6, 5, 4)
    scene.add(fillLight)

    const backRim = new THREE.DirectionalLight('#ffffff', 0.55)
    backRim.position.set(0, 6, -8)
    scene.add(backRim)

    // Seamless cyclorama floor with subtle center spotlight
    const floorGeo = new THREE.PlaneGeometry(42, 42)
    const floorTex = createStudioFloorTexture(preset.studioBg, preset.spotlightBg)
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.96,
      metalness: 0.0,
    })
    floorMatRef.current = floorMat
    const floor = new THREE.Mesh(floorGeo, floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.y = 0
    floor.receiveShadow = true
    scene.add(floor)

    const ro = new ResizeObserver(() => {
      if (!container) return
      const cw = container.clientWidth
      const ch = Math.max(1, container.clientHeight)
      const aspect = cw / ch
      const portrait = aspect < 0.85
      boundsRef.current = portrait ? MOBILE_BOUNDS : DESKTOP_BOUNDS
      camera.fov = portrait ? Math.min(50, 34 / Math.pow(Math.max(0.4, aspect), 0.42)) : 34
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      renderer.setSize(cw, ch)
    })
    ro.observe(container)

    let rafId = 0
    let lastTime = performance.now()

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate)
      const dt = (now - lastTime) / 1000
      lastTime = now

      controls.update()

      if (bodiesRef.current.length > 0) {
        const allSettled = stepPhysics(bodiesRef.current, boundsRef.current, dt, mutedRef.current)
        if (rollingRef.current && allSettled) {
          rollingRef.current = false
          setIsRolling(false)

          const rawResults: DieResult[] = bodiesRef.current.map((b) => ({
            id: b.id,
            value: b.value,
          }))

          const total = rawResults.reduce((acc, r) => acc + r.value, 0)
          const isDoubles =
            rawResults.length >= 2 && rawResults.every((r) => r.value === rawResults[0].value)

          diceAudio.playSettle(isDoubles, mutedRef.current)

          const record: RollRecord = {
            id: `roll-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            }),
            diceCount: rawResults.length,
            dice: rawResults,
            total,
            isDoubles,
          }

          setLatestRoll(record)
          setHistory((prev) => [record, ...prev].slice(0, 24))
        }
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      controls.dispose()
      for (const b of bodiesRef.current) {
        scene.remove(b.mesh)
        disposeDieMesh(b.mesh)
      }
      bodiesRef.current = []
      floorGeo.dispose()
      floorMat.map?.dispose()
      floorMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Sync studio background & spotlight floor when theme preset changes
  useEffect(() => {
    const scene = sceneRef.current
    const floorMat = floorMatRef.current
    if (scene) {
      scene.background = new THREE.Color(preset.studioBg)
      scene.fog = new THREE.Fog(preset.studioBg, 18, 36)
    }
    if (floorMat) {
      const prevMap = floorMat.map
      floorMat.map = createStudioFloorTexture(preset.studioBg, preset.spotlightBg)
      floorMat.needsUpdate = true
      prevMap?.dispose()
    }
  }, [preset])

  // Initial pose + mesh sync for 1..6 dice
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    for (const b of bodiesRef.current) {
      scene.remove(b.mesh)
      disposeDieMesh(b.mesh)
    }

    const defaultEulers: Array<[number, number, number]> = [
      [0.0, 0.42, 0.0],
      [0.0, -0.32, Math.PI / 2],
      [-Math.PI / 2, 0.25, 0.0],
      [Math.PI / 2, 0.55, 0.0],
      [0.0, 0.15, -Math.PI / 2],
      [Math.PI, -0.4, 0.0],
    ]

    const isPortrait = typeof window !== 'undefined' && window.innerWidth < 768
    const nextBodies: DieBody[] = activeDice.map((cfg, i) => {
      const built = createDieMesh(6, preset)
      const cols = isPortrait ? Math.min(2, activeDice.length) : Math.min(3, activeDice.length)
      const spacing = isPortrait ? 1.75 : 2.15
      const col = i % cols
      const row = Math.floor(i / cols)
      const offsetX = (col - (cols - 1) / 2) * spacing
      const offsetZ = (row - (Math.ceil(activeDice.length / cols) - 1) / 2) * spacing

      const [ex, ey, ez] = defaultEulers[i % defaultEulers.length]
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(ex, ey, ez))

      const body: DieBody = {
        id: cfg.id,
        sides: 6,
        mesh: built.mesh,
        faces: built.faces,
        radius: built.radius,
        halfHeight: built.halfHeight,
        pos: new THREE.Vector3(offsetX, built.halfHeight, offsetZ),
        vel: new THREE.Vector3(0, 0, 0),
        quat: q,
        angVel: new THREE.Vector3(0, 0, 0),
        settled: true,
        settleTime: 0,
        targetQuat: null,
        value: 6,
      }
      built.mesh.position.copy(body.pos)
      built.mesh.quaternion.copy(body.quat)
      scene.add(built.mesh)
      return body
    })

    bodiesRef.current = nextBodies
  }, [activeDice, preset])

  const triggerRoll = useCallback((impulseDir?: THREE.Vector2) => {
    if (bodiesRef.current.length === 0) return
    rollingRef.current = true
    setIsRolling(true)
    setThemeMenuOpen(false)
    bodiesRef.current.forEach((b, idx) => {
      launchDie(b, idx, bodiesRef.current.length, boundsRef.current, impulseDir)
    })
  }, [])

  const selectDiceCount = (count: number) => {
    setDiceCount(count)
    window.setTimeout(() => triggerRoll(), 40)
  }

  const cycleTheme = (dir: -1 | 1) => {
    setPresetIdx((idx) => (idx + dir + MATERIAL_PRESETS.length) % MATERIAL_PRESETS.length)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      void appRef.current?.requestFullscreen?.()
    } else {
      void document.exitFullscreen?.()
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault()
        triggerRoll()
      } else if (e.key === 'ArrowLeft') {
        cycleTheme(-1)
      } else if (e.key === 'ArrowRight') {
        cycleTheme(1)
      } else if (e.key >= '1' && e.key <= '6') {
        selectDiceCount(Number(e.key))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerRoll])

  const sessionStats = useMemo(() => {
    if (history.length === 0) return { rolls: 0, avg: '—', max: '—', doubles: 0 }
    const sum = history.reduce((acc, r) => acc + r.total, 0)
    const max = Math.max(...history.map((r) => r.total))
    const doubles = history.filter((r) => r.isDoubles).length
    return {
      rolls: history.length,
      avg: (sum / history.length).toFixed(1),
      max: String(max),
      doubles,
    }
  }, [history])

  return (
    <div
      ref={appRef}
      className={`dr-studio${preset.isLightStudio ? ' is-light' : ''}`}
      style={{ backgroundColor: preset.studioBg }}
    >
      {/* Full-Bleed 3D WebGL Canvas */}
      <div
        className="dr-stage"
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === 'mouse') return
          dragStartRef.current = { x: e.clientX, y: e.clientY }
        }}
        onPointerUp={(e) => {
          const start = dragStartRef.current
          dragStartRef.current = null
          if (!start) return
          const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y)
          if (dist <= 6) {
            triggerRoll()
          }
        }}
      >
        <div ref={mountRef} className="dr-webgl-mount" />
      </div>

      {/* Top Floating Bar */}
      <header className="dr-top-overlay">
        <a className="dr-back-pill" href="/">
          ← iDavid
        </a>

        <div className="dr-tool-bar">
          <button
            type="button"
            className={`dr-tool-btn${drawerOpen ? ' is-active' : ''}`}
            onClick={() => setDrawerOpen((o) => !o)}
            title="Roll history & stats"
            aria-label="Toggle roll history"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4l2.5 2.5" strokeLinecap="round" />
            </svg>
          </button>

          <div className="dr-theme-pop-wrap">
            <button
              type="button"
              className={`dr-tool-btn${themeMenuOpen ? ' is-active' : ''}`}
              onClick={() => setThemeMenuOpen((o) => !o)}
              title="Studio themes & dice finishes"
              aria-label="Studio themes"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.82 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
              </svg>
            </button>

            <AnimatePresence>
              {themeMenuOpen && (
                <motion.div
                  className="dr-theme-menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                >
                  {MATERIAL_PRESETS.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`dr-theme-opt${idx === presetIdx ? ' is-active' : ''}`}
                      onClick={() => {
                        setPresetIdx(idx)
                        setThemeMenuOpen(false)
                      }}
                    >
                      <span
                        className="dr-theme-dot"
                        style={{ background: m.studioBg, borderColor: m.dieColor }}
                      />
                      <span>{m.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="dr-tool-btn"
            onClick={() => setMuted((m) => !m)}
            title={muted ? 'Unmute audio' : 'Mute audio'}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          >
            {muted ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M22 9l-6 6M16 9l6 6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="dr-tool-btn"
            onClick={toggleFullscreen}
            title="Toggle fullscreen"
            aria-label="Toggle fullscreen"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="dr-top-right-slot">
          <AnimatePresence mode="wait">
            {latestRoll && !isRolling ? (
              <motion.div
                key={latestRoll.id}
                className="dr-total-pill"
                initial={{ opacity: 0, y: -6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              >
                <span className="dr-total-lbl">Total</span>
                <strong>{latestRoll.total}</strong>
                {latestRoll.diceCount > 1 && (
                  <span className="dr-total-parts">
                    ({latestRoll.dice.map((d) => d.value).join(' + ')})
                  </span>
                )}
              </motion.div>
            ) : (
              <div className="dr-total-pill is-idle">
                <span>{isRolling ? 'Rolling…' : 'Tap to roll · Drag to orbit'}</span>
              </div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Side Studio Preset Arrows */}
      <button
        type="button"
        className="dr-side-arrow is-left"
        onClick={() => cycleTheme(-1)}
        aria-label="Previous studio theme"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        className="dr-side-arrow is-right"
        onClick={() => cycleTheme(1)}
        aria-label="Next studio theme"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Bottom Pip-Pattern Dice Count Selector */}
      <nav className="dr-bottom-dock" aria-label="Select number of dice">
        <div className="dr-pip-dock">
          {[1, 2, 3, 4, 5, 6].map((count) => {
            const active = diceCount === count
            return (
              <button
                key={count}
                type="button"
                className={`dr-pip-btn${active ? ' is-active' : ''}`}
                onClick={() => selectDiceCount(count)}
                aria-label={`Roll ${count} ${count === 1 ? 'die' : 'dice'}`}
                aria-pressed={active}
              >
                {active && (
                  <motion.span
                    layoutId="dr-pip-active-bg"
                    className="dr-pip-active-bg"
                    transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  />
                )}
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  {PIP_SELECTOR_COORDS[count].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="7.2" fill="currentColor" />
                  ))}
                </svg>
              </button>
            )
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          className="dr-roll-pill"
          onClick={() => triggerRoll()}
        >
          {isRolling ? 'Rolling…' : 'Roll'}
        </motion.button>
      </nav>

      {/* Slide-over Roll History & Session Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.aside
            className="dr-drawer"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          >
            <div className="dr-drawer-head">
              <strong>Roll History</strong>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close history">
                ×
              </button>
            </div>

            <div className="dr-drawer-stats">
              <div><span>Rolls</span><strong>{sessionStats.rolls}</strong></div>
              <div><span>Average</span><strong>{sessionStats.avg}</strong></div>
              <div><span>High</span><strong>{sessionStats.max}</strong></div>
              <div><span>Matches</span><strong>{sessionStats.doubles}</strong></div>
            </div>

            {history.length === 0 ? (
              <p className="dr-drawer-empty">No rolls yet — click the stage or press Spacebar.</p>
            ) : (
              <div className="dr-drawer-list">
                {history.map((item) => (
                  <div className="dr-drawer-row" key={item.id}>
                    <div>
                      <strong>{item.diceCount} {item.diceCount === 1 ? 'Die' : 'Dice'}</strong>
                      <span>{item.timestamp}</span>
                    </div>
                    <div className="dr-drawer-vals">
                      {item.dice.map((d) => (
                        <span key={d.id}>{d.value}</span>
                      ))}
                      <b>= {item.total}</b>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}
