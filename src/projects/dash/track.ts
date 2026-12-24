import * as THREE from 'three'

export interface AtmosphereTheme {
  id: string
  name: string
  skyTop: string
  skyBottom: string
  fogColor: string
  sunColor: string
  tarA: string
  tarB: string
  kerbA: string
  kerbB: string
  groundA: string
  groundB: string
  treeLeaf: string
}

export const ATMOSPHERES: AtmosphereTheme[] = [
  {
    id: 'sunset',
    name: 'OutRun Sunset',
    skyTop: '#1f1538',
    skyBottom: '#f27d52',
    fogColor: '#d97a63',
    sunColor: '#ffd699',
    tarA: '#32333d',
    tarB: '#383944',
    kerbA: '#e63946',
    kerbB: '#f4f1ea',
    groundA: '#d9b99b',
    groundB: '#cfa987',
    treeLeaf: '#2d6a4f',
  },
  {
    id: 'midnight',
    name: 'Midnight Neon',
    skyTop: '#060812',
    skyBottom: '#1c254a',
    fogColor: '#121833',
    sunColor: '#93c5fd',
    tarA: '#1d202b',
    tarB: '#232734',
    kerbA: '#3b82f6',
    kerbB: '#e2e8f0',
    groundA: '#121520',
    groundB: '#161a28',
    treeLeaf: '#1e3a5f',
  },
  {
    id: 'daylight',
    name: 'Alpine Day',
    skyTop: '#3b82f6',
    skyBottom: '#bae6fd',
    fogColor: '#a7d7f9',
    sunColor: '#fffbeb',
    tarA: '#43464f',
    tarB: '#4b4f59',
    kerbA: '#dc2626',
    kerbB: '#ffffff',
    groundA: '#84b876',
    groundB: '#77ab69',
    treeLeaf: '#2b6e3f',
  },
]

export const TRACK_LENGTH = 2600 // meters to finish banner
export const ROAD_HALF_W = 4.8
export const KERB_W = 0.52
export const LANES = [-3.1, 0, 3.1] as const

const MIN_S = -45
const MAX_S = TRACK_LENGTH + 220
const STEP_S = 2.5
const NUM_SAMPLES = Math.floor((MAX_S - MIN_S) / STEP_S) + 1

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function trackEnvelope(s: number): number {
  return smoothstep(45, 190, s) * (1 - smoothstep(TRACK_LENGTH - 190, TRACK_LENGTH - 45, s))
}

function analyticYaw(s: number): number {
  return (
    trackEnvelope(s) *
    (0.36 * Math.sin(s * 0.0052) + 0.18 * Math.sin(s * 0.0112 + 0.95))
  )
}

function analyticElev(s: number): number {
  // Subtle, natural highway undulations (max ±1.6m) so the road never walls off the camera
  return (
    trackEnvelope(s) *
    (1.15 * Math.sin(s * 0.0068) + 0.42 * Math.sin(s * 0.0155 + 0.55))
  )
}

// Precomputed continuous track centerline table (zero allocations during racing)
const tblS = new Float32Array(NUM_SAMPLES)
const tblX = new Float32Array(NUM_SAMPLES)
const tblY = new Float32Array(NUM_SAMPLES)
const tblZ = new Float32Array(NUM_SAMPLES)
const tblYaw = new Float32Array(NUM_SAMPLES)
const tblPitch = new Float32Array(NUM_SAMPLES)

;(() => {
  const zeroIdx = Math.round((0 - MIN_S) / STEP_S)

  for (let i = 0; i < NUM_SAMPLES; i++) {
    const s = MIN_S + i * STEP_S
    tblS[i] = s
    tblYaw[i] = analyticYaw(s)
    tblY[i] = analyticElev(s)
  }

  // Integrate XZ cleanly forward and backward from s = 0
  tblX[zeroIdx] = 0
  tblZ[zeroIdx] = 0

  for (let i = zeroIdx + 1; i < NUM_SAMPLES; i++) {
    const midYaw = 0.5 * (tblYaw[i - 1] + tblYaw[i])
    tblX[i] = tblX[i - 1] - Math.sin(midYaw) * STEP_S
    tblZ[i] = tblZ[i - 1] - Math.cos(midYaw) * STEP_S
  }
  for (let i = zeroIdx - 1; i >= 0; i--) {
    const midYaw = 0.5 * (tblYaw[i] + tblYaw[i + 1])
    tblX[i] = tblX[i + 1] + Math.sin(midYaw) * STEP_S
    tblZ[i] = tblZ[i + 1] + Math.cos(midYaw) * STEP_S
  }

  for (let i = 0; i < NUM_SAMPLES; i++) {
    const prev = Math.max(0, i - 1)
    const next = Math.min(NUM_SAMPLES - 1, i + 1)
    const ds = (next - prev) * STEP_S || STEP_S
    tblPitch[i] = Math.atan2(tblY[next] - tblY[prev], ds)
  }
})()

export interface TrackFrame {
  x: number
  y: number
  z: number
  yaw: number
  pitch: number
  curvature: number
}

export function sampleTrackFrame(s: number, out: TrackFrame): TrackFrame {
  const fIdx = Math.max(0, Math.min(NUM_SAMPLES - 1.0001, (s - MIN_S) / STEP_S))
  const i0 = Math.floor(fIdx)
  const i1 = i0 + 1
  const t = fIdx - i0

  out.x = tblX[i0] + (tblX[i1] - tblX[i0]) * t
  out.y = tblY[i0] + (tblY[i1] - tblY[i0]) * t
  out.z = tblZ[i0] + (tblZ[i1] - tblZ[i0]) * t
  out.yaw = tblYaw[i0] + (tblYaw[i1] - tblYaw[i0]) * t
  out.pitch = tblPitch[i0] + (tblPitch[i1] - tblPitch[i0]) * t
  out.curvature = (tblYaw[i1] - tblYaw[i0]) / STEP_S
  return out
}

function makeCheckeredTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 128
  const ctx = c.getContext('2d')!
  const cols = 16
  const rows = 4
  const cw = c.width / cols
  const ch = c.height / rows
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      ctx.fillStyle = (r + k) % 2 === 0 ? '#111318' : '#ffffff'
      ctx.fillRect(k * cw, r * ch, cw, ch)
    }
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export interface StaticTrackWorld {
  group: THREE.Group
  horizonPlane: THREE.Mesh
  setTheme: (theme: AtmosphereTheme) => void
  dispose: () => void
}

// Non-overlapping cross-section strip definitions (eliminates 100% of z-fighting)
const STRIPE_W = 0.085
const OUTER_W = 95
const SHOULDER_INNER_W = 11
const LANE_BOUNDARY = 1.6

const STRIP_BOUNDS = [
  [-OUTER_W, -SHOULDER_INNER_W, -3.2, -0.05], // 0: far left skirt
  [-SHOULDER_INNER_W, -(ROAD_HALF_W + KERB_W), -0.04, -0.015], // 1: near left verge
  [-(ROAD_HALF_W + KERB_W), -ROAD_HALF_W, -0.015, 0], // 2: left kerb
  [-ROAD_HALF_W, -LANE_BOUNDARY - STRIPE_W, 0, 0], // 3: left lane tar
  [-LANE_BOUNDARY - STRIPE_W, -LANE_BOUNDARY + STRIPE_W, 0, 0], // 4: left dashed stripe
  [-LANE_BOUNDARY + STRIPE_W, LANE_BOUNDARY - STRIPE_W, 0, 0], // 5: center lane tar
  [LANE_BOUNDARY - STRIPE_W, LANE_BOUNDARY + STRIPE_W, 0, 0], // 6: right dashed stripe
  [LANE_BOUNDARY + STRIPE_W, ROAD_HALF_W, 0, 0], // 7: right lane tar
  [ROAD_HALF_W, ROAD_HALF_W + KERB_W, 0, -0.015], // 8: right kerb
  [ROAD_HALF_W + KERB_W, SHOULDER_INNER_W, -0.015, -0.04], // 9: near right verge
  [SHOULDER_INNER_W, OUTER_W, -0.05, -3.2], // 10: far right skirt
] as const

export function createStaticTrackWorld(initialTheme: AtmosphereTheme): StaticTrackWorld {
  const group = new THREE.Group()

  const segCount = NUM_SAMPLES - 1
  const stripCount = STRIP_BOUNDS.length
  const totalVerts = segCount * stripCount * 6

  const positions = new Float32Array(totalVerts * 3)
  const colors = new Float32Array(totalVerts * 3)
  const normals = new Float32Array(totalVerts * 3)

  // Track which segment + strip owns each quad so theme switches are instantaneous
  let vCursor = 0

  for (let i = 0; i < segCount; i++) {
    const x0 = tblX[i]
    const y0 = tblY[i]
    const z0 = tblZ[i]
    const yaw0 = tblYaw[i]
    const rx0 = Math.cos(yaw0)
    const rz0 = -Math.sin(yaw0)

    const x1 = tblX[i + 1]
    const y1 = tblY[i + 1]
    const z1 = tblZ[i + 1]
    const yaw1 = tblYaw[i + 1]
    const rx1 = Math.cos(yaw1)
    const rz1 = -Math.sin(yaw1)

    // Smooth surface normal oriented perpendicular to track forward & right
    const dy = y1 - y0
    const pitchLen = Math.hypot(STEP_S, dy) || 1
    const nx = Math.sin(yaw0) * (dy / pitchLen)
    const ny = STEP_S / pitchLen
    const nz = Math.cos(yaw0) * (dy / pitchLen)

    for (let st = 0; st < stripCount; st++) {
      const [uL, uR, yOffL, yOffR] = STRIP_BOUNDS[st]

      const axL = x0 + rx0 * uL
      const azL = z0 + rz0 * uL
      const ayL = y0 + yOffL

      const axR = x0 + rx0 * uR
      const azR = z0 + rz0 * uR
      const ayR = y0 + yOffR

      const bxL = x1 + rx1 * uL
      const bzL = z1 + rz1 * uL
      const byL = y1 + yOffL

      const bxR = x1 + rx1 * uR
      const bzR = z1 + rz1 * uR
      const byR = y1 + yOffR

      const base = vCursor * 3
      // Tri 1: aL, aR, bR
      positions[base] = axL
      positions[base + 1] = ayL
      positions[base + 2] = azL
      positions[base + 3] = axR
      positions[base + 4] = ayR
      positions[base + 5] = azR
      positions[base + 6] = bxR
      positions[base + 7] = byR
      positions[base + 8] = bzR
      // Tri 2: aL, bR, bL
      positions[base + 9] = axL
      positions[base + 10] = ayL
      positions[base + 11] = azL
      positions[base + 12] = bxR
      positions[base + 13] = byR
      positions[base + 14] = bzR
      positions[base + 15] = bxL
      positions[base + 16] = byL
      positions[base + 17] = bzL

      for (let v = 0; v < 6; v++) {
        const nb = base + v * 3
        normals[nb] = nx
        normals[nb + 1] = ny
        normals[nb + 2] = nz
      }

      vCursor += 6
    }
  }

  const roadGeo = new THREE.BufferGeometry()
  roadGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const colAttr = new THREE.BufferAttribute(colors, 3)
  roadGeo.setAttribute('color', colAttr)
  roadGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3))

  const roadMat = new THREE.MeshLambertMaterial({ vertexColors: true })
  const roadMesh = new THREE.Mesh(roadGeo, roadMat)
  roadMesh.receiveShadow = true
  roadMesh.frustumCulled = false
  group.add(roadMesh)

  // Far horizon catch-all ground disk well below lowest valley (-5.5m)
  const horizonGeo = new THREE.PlaneGeometry(900, 900)
  horizonGeo.rotateX(-Math.PI / 2)
  const horizonMat = new THREE.MeshLambertMaterial({ color: initialTheme.groundB })
  const horizonPlane = new THREE.Mesh(horizonGeo, horizonMat)
  horizonPlane.position.y = -5.5
  horizonPlane.frustumCulled = false
  group.add(horizonPlane)

  // Static instanced pine trees along the entire 2600m route (zero per-frame matrix updates)
  const treeCoords: Array<{ x: number; y: number; z: number; scale: number; rot: number }> = []
  for (let i = 10; i < segCount - 10; i += 4) {
    const side = i % 8 === 2 ? -1 : 1
    const jitter = ((i * 19) % 7) * 0.85
    const offset = side * (ROAD_HALF_W + 4.2 + jitter)
    const yaw = tblYaw[i]
    const rx = Math.cos(yaw)
    const rz = -Math.sin(yaw)
    const s = tblS[i]
    // Keep clear of the immediate finish arch
    if (Math.abs(s - TRACK_LENGTH) < 10) continue

    treeCoords.push({
      x: tblX[i] + rx * offset,
      y: tblY[i] - 0.12,
      z: tblZ[i] + rz * offset,
      scale: 0.88 + ((i * 13) % 4) * 0.14,
      rot: (i * 0.71) % Math.PI,
    })
  }

  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.24, 1.5, 7)
  trunkGeo.translate(0, 0.75, 0)
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.9 })
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length)
  trunks.castShadow = true
  trunks.frustumCulled = false

  const leafGeo = new THREE.ConeGeometry(1.15, 3.1, 8)
  leafGeo.translate(0, 2.7, 0)
  const leafMat = new THREE.MeshStandardMaterial({ color: initialTheme.treeLeaf, roughness: 0.85 })
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, treeCoords.length)
  leaves.castShadow = true
  leaves.frustumCulled = false

  const dummy = new THREE.Object3D()
  treeCoords.forEach((tc, idx) => {
    dummy.position.set(tc.x, tc.y, tc.z)
    dummy.scale.set(tc.scale, tc.scale, tc.scale)
    dummy.rotation.set(0, tc.rot, 0)
    dummy.updateMatrix()
    trunks.setMatrixAt(idx, dummy.matrix)
    leaves.setMatrixAt(idx, dummy.matrix)
  })
  trunks.instanceMatrix.needsUpdate = true
  leaves.instanceMatrix.needsUpdate = true
  group.add(trunks, leaves)

  // Checkered Finish Arch at TRACK_LENGTH
  const finishFrame: TrackFrame = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, curvature: 0 }
  sampleTrackFrame(TRACK_LENGTH, finishFrame)

  const finishArch = new THREE.Group()
  const pillarGeo = new THREE.BoxGeometry(0.45, 5.4, 0.45)
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 })
  const leftP = new THREE.Mesh(pillarGeo, pillarMat)
  leftP.position.set(-ROAD_HALF_W - 0.55, 2.7, 0)
  leftP.castShadow = true
  const rightP = leftP.clone()
  rightP.position.x = ROAD_HALF_W + 0.55

  const checkTex = makeCheckeredTexture()
  const bannerGeo = new THREE.BoxGeometry(ROAD_HALF_W * 2 + 1.6, 1.4, 0.36)
  const bannerMat = new THREE.MeshStandardMaterial({ map: checkTex, roughness: 0.4 })
  const banner = new THREE.Mesh(bannerGeo, bannerMat)
  banner.position.set(0, 4.8, 0)
  banner.castShadow = true
  finishArch.add(leftP, rightP, banner)
  finishArch.position.set(finishFrame.x, finishFrame.y, finishFrame.z)
  finishArch.rotation.set(finishFrame.pitch, finishFrame.yaw, 0, 'YXZ')
  group.add(finishArch)

  // Theme painter — only invoked on mount & explicit theme switch
  const cTarA = new THREE.Color()
  const cTarB = new THREE.Color()
  const cKerbA = new THREE.Color()
  const cKerbB = new THREE.Color()
  const cGroundA = new THREE.Color()
  const cGroundB = new THREE.Color()
  const cStripe = new THREE.Color('#f8fafc')

  const setTheme = (theme: AtmosphereTheme) => {
    cTarA.set(theme.tarA)
    cTarB.set(theme.tarB)
    cKerbA.set(theme.kerbA)
    cKerbB.set(theme.kerbB)
    cGroundA.set(theme.groundA)
    cGroundB.set(theme.groundB)
    leafMat.color.set(theme.treeLeaf)
    horizonMat.color.set(theme.groundB)

    let cursor = 0
    for (let i = 0; i < segCount; i++) {
      const band = Math.floor(i / 2) % 2 === 0
      const dashed = i % 5 < 2
      const cTar = band ? cTarA : cTarB
      const cKerb = band ? cKerbA : cKerbB
      const cGround = band ? cGroundA : cGroundB
      const cLine = dashed ? cStripe : cTar

      for (let st = 0; st < stripCount; st++) {
        let col = cTar
        if (st === 0 || st === 1 || st === 9 || st === 10) col = cGround
        else if (st === 2 || st === 8) col = cKerb
        else if (st === 4 || st === 6) col = cLine

        const cr = col.r
        const cg = col.g
        const cb = col.b
        const base = cursor * 3
        for (let v = 0; v < 6; v++) {
          const idx = base + v * 3
          colors[idx] = cr
          colors[idx + 1] = cg
          colors[idx + 2] = cb
        }
        cursor += 6
      }
    }
    colAttr.needsUpdate = true
  }

  setTheme(initialTheme)

  return {
    group,
    horizonPlane,
    setTheme,
    dispose: () => {
      roadGeo.dispose()
      roadMat.dispose()
      horizonGeo.dispose()
      horizonMat.dispose()
      trunkGeo.dispose()
      trunkMat.dispose()
      leafGeo.dispose()
      leafMat.dispose()
      pillarGeo.dispose()
      pillarMat.dispose()
      bannerGeo.dispose()
      bannerMat.dispose()
      checkTex.dispose()
    },
  }
}
