import { useEffect, useEffectEvent, useRef, useState, type ComponentProps } from 'react'
import { useMotionValueEvent, useReducedMotion } from 'motion/react'
import { ACESFilmicToneMapping, AmbientLight, Box3, CanvasTexture, DirectionalLight, PerspectiveCamera, PMREMGenerator, Raycaster, Scene, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer, type Texture } from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { loadPhone } from './model'
import { foldChoreography } from './fold-choreography'
import { useFoldablePhone } from './FoldablePhone'

export type LiveScreen = {
  canvas: HTMLCanvasElement
  tick: () => boolean
  isInteractiveAt: (x: number, y: number) => boolean
  startScrub?: (x: number, y: number) => boolean
  moveScrub?: (x: number) => void
  endScrub?: () => void
  handleTap: (x: number, y: number) => boolean
  handleWheel: (x: number, y: number, deltaY: number) => boolean
}

type PhoneModel = Awaited<ReturnType<typeof loadPhone>>
type Surface = { model: PhoneModel; renderer: WebGLRenderer; draw: () => void }
export type PhoneDeviceProps = ComponentProps<'div'> & { modelSrc: string; screenSrc: string; coverSrc?: string; liveScreen?: LiveScreen; rotation?: number; exposure?: number; blur?: number; parallax?: number; screenOverlaySrc?: string; coverOverlaySrc?: string; revealSrc?: string; onReady?: () => void; onScreenIconTap?: (x: number, y: number, isCover: boolean) => boolean; isScreenIconAt?: (x: number, y: number, isCover: boolean) => boolean }

export function PhoneDevice(props: PhoneDeviceProps) {
  return <PhoneDeviceSurface key={props.modelSrc} {...props} />
}

function PhoneDeviceSurface({ modelSrc, screenSrc, coverSrc = screenSrc, liveScreen, screenOverlaySrc, coverOverlaySrc, revealSrc, onReady, onScreenIconTap, isScreenIconAt, rotation = -6, exposure = 1.2, blur = 28, parallax = 1, className = '', ...props }: PhoneDeviceProps) {
  const { progress, orientation, setValue, toggle } = useFoldablePhone()
  // Portrait rotation paused for now
  // const { setOrientation, goOrientation } = useFoldablePhone()
  const reducedMotion = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const targetRef = useRef<HTMLButtonElement>(null)
  const surface = useRef<Surface & { camera: PerspectiveCamera; resize: () => void } | undefined>(undefined)
  const drag = useRef<{ x: number; y: number; value: number; orient: number; axis: 'x' | 'y' | null; moved: boolean; allowRotate: boolean; scrubbing?: boolean } | undefined>(undefined)
  const suppressClick = useRef(false)
  const [status, setStatus] = useState('Loading Apple model…')
  const [ready, setReady] = useState(false)
  const [amount, setAmount] = useState(progress.get())
  const syncTargetBounds = (model: PhoneModel, camera: PerspectiveCamera) => {
    const btn = targetRef.current
    if (!btn) return
    const box = new Box3().setFromObject(model.body)
    if (box.isEmpty()) return
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
    const corner = new Vector3()
    for (let ix = 0; ix < 2; ix++) {
      for (let iy = 0; iy < 2; iy++) {
        for (let iz = 0; iz < 2; iz++) {
          corner.set(
            ix ? box.max.x : box.min.x,
            iy ? box.max.y : box.min.y,
            iz ? box.max.z : box.min.z,
          ).project(camera)
          minX = Math.min(minX, corner.x)
          maxX = Math.max(maxX, corner.x)
          minY = Math.min(minY, corner.y)
          maxY = Math.max(maxY, corner.y)
        }
      }
    }
    const left = Math.max(0, (minX * 0.5 + 0.5) * 100)
    const right = Math.min(100, (maxX * 0.5 + 0.5) * 100)
    const top = Math.max(0, (-maxY * 0.5 + 0.5) * 100)
    const bottom = Math.min(100, (-minY * 0.5 + 0.5) * 100)
    btn.style.left = `${left.toFixed(2)}%`
    btn.style.top = `${top.toFixed(2)}%`
    btn.style.width = `${Math.max(1, right - left).toFixed(2)}%`
    btn.style.height = `${Math.max(1, bottom - top).toFixed(2)}%`
    btn.style.right = 'auto'
    btn.style.bottom = 'auto'
  }
  const update = useEffectEvent(() => {
    const current = surface.current
    if (!current) return
    const p = Math.max(0, Math.min(1, progress.get()))
    const o = Math.max(0, Math.min(1, orientation.get()))
    const turnRad = -o * Math.PI / 2
    const motion = foldChoreography(p)
    const { angle } = motion
    current.model.screen.uniforms.defocus.value = motion.innerDefocus
    current.model.cover.uniforms.focusEdge.value = motion.coverFocusEdge
    current.model.screen.uniforms.progress.value = p
    current.model.cover.uniforms.progress.value = p
    current.model.screen.uniforms.blur.value = blur
    current.model.cover.uniforms.blur.value = blur
    const shift = -4.12 * (1 - Math.max(0, Math.cos(angle)))
    current.model.left.rotation.y = angle
    current.model.body.position.x = shift * Math.cos(turnRad)
    current.model.body.position.y = shift * Math.sin(turnRad)
    current.model.body.rotation.y = rotation * Math.PI / 180
    current.model.body.rotation.z = turnRad
    const cosT = Math.abs(Math.cos(turnRad))
    const sinT = Math.abs(Math.sin(turnRad))
    const fitHeight = cosT * 11.8 + sinT * 16.2
    const fitWidth = cosT * 16.2 + sinT * 11.8
    const span = Math.max(fitHeight * 1.18, (fitWidth * 1.16) / Math.max(0.4, current.camera.aspect))
    current.camera.fov = 2 * Math.atan(span / 88) * 180 / Math.PI
    current.camera.updateProjectionMatrix()
    current.model.screen.uniforms.parallax.value = reducedMotion ? 0 : parallax
    current.model.cover.uniforms.parallax.value = reducedMotion ? 0 : parallax
    current.model.body.updateMatrixWorld(true)
    current.model.screen.uniforms.bodyInverse.value.copy(current.model.body.matrixWorld).invert()
    current.model.cover.uniforms.bodyInverse.value.copy(current.model.body.matrixWorld).invert()
    current.renderer.toneMappingExposure = exposure
    current.draw()
    syncTargetBounds(current.model, current.camera)
  })
  const notifyReady = useEffectEvent(() => onReady?.())
  useMotionValueEvent(progress, 'change', setAmount)
  useEffect(() => { update() }, [rotation, exposure, blur, parallax, reducedMotion])
  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const context = element.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })
    if (!context) { setStatus('WebGL 2 is unavailable. Enable hardware acceleration to view the phone.'); return }
    const renderer = new WebGLRenderer({ canvas: element, context, alpha: true, antialias: true, preserveDrawingBuffer: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = ACESFilmicToneMapping
    const scene = new Scene()
    const camera = new PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 44)
    const environment = new RoomEnvironment()
    const generator = new PMREMGenerator(renderer)
    const environmentMap = generator.fromScene(environment)
    scene.environment = environmentMap.texture
    environment.dispose()
    generator.dispose()
    scene.add(new AmbientLight(0xffffff, 1.5))
    const key = new DirectionalLight(0xffffff, 3)
    key.position.set(-8, 12, 20)
    scene.add(key)
    let disposed = false
    let model: PhoneModel | undefined
    const render = () => renderer.render(scene, camera)
    const resize = () => {
      const { width, height } = element.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      const turnRad = -orientation.get() * Math.PI / 2
      const cosT = Math.abs(Math.cos(turnRad))
      const sinT = Math.abs(Math.sin(turnRad))
      const fitHeight = cosT * 11.8 + sinT * 16.2
      const fitWidth = cosT * 16.2 + sinT * 11.8
      const span = Math.max(fitHeight * 1.18, (fitWidth * 1.16) / camera.aspect)
      camera.fov = 2 * Math.atan(span / 88) * 180 / Math.PI
      camera.updateProjectionMatrix()
      render()
      if (model) syncTargetBounds(model, camera)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    const unsubscribeProgress = progress.on('change', () => update())
    const unsubscribeOrientation = orientation.on('change', () => update())
    loadPhone(modelSrc).then(loaded => {
      if (disposed) { loaded.dispose(); return }
      model = loaded
      scene.add(model.body)
      surface.current = { model, renderer, draw: render, camera, resize }
      resize()
      update()
      setReady(true)
      setStatus('')
    }).catch(() => { if (!disposed) setStatus('The Apple model could not load. Reload to try again.') })
    return () => {
      disposed = true
      unsubscribeProgress()
      unsubscribeOrientation()
      observer.disconnect()
      surface.current = undefined
      model?.dispose()
      environmentMap.dispose()
      renderer.dispose()
    }
  }, [modelSrc, progress, orientation])
  useEffect(() => {
    if (!ready || !surface.current) return
    const current = surface.current
    let cancelled = false
    const textures: Texture[] = []
    const loader = new TextureLoader()
    const loadList = liveScreen ? [coverSrc] : [screenSrc, coverSrc]
    Promise.all(loadList.map(src => loader.loadAsync(src).then(texture => {
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = Math.min(8, current.renderer.capabilities.getMaxAnisotropy())
      if (cancelled) texture.dispose()
      else textures.push(texture)
      return texture
    }))).then(loaded => {
      if (cancelled) return
      const cover = liveScreen ? loaded[0] : loaded[1]
      if (!liveScreen) {
        const screen = loaded[0]
        current.model.screen.uniforms.screenMap.value = screen
        current.model.screen.uniforms.resolution.value.set(screen.image.width, screen.image.height)
      }
      current.model.cover.uniforms.screenMap.value = cover
      current.model.cover.uniforms.resolution.value.set(cover.image.width, cover.image.height)
      current.draw()
      setStatus('')
      notifyReady()
    }).catch(() => { if (!cancelled) setStatus('A screen image could not load. Choose another image.') })
    return () => { cancelled = true; for (const texture of textures) texture.dispose() }
  }, [screenSrc, coverSrc, ready, liveScreen])
  useEffect(() => {
    if (!ready || !surface.current || !liveScreen) return
    const current = surface.current
    const liveTex = new CanvasTexture(liveScreen.canvas)
    liveTex.colorSpace = SRGBColorSpace
    liveTex.anisotropy = Math.min(8, current.renderer.capabilities.getMaxAnisotropy())
    liveTex.needsUpdate = true
    current.model.screen.uniforms.screenMap.value = liveTex
    current.model.screen.uniforms.resolution.value.set(liveScreen.canvas.width, liveScreen.canvas.height)
    current.draw()
    let rafId = 0
    const loop = () => {
      if (liveScreen.tick()) {
        liveTex.needsUpdate = true
        current.draw()
      }
      rafId = window.requestAnimationFrame(loop)
    }
    rafId = window.requestAnimationFrame(loop)
    return () => {
      window.cancelAnimationFrame(rafId)
      liveTex.dispose()
    }
  }, [ready, liveScreen])
  useEffect(() => {
    const btn = targetRef.current
    if (!btn || !liveScreen) return
    const onWheel = (event: WheelEvent) => {
      const current = surface.current
      const target = canvas.current
      if (!current || !target || progress.get() < 0.5) return
      const rect = target.getBoundingClientRect()
      const pointer = new Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
      const raycaster = new Raycaster()
      raycaster.setFromCamera(pointer, current.camera)
      const hit = raycaster.intersectObject(current.model.body, true).find(item => {
        const materials = Array.isArray(item.object.material) ? item.object.material : [item.object.material]
        return materials.includes(current.model.screen)
      })
      if (hit?.uv && liveScreen.handleWheel(hit.uv.x * liveScreen.canvas.width, (1 - hit.uv.y) * liveScreen.canvas.height, event.deltaY)) {
        event.preventDefault()
      }
    }
    btn.addEventListener('wheel', onWheel, { passive: false })
    return () => btn.removeEventListener('wheel', onWheel)
  }, [liveScreen, progress])
  useEffect(() => {
    if (!ready || !surface.current) return
    const current = surface.current
    let cancelled = false
    const textures: Texture[] = []
    for (const [src, material, map, enabled] of [[screenOverlaySrc, current.model.screen, 'overlayMap', 'hasOverlay'], [coverOverlaySrc, current.model.cover, 'overlayMap', 'hasOverlay'], [revealSrc, current.model.screen, 'revealMap', 'hasReveal']] as const) {
      material.uniforms[enabled].value = 0
      if (!src) continue
      new TextureLoader().loadAsync(src).then(texture => {
        if (cancelled) { texture.dispose(); return }
        texture.colorSpace = SRGBColorSpace
        textures.push(texture)
        material.uniforms[map].value = texture
        material.uniforms[enabled].value = 1
        current.draw()
      }).catch(() => { if (!cancelled) setStatus('Screen content could not load. Choose another image.') })
    }
    current.draw()
    return () => { cancelled = true; textures.forEach(texture => texture.dispose()) }
  }, [screenOverlaySrc, coverOverlaySrc, revealSrc, ready])
  return <div {...props} className={`duo-device ${className}`} data-progress={amount.toFixed(3)} data-ready={ready}
  >
    <canvas ref={canvas} aria-hidden="true" />
    <button ref={targetRef} className="duo-device-target" type="button" aria-label="Fold or unfold phone" aria-pressed={amount >= 0.5} disabled={!ready}
      onPointerDown={event => {
        if (event.button !== 0) return
        const current = surface.current
        const target = canvas.current
        if (current && target) {
          const rect = target.getBoundingClientRect()
          const pointer = new Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
          const raycaster = new Raycaster()
          raycaster.setFromCamera(pointer, current.camera)
          const hits = raycaster.intersectObject(current.model.body, true)
          if (hits.length === 0) return
          if (liveScreen?.startScrub && progress.get() >= 0.5) {
            const screenHit = hits.find(item => {
              const materials = Array.isArray(item.object.material) ? item.object.material : [item.object.material]
              return materials.includes(current.model.screen)
            })
            if (screenHit?.uv && liveScreen.startScrub(screenHit.uv.x * liveScreen.canvas.width, (1 - screenHit.uv.y) * liveScreen.canvas.height)) {
              drag.current = {
                x: event.clientX,
                y: event.clientY,
                value: progress.get(),
                orient: orientation.get(),
                axis: null,
                moved: true,
                allowRotate: false,
                scrubbing: true,
              }
              event.currentTarget.setPointerCapture(event.pointerId)
              return
            }
          }
        }
        drag.current = {
          x: event.clientX,
          y: event.clientY,
          value: progress.get(),
          orient: orientation.get(),
          axis: null,
          moved: false,
          allowRotate: event.pointerType !== 'touch',
        }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={event => {
        const start = drag.current
        if (start?.scrubbing) {
          const current = surface.current
          const target = canvas.current
          if (current && target && liveScreen?.moveScrub) {
            const rect = target.getBoundingClientRect()
            const pointer = new Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
            const raycaster = new Raycaster()
            raycaster.setFromCamera(pointer, current.camera)
            const screenHit = raycaster.intersectObject(current.model.body, true).find(item => {
              const materials = Array.isArray(item.object.material) ? item.object.material : [item.object.material]
              return materials.includes(current.model.screen)
            })
            if (screenHit?.uv) {
              liveScreen.moveScrub(screenHit.uv.x * liveScreen.canvas.width)
            }
          }
          return
        }
        if (!start) {
          const current = surface.current
          const target = canvas.current
          let overBody = false
          let overIcon = false
          if (current && target) {
            const rect = target.getBoundingClientRect()
            const pointer = new Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
            const raycaster = new Raycaster()
            raycaster.setFromCamera(pointer, current.camera)
            const hits = raycaster.intersectObject(current.model.body, true)
            overBody = hits.length > 0
            if (overBody && isScreenIconAt) {
              const hit = hits.find(item => {
                const materials = Array.isArray(item.object.material) ? item.object.material : [item.object.material]
                return materials.includes(current.model.cover) || materials.includes(current.model.screen)
              })
              if (hit?.uv) {
                const materials = Array.isArray(hit.object.material) ? hit.object.material : [hit.object.material]
                overIcon = isScreenIconAt(hit.uv.x, 1 - hit.uv.y, materials.includes(current.model.cover))
              }
            }
          }
          event.currentTarget.style.cursor = overIcon ? 'pointer' : overBody ? 'grab' : 'default'
          return
        }
        const dx = start.x - event.clientX
        const dy = event.clientY - start.y
        if (!start.axis) {
          if (Math.hypot(dx, dy) < 6) return
          // Portrait rotation paused for now
          // start.axis = start.allowRotate && Math.abs(dy) > Math.abs(dx) ? 'y' : 'x'
          start.axis = 'x'
          start.moved = true
        }
        // Portrait rotation paused for now
        // if (start.axis === 'y') {
        //   setOrientation(start.orient + dy / Math.max(180, event.currentTarget.clientHeight * 0.48))
        // } else {
        const dragSpan = (canvas.current?.clientWidth || event.currentTarget.clientWidth) * 0.5
        setValue(start.value + dx / dragSpan)
        // }
      }}
      onPointerUp={() => {
        const finished = drag.current
        if (finished?.scrubbing) liveScreen?.endScrub?.()
        suppressClick.current = finished?.moved ?? false
        drag.current = undefined
      }}
      onPointerCancel={() => {
        const cancelled = drag.current
        if (cancelled?.scrubbing) liveScreen?.endScrub?.()
        else if (cancelled) setValue(cancelled.value)
        drag.current = undefined
        suppressClick.current = true
      }}
      onPointerLeave={event => { if (!drag.current) event.currentTarget.style.cursor = 'grab' }}
      onClick={event => {
        if (suppressClick.current) { suppressClick.current = false; return }
        const current = surface.current
        const target = canvas.current
        let iconHandled = false
        if (current && target && event.detail !== 0) {
          const rect = target.getBoundingClientRect()
          const pointer = new Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
          const raycaster = new Raycaster()
          raycaster.setFromCamera(pointer, current.camera)
          const hits = raycaster.intersectObject(current.model.body, true)
          if (hits.length === 0) return
          if (onScreenIconTap) {
            const hit = hits.find(item => {
              const materials = Array.isArray(item.object.material) ? item.object.material : [item.object.material]
              return materials.includes(current.model.cover) || materials.includes(current.model.screen)
            })
            if (hit?.uv) {
              const materials = Array.isArray(hit.object.material) ? hit.object.material : [hit.object.material]
              iconHandled = onScreenIconTap(hit.uv.x, 1 - hit.uv.y, materials.includes(current.model.cover))
            }
          }
        }
        if (!iconHandled) toggle(event.detail === 0)
      }}
    />
    {status && <p className="duo-status" role="status">{status}</p>}
  </div>
}
