import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { AnimatePresence, motion } from 'motion/react'
import { buildSportsCar, type CarRig } from './dash/carModel'
import {
  ATMOSPHERES,
  LANES,
  ROAD_HALF_W,
  TRACK_LENGTH,
  createStaticTrackWorld,
  sampleTrackFrame,
  type AtmosphereTheme,
  type StaticTrackWorld,
  type TrackFrame,
} from './dash/track'
import { dashAudio } from './dash/audio'
import { fetchNearbyStations, type RadioStation } from './dash/radio'
import './dash.css'

type RacePhase = 'title' | 'countdown' | 'racing' | 'finished'

interface CarPaint {
  id: string
  name: string
  hex: string
}

const CAR_PAINTS: CarPaint[] = [
  { id: 'cobalt', name: 'Cobalt Pearl', hex: '#2563eb' },
  { id: 'crimson', name: 'Crimson Corsa', hex: '#dc2626' },
  { id: 'obsidian', name: 'Obsidian Matte', hex: '#1c1f29' },
  { id: 'gold', name: 'Solar Gold', hex: '#eab308' },
]

const TRAFFIC_COLORS = ['#f8fafc', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#cbd5e1']
const TRAFFIC_COUNT = 12
const NITRO_PICKUP_COUNT = 17

interface TrafficEntity {
  rig: CarRig
  s: number
  lane: number
  speed: number
  retired: boolean
}

interface NitroPickup {
  mesh: THREE.Group
  s: number
  lane: number
  collected: boolean
}

function formatLap(ms: number): string {
  const mins = Math.floor(ms / 60000)
  const secs = Math.floor((ms % 60000) / 1000)
  const millis = Math.floor(ms % 1000)
  return `${mins}'${String(secs).padStart(2, '0')}"${String(millis).padStart(3, '0')}`
}

export default function DashApp() {
  const mountRef = useRef<HTMLDivElement | null>(null)

  const [phase, setPhase] = useState<RacePhase>('title')
  const [countdownVal, setCountdownVal] = useState<string>('3')
  const [paint, setPaint] = useState<CarPaint>(CAR_PAINTS[0])
  const [theme, setTheme] = useState<AtmosphereTheme>(ATMOSPHERES[0])
  const [carMuted, setCarMuted] = useState<boolean>(false)
  const [finishReason, setFinishReason] = useState<'won' | 'timeout' | 'crashed'>('won')
  const [finalLap, setFinalLap] = useState<string>(`0'00"000`)
  const [stations, setStations] = useState<RadioStation[]>([])
  const [stationIdx, setStationIdx] = useState<number>(0)
  const [radioOn, setRadioOn] = useState<boolean>(true)
  const [radioStatus, setRadioStatus] = useState<'loading' | 'ready' | 'playing' | 'error'>('loading')
  const [gpsActive, setGpsActive] = useState<boolean>(false)
  const radioAudioRef = useRef<HTMLAudioElement | null>(null)
  const stationsRef = useRef<RadioStation[]>([])
  const stationIdxRef = useRef<number>(0)
  const radioOnRef = useRef<boolean>(true)
  const radioRetriesRef = useRef<number>(0)
  const [bestLaps, setBestLaps] = useState<string[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const raw = window.localStorage.getItem('dash3d-best-laps')
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })

  // Direct DOM refs for HUD readouts (zero React re-renders during 60fps racing)
  const timeElRef = useRef<HTMLElement | null>(null)
  const distElRef = useRef<HTMLElement | null>(null)
  const lapElRef = useRef<HTMLElement | null>(null)
  const speedElRef = useRef<HTMLElement | null>(null)
  const nitroFillRef = useRef<HTMLElement | null>(null)
  const tachoRef = useRef<HTMLDivElement | null>(null)

  // Mutable simulation refs for 60fps loop
  const keysRef = useRef<Record<string, boolean>>({})
  const touchRef = useRef({ left: false, right: false, brake: false, nitro: false })
  const phaseRef = useRef<RacePhase>(phase)
  const themeRef = useRef<AtmosphereTheme>(theme)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const sunLightRef = useRef<THREE.DirectionalLight | null>(null)
  const trackWorldRef = useRef<StaticTrackWorld | null>(null)
  const heroRigRef = useRef<CarRig | null>(null)
  const trafficRef = useRef<TrafficEntity[]>([])
  const nitroPickupsRef = useRef<NitroPickup[]>([])
  const snapCamRef = useRef<boolean>(true)
  const timersRef = useRef<number[]>([])

  const simRef = useRef({
    s: 0,
    lateral: 0,
    lateralVel: 0,
    speed: 0, // m/s (max ~62 m/s = ~223 km/h, nitro ~80 m/s = 288 km/h)
    nitro: 45,
    timeLeft: 55,
    startTimeMs: 0,
    steerVisual: 0,
    shake: 0,
    hitCooldown: 0,
  })

  phaseRef.current = phase
  themeRef.current = theme
  stationsRef.current = stations
  stationIdxRef.current = stationIdx
  radioOnRef.current = radioOn

  const playStationIndex = useCallback((idx: number, listOverride?: RadioStation[]) => {
    const list = listOverride ?? stationsRef.current
    if (!list.length) return
    const safeIdx = ((idx % list.length) + list.length) % list.length
    setStationIdx(safeIdx)
    stationIdxRef.current = safeIdx

    const audio = radioAudioRef.current
    if (!audio) return
    if (!radioOnRef.current) {
      audio.pause()
      setRadioStatus('ready')
      return
    }

    const st = list[safeIdx]
    setRadioStatus('loading')
    if (audio.src !== st.streamUrl) {
      audio.src = st.streamUrl
    }
    audio.volume = 0.62
    void audio
      .play()
      .then(() => {
        radioRetriesRef.current = 0
        setRadioStatus('playing')
      })
      .catch(() => {
        setRadioStatus('ready')
      })
  }, [])

  const cycleStation = useCallback(
    (delta: number) => {
      const list = stationsRef.current
      if (!list.length) return
      radioRetriesRef.current = 0
      playStationIndex(stationIdxRef.current + delta)
    },
    [playStationIndex],
  )

  const locateNearbyStations = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return
    setRadioStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsActive(true)
        void fetchNearbyStations({ lat: pos.coords.latitude, lon: pos.coords.longitude }).then((list) => {
          if (list.length > 0) {
            setStations(list)
            stationsRef.current = list
            playStationIndex(0, list)
          } else {
            setRadioStatus('error')
          }
        })
      },
      () => {
        setRadioStatus(stationsRef.current.length ? 'ready' : 'error')
      },
      { timeout: 6000, maximumAge: 300000 },
    )
  }, [playStationIndex])

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.volume = 0.62
    audio.onerror = () => {
      const list = stationsRef.current
      if (radioOnRef.current && list.length > 1 && radioRetriesRef.current < 4) {
        radioRetriesRef.current += 1
        playStationIndex(stationIdxRef.current + 1)
      } else {
        setRadioStatus('error')
      }
    }
    radioAudioRef.current = audio

    let cancelled = false
    void fetchNearbyStations().then((list) => {
      if (cancelled) return
      if (list.length > 0) {
        setStations(list)
        stationsRef.current = list
        setRadioStatus('ready')
      } else {
        setRadioStatus('error')
      }
    })

    return () => {
      cancelled = true
      audio.pause()
      audio.src = ''
      radioAudioRef.current = null
    }
  }, [playStationIndex])

  useEffect(() => {
    const audio = radioAudioRef.current
    if (!audio) return
    if (!radioOn) {
      audio.pause()
      setRadioStatus((s) => (s === 'playing' ? 'ready' : s))
    } else if (stationsRef.current.length > 0 && phaseRef.current !== 'title') {
      playStationIndex(stationIdxRef.current)
    }
  }, [radioOn, playStationIndex])

  const clearCountdownTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  useEffect(() => {
    document.title = 'Dash 3D — WebGL Arcade Racer'
    return () => {
      clearCountdownTimers()
      document.title = 'David - software engineer'
      dashAudio.dispose()
    }
  }, [clearCountdownTimers])

  useEffect(() => {
    dashAudio.setMuted(carMuted)
  }, [carMuted])

  const updateHudDom = useCallback(
    (speed: number, timeLeft: number, s: number, lapStr: string, nitro: number, boosting: boolean) => {
      if (timeElRef.current) {
        const ceilTime = Math.max(0, Math.ceil(timeLeft))
        timeElRef.current.textContent = String(ceilTime).padStart(2, '0')
        timeElRef.current.classList.toggle('is-low', ceilTime <= 10 && phaseRef.current === 'racing')
      }
      if (distElRef.current) {
        distElRef.current.textContent = `${Math.min(100, Math.max(0, Math.round((s / TRACK_LENGTH) * 100)))}%`
      }
      if (lapElRef.current) {
        lapElRef.current.textContent = lapStr
      }
      if (speedElRef.current) {
        speedElRef.current.textContent = String(Math.round(speed * 3.6))
      }
      if (nitroFillRef.current) {
        nitroFillRef.current.style.width = `${Math.round(nitro)}%`
      }
      if (tachoRef.current) {
        tachoRef.current.classList.toggle('is-boosting', boosting)
      }
    },
    [],
  )

  const resetSimulation = useCallback(() => {
    simRef.current = {
      s: 0,
      lateral: 0,
      lateralVel: 0,
      speed: 0,
      nitro: 45,
      timeLeft: 55,
      startTimeMs: performance.now(),
      steerVisual: 0,
      shake: 0,
      hitCooldown: 0,
    }
    snapCamRef.current = true
    updateHudDom(0, 55, 0, `0'00"000`, 45, false)

    trafficRef.current.forEach((car, i) => {
      car.s = 95 + i * 95
      car.lane = LANES[i % LANES.length]
      car.retired = false
    })

    nitroPickupsRef.current.forEach((pod) => {
      pod.collected = false
    })
  }, [updateHudDom])

  const startRace = useCallback(() => {
    if (phaseRef.current === 'countdown' || phaseRef.current === 'racing') return
    clearCountdownTimers()
    dashAudio.startEngine()
    resetSimulation()
    if (radioOnRef.current && stationsRef.current.length > 0) {
      playStationIndex(stationIdxRef.current)
    }
    setPhase('countdown')
    setCountdownVal('3')
    dashAudio.playBeep(false)

    timersRef.current.push(
      window.setTimeout(() => {
        setCountdownVal('2')
        dashAudio.playBeep(false)
      }, 800),
      window.setTimeout(() => {
        setCountdownVal('1')
        dashAudio.playBeep(false)
      }, 1600),
      window.setTimeout(() => {
        setCountdownVal('GO!')
        dashAudio.playBeep(true)
        simRef.current.startTimeMs = performance.now()
        setPhase('racing')
      }, 2400),
    )
  }, [clearCountdownTimers, resetSimulation])

  // Keyboard bindings
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault()
      }
      keysRef.current[e.code] = true
      if ((e.code === 'KeyC' || e.code === 'Space') && (phaseRef.current === 'title' || phaseRef.current === 'finished')) {
        startRace()
      } else if (e.code === 'KeyM') {
        setCarMuted((m) => !m)
      } else if (e.code === 'KeyR') {
        cycleStation(1)
      } else if (e.code === 'Escape' && (phaseRef.current === 'racing' || phaseRef.current === 'countdown')) {
        clearCountdownTimers()
        resetSimulation()
        setPhase('title')
      }
    }
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [startRace, resetSimulation, clearCountdownTimers, cycleStation])

  // Initialize Three.js Scene
  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(themeRef.current.fogColor, 72, 260)
    sceneRef.current = scene

    const aspect = container.clientWidth / Math.max(1, container.clientHeight)
    const baseFov = aspect < 0.85 ? 60 : 50
    const camera = new THREE.PerspectiveCamera(baseFov, aspect, 0.25, 420)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.06
    container.appendChild(renderer.domElement)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture
    scene.environment = envTex

    // Lighting
    const hemi = new THREE.HemisphereLight('#ffffff', '#2d2438', 0.9)
    scene.add(hemi)

    const sun = new THREE.DirectionalLight(themeRef.current.sunColor, 2.15)
    sun.position.set(18, 30, 14)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.camera.left = -24
    sun.shadow.camera.right = 24
    sun.shadow.camera.top = 24
    sun.shadow.camera.bottom = -24
    sun.shadow.camera.far = 95
    sun.shadow.bias = -0.0006
    sunLightRef.current = sun
    scene.add(sun)
    scene.add(sun.target)

    // Static continuous 3D spline track & pine scenery (zero per-frame geometry rebuilds)
    const trackWorld = createStaticTrackWorld(themeRef.current)
    trackWorldRef.current = trackWorld
    scene.add(trackWorld.group)

    // Hero Sports Car
    const heroRig = buildSportsCar(paint.hex, true)
    heroRig.root.rotation.order = 'YXZ'
    heroRigRef.current = heroRig
    scene.add(heroRig.root)

    // Traffic Cars
    const traffic: TrafficEntity[] = Array.from({ length: TRAFFIC_COUNT }, (_, idx) => {
      const col = TRAFFIC_COLORS[idx % TRAFFIC_COLORS.length]
      const rig = buildSportsCar(col, false)
      rig.root.rotation.order = 'YXZ'
      scene.add(rig.root)
      return {
        rig,
        s: 95 + idx * 95,
        lane: LANES[idx % LANES.length],
        speed: 19 + (idx % 4) * 3.5,
        retired: false,
      }
    })
    trafficRef.current = traffic

    // Collectible 3D Nitro Pickups placed along the highway
    const podCoreGeo = new THREE.OctahedronGeometry(0.46, 0)
    const podRingGeo = new THREE.TorusGeometry(0.64, 0.055, 8, 24)
    const podCoreMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0ea5e9',
      emissiveIntensity: 1.5,
      roughness: 0.15,
      metalness: 0.4,
    })
    const podRingMat = new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      emissive: '#38bdf8',
      emissiveIntensity: 1.1,
      roughness: 0.2,
    })
    const podFrame: TrackFrame = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, curvature: 0 }
    const nitroPickups: NitroPickup[] = Array.from({ length: NITRO_PICKUP_COUNT }, (_, idx) => {
      const s = 125 + idx * 145
      const lane = LANES[(idx * 2 + 1) % LANES.length]
      sampleTrackFrame(s, podFrame)
      const rx = Math.cos(podFrame.yaw)
      const rz = -Math.sin(podFrame.yaw)

      const pod = new THREE.Group()
      const core = new THREE.Mesh(podCoreGeo, podCoreMat)
      const ring = new THREE.Mesh(podRingGeo, podRingMat)
      ring.rotation.x = Math.PI / 2.6
      pod.add(core, ring)
      pod.position.set(podFrame.x + rx * lane, podFrame.y + 0.72, podFrame.z + rz * lane)
      scene.add(pod)

      return { mesh: pod, s, lane, collected: false }
    })
    nitroPickupsRef.current = nitroPickups

    let currentBaseFov = baseFov
    const ro = new ResizeObserver(() => {
      if (!container) return
      const cw = container.clientWidth
      const ch = Math.max(1, container.clientHeight)
      const a = cw / ch
      currentBaseFov = a < 0.85 ? 60 : 50
      camera.aspect = a
      camera.updateProjectionMatrix()
      renderer.setSize(cw, ch)
    })
    ro.observe(container)

    // Pre-allocated scratch objects for zero-GC 60fps loop
    const heroFrame: TrackFrame = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, curvature: 0 }
    const carFrame: TrackFrame = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, curvature: 0 }
    const carWorldPos = new THREE.Vector3()
    const camPos = new THREE.Vector3(0, 2.75, 6.2)
    const camLook = new THREE.Vector3(0, 1.0, -18)
    const desiredCamPos = new THREE.Vector3()
    const desiredCamLook = new THREE.Vector3()

    let rafId = 0
    let lastTime = performance.now()
    let hudTimer = 0

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate)
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now

      const sim = simRef.current
      const currentPhase = phaseRef.current
      const k = keysRef.current
      const tCtrl = touchRef.current

      const brake = currentPhase === 'racing' && (k.ArrowDown || k.KeyS || tCtrl.brake)
      const gas = currentPhase === 'racing' && !brake // Auto-accelerates forward by default
      const steerLeft = currentPhase === 'racing' && (k.ArrowLeft || k.KeyA || tCtrl.left)
      const steerRight = currentPhase === 'racing' && (k.ArrowRight || k.KeyD || tCtrl.right)
      const nitroActive =
        gas && (k.ShiftLeft || k.ShiftRight || k.Space || k.KeyN || tCtrl.nitro) && sim.nitro > 1

      if (currentPhase === 'racing') {
        sim.timeLeft = Math.max(0, sim.timeLeft - dt)

        const topSpeed = nitroActive ? 80 : 62
        if (nitroActive) {
          sim.nitro = Math.max(0, sim.nitro - 24 * dt)
        } else {
          sim.nitro = Math.min(100, sim.nitro + 1.8 * dt)
        }

        if (gas) {
          sim.speed += (nitroActive ? 50 : 28) * dt
        } else if (brake) {
          sim.speed -= 52 * dt
        }

        // Gentle off-road kerb/gravel slowdown
        if (Math.abs(sim.lateral) > ROAD_HALF_W + 0.15 && sim.speed > 22) {
          sim.speed -= 32 * dt
        }
        sim.speed = Math.max(0, Math.min(topSpeed, sim.speed))

        // Sample track frame at current position
        sampleTrackFrame(sim.s, heroFrame)

        // Smoothly damped steering + gentle outward centrifugal feel in curves
        const steerInput = (steerRight ? 1 : 0) - (steerLeft ? 1 : 0)
        const speedFactor = Math.min(1, sim.speed / 16)
        const targetLatVel = steerInput * 8.4 * speedFactor - heroFrame.curvature * sim.speed * 1.45
        const latLerp = 1 - Math.exp(-12 * dt)
        sim.lateralVel += (targetLatVel - sim.lateralVel) * latLerp
        sim.lateral = Math.max(-ROAD_HALF_W - 1.8, Math.min(ROAD_HALF_W + 1.8, sim.lateral + sim.lateralVel * dt))

        const steerLerp = 1 - Math.exp(-12 * dt)
        sim.steerVisual += (steerInput - sim.steerVisual) * steerLerp
        sim.s += sim.speed * dt

        // Win / Timeout detection
        if (sim.s >= TRACK_LENGTH) {
          const lapStr = formatLap(performance.now() - sim.startTimeMs)
          setFinalLap(lapStr)
          setFinishReason('won')
          setPhase('finished')
          dashAudio.playFinish()
          setBestLaps((prev) => {
            const next = [...prev, lapStr].sort().slice(0, 5)
            try {
              window.localStorage.setItem('dash3d-best-laps', JSON.stringify(next))
            } catch {
              // ignore storage errors
            }
            return next
          })
        } else if (sim.timeLeft <= 0) {
          setFinishReason('timeout')
          setPhase('finished')
        }
      } else if (currentPhase === 'title') {
        // Gentle scenic autopilot cruise along the highway behind the title modal
        sim.s = (sim.s + 16 * dt) % (TRACK_LENGTH - 260)
        sim.speed = 16
        sim.lateral = Math.sin(now * 0.00055) * 1.4
        sim.lateralVel = 0
        sim.steerVisual += (Math.cos(now * 0.00055) * 0.25 - sim.steerVisual) * (1 - Math.exp(-6 * dt))
      } else {
        // Countdown standstill or smooth finish cooldown
        sim.speed = Math.max(0, sim.speed - 36 * dt)
        sim.s = Math.min(TRACK_LENGTH + 140, sim.s + sim.speed * dt)
        sim.steerVisual *= Math.exp(-8 * dt)
      }

      // Compute exact Hero Car world transform on the 3D spline
      sampleTrackFrame(sim.s, heroFrame)
      const fwdX = -Math.sin(heroFrame.yaw)
      const fwdZ = -Math.cos(heroFrame.yaw)
      const rightX = Math.cos(heroFrame.yaw)
      const rightZ = -Math.sin(heroFrame.yaw)

      carWorldPos.set(
        heroFrame.x + rightX * sim.lateral,
        heroFrame.y,
        heroFrame.z + rightZ * sim.lateral,
      )

      const hero = heroRigRef.current
      if (hero) {
        hero.root.position.copy(carWorldPos)
        hero.root.rotation.set(heroFrame.pitch, heroFrame.yaw - sim.steerVisual * 0.075, 0)

        const wheelSpin = sim.speed * dt * 2.8
        for (let w = 0; w < hero.wheels.length; w++) {
          hero.wheels[w].rotation.x -= wheelSpin
        }
        for (let w = 0; w < hero.frontWheels.length; w++) {
          hero.frontWheels[w].rotation.y = -sim.steerVisual * 0.32
        }
        hero.bodyGroup.rotation.z = -sim.steerVisual * 0.065 * Math.min(1, sim.speed / 24)
        hero.bodyGroup.rotation.x = brake ? -0.032 : nitroActive ? 0.038 : gas ? 0.018 : 0
        hero.brakeLights.emissiveIntensity = brake ? 2.8 : 1.05
        if (hero.nitroFlames) {
          hero.nitroFlames.visible = nitroActive
          if (nitroActive) {
            const flicker = 0.88 + Math.sin(now * 0.05) * 0.22
            hero.nitroFlames.scale.set(1, 1, flicker)
          }
        }
      }

      // Update Collectible Nitro Pickups
      for (let i = 0; i < nitroPickupsRef.current.length; i++) {
        const pod = nitroPickupsRef.current[i]
        const relS = pod.s - sim.s
        if (pod.collected || relS < -12 || relS > 260) {
          pod.mesh.visible = false
          continue
        }
        pod.mesh.visible = true
        pod.mesh.rotation.y += dt * 2.6
        pod.mesh.position.y =
          sampleTrackFrame(pod.s, carFrame).y + 0.72 + Math.sin(now * 0.0045 + i) * 0.12

        if (
          currentPhase === 'racing' &&
          Math.abs(relS) < 3.4 &&
          Math.abs(pod.lane - sim.lateral) < 1.95
        ) {
          pod.collected = true
          pod.mesh.visible = false
          sim.nitro = Math.min(100, sim.nitro + 36)
          dashAudio.playPickup()
        }
      }

      // Move Horizon ground & DirectionalLight shadow frustum cleanly with hero car
      trackWorld.horizonPlane.position.set(carWorldPos.x, -5.5, carWorldPos.z)
      sun.position.set(carWorldPos.x + 18, carWorldPos.y + 30, carWorldPos.z + 14)
      sun.target.position.copy(carWorldPos)

      // Update Traffic Cars & Check Collisions
      if (sim.hitCooldown > 0) sim.hitCooldown -= dt
      if (sim.shake > 0) sim.shake = Math.max(0, sim.shake - dt * 3.0)

      for (let i = 0; i < trafficRef.current.length; i++) {
        const car = trafficRef.current[i]
        if (car.retired) {
          car.rig.root.visible = false
          continue
        }

        car.s += car.speed * dt

        if (car.s > TRACK_LENGTH + 45) {
          car.retired = true
          car.rig.root.visible = false
          continue
        }

        if (car.s < sim.s - 28) {
          const respawnS = sim.s + 265 + Math.random() * 85
          if (respawnS >= TRACK_LENGTH - 95) {
            car.retired = true
            car.rig.root.visible = false
            continue
          }
          car.s = respawnS
          car.lane = LANES[Math.floor(Math.random() * LANES.length)]
        }

        const relS = car.s - sim.s
        if (relS > -26 && relS < 285) {
          car.rig.root.visible = true
          sampleTrackFrame(car.s, carFrame)
          const crX = Math.cos(carFrame.yaw)
          const crZ = -Math.sin(carFrame.yaw)
          car.rig.root.position.set(
            carFrame.x + crX * car.lane,
            carFrame.y,
            carFrame.z + crZ * car.lane,
          )
          car.rig.root.rotation.set(carFrame.pitch, carFrame.yaw, 0)
          for (let w = 0; w < car.rig.wheels.length; w++) {
            car.rig.wheels[w].rotation.x -= car.speed * dt * 2.8
          }

          // Bumper-to-bumper collision triggers immediate Game Over
          if (
            currentPhase === 'racing' &&
            Math.abs(relS) < 3.45 &&
            Math.abs(car.lane - sim.lateral) < 1.58
          ) {
            sim.speed = 0
            sim.shake = 0.45
            dashAudio.playHit()
            setFinishReason('crashed')
            setPhase('finished')
          }
        } else {
          car.rig.root.visible = false
        }
      }

      // Smooth Chase Camera with frame-rate-independent exponential damping
      const speedRatio = sim.speed / 62
      desiredCamPos.set(
        carWorldPos.x - fwdX * (6.2 - speedRatio * 0.4) + rightX * (sim.steerVisual * 0.2),
        carWorldPos.y + 2.65 - speedRatio * 0.12,
        carWorldPos.z - fwdZ * (6.2 - speedRatio * 0.4) + rightZ * (sim.steerVisual * 0.2),
      )
      desiredCamLook.set(
        carWorldPos.x + fwdX * 18,
        carWorldPos.y + 0.95 + heroFrame.pitch * 3.5,
        carWorldPos.z + fwdZ * 18,
      )

      if (snapCamRef.current) {
        camPos.copy(desiredCamPos)
        camLook.copy(desiredCamLook)
        snapCamRef.current = false
      } else {
        const posBlend = 1 - Math.exp(-15 * dt)
        const lookBlend = 1 - Math.exp(-18 * dt)
        camPos.lerp(desiredCamPos, posBlend)
        camLook.lerp(desiredCamLook, lookBlend)
      }

      const shakeX = sim.shake > 0 ? (Math.random() - 0.5) * sim.shake : 0
      const shakeY = sim.shake > 0 ? (Math.random() - 0.5) * sim.shake : 0
      camera.position.set(camPos.x + shakeX, camPos.y + shakeY, camPos.z)
      camera.lookAt(camLook)

      const targetFov = currentBaseFov + speedRatio * 5.5
      const nextFov = camera.fov + (targetFov - camera.fov) * (1 - Math.exp(-6 * dt))
      if (Math.abs(nextFov - camera.fov) > 0.015) {
        camera.fov = nextFov
        camera.updateProjectionMatrix()
      }

      dashAudio.updateEngine(speedRatio, currentPhase === 'racing')

      // Update DOM refs directly (~25Hz throttle, zero React state triggers)
      hudTimer += dt
      if (hudTimer >= 0.04) {
        hudTimer = 0
        const lapStr = currentPhase === 'racing' ? formatLap(performance.now() - sim.startTimeMs) : `0'00"000`
        updateHudDom(sim.speed, sim.timeLeft, sim.s, lapStr, sim.nitro, nitroActive)
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      trackWorld.dispose()
      heroRig.dispose()
      traffic.forEach((c) => c.rig.dispose())
      podCoreGeo.dispose()
      podRingGeo.dispose()
      podCoreMat.dispose()
      podRingMat.dispose()
      roomEnv.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Live update Hero Car paint without recreating the WebGL context
  useEffect(() => {
    const hero = heroRigRef.current
    const scene = sceneRef.current
    if (!hero || !scene) return
    scene.remove(hero.root)
    hero.dispose()
    const nextRig = buildSportsCar(paint.hex, true)
    nextRig.root.rotation.order = 'YXZ'
    heroRigRef.current = nextRig
    scene.add(nextRig.root)
  }, [paint])

  // Live update Atmosphere colors, fog & sun without recreating WebGL context
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.fog = new THREE.Fog(theme.fogColor, 72, 260)
    }
    if (sunLightRef.current) {
      sunLightRef.current.color.set(theme.sunColor)
    }
    if (trackWorldRef.current) {
      trackWorldRef.current.setTheme(theme)
    }
  }, [theme])

  return (
    <div
      className="dsh-app"
      style={{
        background: `linear-gradient(to bottom, ${theme.skyTop} 0%, ${theme.skyBottom} 52%, ${theme.fogColor} 100%)`,
      }}
    >
      {/* 3D WebGL Viewport */}
      <div ref={mountRef} className="dsh-webgl" />

      {/* Top HUD */}
      <header className="dsh-hud-top">
        <div className="dsh-hud-group">
          <div className="dsh-stat-pill">
            <span>TIME</span>
            <strong ref={timeElRef}>55</strong>
          </div>
          <div className="dsh-stat-pill">
            <span>DIST</span>
            <strong ref={distElRef}>0%</strong>
          </div>
          <div className="dsh-stat-pill">
            <span>LAP</span>
            <strong ref={lapElRef}>0&apos;00&quot;000</strong>
          </div>
        </div>

        <div className="dsh-hud-actions">
          <div className="dsh-atmo-switch">
            {ATMOSPHERES.map((a) => (
              <button
                key={a.id}
                type="button"
                className={theme.id === a.id ? 'is-active' : ''}
                onClick={() => setTheme(a)}
              >
                {a.name.split(' ')[0]}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`dsh-icon-btn${carMuted ? ' is-muted' : ''}`}
            onClick={() => setCarMuted((m) => !m)}
            aria-label={carMuted ? 'Unmute car sound' : 'Mute car sound'}
            title="Toggle engine & car sound effects (M)"
          >
            {carMuted ? 'Car SFX: Off' : 'Car SFX: On'}
          </button>

          <a className="dsh-back-link" href="/">← iDavid</a>
        </div>
      </header>

      {/* In-Game Nearby Live Radio Tuner */}
      <div className="dsh-radio">
        <button
          type="button"
          className={`dsh-radio-toggle${radioOn ? ' is-live' : ''}`}
          onClick={() => {
            setRadioOn((v) => {
              const next = !v
              radioOnRef.current = next
              if (next && stationsRef.current.length > 0) {
                window.setTimeout(() => playStationIndex(stationIdxRef.current), 0)
              }
              return next
            })
          }}
          aria-label={radioOn ? 'Turn off radio' : 'Turn on radio'}
          title="Toggle live car radio independently"
        >
          {radioOn ? (radioStatus === 'playing' ? 'FM ON' : 'FM READY') : 'FM OFF'}
        </button>

        <button
          type="button"
          className="dsh-radio-step"
          onClick={() => cycleStation(-1)}
          disabled={stations.length === 0}
          aria-label="Previous radio station"
        >
          ◀
        </button>

        <div className="dsh-radio-meta">
          <strong>
            {stations[stationIdx]?.name ||
              (radioStatus === 'loading' ? 'Tuning nearby FM...' : 'No nearby stream')}
          </strong>
          <span>
            {stations[stationIdx]
              ? `${stations[stationIdx].place} · ${stationIdx + 1}/${stations.length}`
              : 'Radio Browser'}
          </span>
        </div>

        <button
          type="button"
          className="dsh-radio-step"
          onClick={() => cycleStation(1)}
          disabled={stations.length === 0}
          aria-label="Next radio station"
        >
          ▶
        </button>

        <button
          type="button"
          className={`dsh-radio-gps${gpsActive ? ' is-active' : ''}`}
          onClick={locateNearbyStations}
          title="Sort by closest GPS radio stations"
          aria-label="Find nearest stations via GPS"
        >
          Near
        </button>
      </div>

      {/* Bottom Right Speedometer & Nitro */}
      {phase === 'racing' && (
        <div ref={tachoRef} className="dsh-tacho">
          <div className="dsh-speed-row">
            <strong ref={speedElRef}>0</strong>
            <span>km/h</span>
          </div>
          <div className="dsh-nitro-bar">
            <span>NITRO</span>
            <div><i ref={nitroFillRef} style={{ width: '45%' }} /></div>
          </div>
        </div>
      )}

      {/* Touch Pedals for Mobile / Tablet */}
      {phase === 'racing' && (
        <div className="dsh-touch-pad">
          <div className="dsh-touch-steer">
            <button
              type="button"
              onPointerDown={() => { touchRef.current.left = true }}
              onPointerUp={() => { touchRef.current.left = false }}
              onPointerLeave={() => { touchRef.current.left = false }}
              onPointerCancel={() => { touchRef.current.left = false }}
              aria-label="Steer left"
            >
              ◀
            </button>
            <button
              type="button"
              onPointerDown={() => { touchRef.current.right = true }}
              onPointerUp={() => { touchRef.current.right = false }}
              onPointerLeave={() => { touchRef.current.right = false }}
              onPointerCancel={() => { touchRef.current.right = false }}
              aria-label="Steer right"
            >
              ▶
            </button>
          </div>
          <div className="dsh-touch-pedals">
            <button
              type="button"
              className="is-brake"
              onPointerDown={() => { touchRef.current.brake = true }}
              onPointerUp={() => { touchRef.current.brake = false }}
              onPointerLeave={() => { touchRef.current.brake = false }}
              onPointerCancel={() => { touchRef.current.brake = false }}
            >
              BRAKE
            </button>
            <button
              type="button"
              className="is-nitro"
              onPointerDown={() => { touchRef.current.nitro = true }}
              onPointerUp={() => { touchRef.current.nitro = false }}
              onPointerLeave={() => { touchRef.current.nitro = false }}
              onPointerCancel={() => { touchRef.current.nitro = false }}
            >
              NITRO
            </button>
          </div>
        </div>
      )}

      {/* Title / Countdown / Finish Overlay */}
      <AnimatePresence>
        {phase !== 'racing' && (
          <motion.div
            className="dsh-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {phase === 'countdown' ? (
              <motion.div
                key={countdownVal}
                className="dsh-countdown"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.3, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                {countdownVal}
              </motion.div>
            ) : (
              <motion.div
                className="dsh-modal"
                initial={{ y: 18, opacity: 0, scale: 0.96 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              >
                <span className="dsh-kicker">
                  {phase === 'finished'
                    ? finishReason === 'won'
                      ? 'Checkered Flag · Course Complete'
                      : finishReason === 'crashed'
                        ? 'Collision · Traffic Impact'
                        : 'Time Expired'
                    : '3D Arcade Highway Sprint · Three.js & Motion'}
                </span>
                <h1>
                  {phase === 'finished'
                    ? finishReason === 'won'
                      ? finalLap
                      : finishReason === 'crashed'
                        ? 'GAME OVER'
                        : 'TIME UP'
                    : 'DASH 3D'}
                </h1>

                <div className="dsh-paint-row">
                  <span>Car Paint</span>
                  <div>
                    {CAR_PAINTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`dsh-paint-dot${paint.id === p.id ? ' is-active' : ''}`}
                        style={{ background: p.hex }}
                        onClick={() => setPaint(p)}
                        title={p.name}
                        aria-label={p.name}
                      />
                    ))}
                  </div>
                </div>

                {bestLaps.length > 0 && (
                  <div className="dsh-leaderboard">
                    <span>Best Lap Times</span>
                    <div className="dsh-lap-list">
                      {bestLaps.slice(0, 3).map((l, i) => (
                        <div key={`${l}-${i}`}>
                          <small>#{i + 1}</small>
                          <strong>{l}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="dsh-modal-actions">
                  <button type="button" className="dsh-start-btn" onClick={startRace}>
                    {phase === 'finished' ? 'Race Again' : 'Start Race'}
                  </button>
                  {phase === 'finished' && (
                    <a className="dsh-exit-btn" href="/">
                      Exit Game
                    </a>
                  )}
                </div>

                <p className="dsh-controls-hint">
                  Auto-Gas · <kbd>A</kbd><kbd>D</kbd>/<kbd>←</kbd><kbd>→</kbd> Steer · <kbd>S</kbd>/<kbd>↓</kbd> Brake · <kbd>Space</kbd> Nitro · <kbd>R</kbd> Radio
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
