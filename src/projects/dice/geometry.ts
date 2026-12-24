import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { DieSides, MaterialPreset } from './types'

export interface FaceMeta {
  normal: THREE.Vector3
  value: number
}

export interface BuiltDieMesh {
  mesh: THREE.Mesh
  faces: FaceMeta[]
  radius: number
  halfHeight: number
}

const DIE_SIZE = 1.26
const DIE_RADIUS = 0.22
const DIE_SEGMENTS = 6

/**
 * Inside RoundedBoxGeometry, the flat central region spans roughly [0.22 .. 0.78] in UV space.
 * Keeping pip centers within [0.33 .. 0.67] keeps every pip strictly on the flat face.
 */
const PIP_COORDS: Record<number, Array<[number, number]>> = {
  1: [[0.5, 0.5]],
  2: [[0.34, 0.34], [0.66, 0.66]],
  3: [[0.33, 0.33], [0.5, 0.5], [0.67, 0.67]],
  4: [[0.34, 0.34], [0.66, 0.34], [0.34, 0.66], [0.66, 0.66]],
  5: [[0.33, 0.33], [0.67, 0.33], [0.5, 0.5], [0.33, 0.67], [0.67, 0.67]],
  6: [[0.35, 0.31], [0.65, 0.31], [0.35, 0.5], [0.65, 0.5], [0.35, 0.69], [0.65, 0.69]],
}

function createPipTextures(
  value: number,
  preset: MaterialPreset,
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512

  // Color map
  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = size
  colorCanvas.height = size
  const cCtx = colorCanvas.getContext('2d')!

  cCtx.fillStyle = preset.dieColor
  cCtx.fillRect(0, 0, size, size)

  // Bump map (white = raised flat surface, black = concave recessed pip dimple)
  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = size
  bumpCanvas.height = size
  const bCtx = bumpCanvas.getContext('2d')!

  bCtx.fillStyle = '#ffffff'
  bCtx.fillRect(0, 0, size, size)

  const pipRadius = value === 1 ? 36 : 29
  const color = value === 1 ? preset.accentColor : preset.inkColor

  for (const [px, py] of PIP_COORDS[value]) {
    const cx = px * size
    const cy = py * size

    // Soft bevel ring + solid pip core on color map
    const rimGrad = cCtx.createRadialGradient(
      cx - pipRadius * 0.12,
      cy - pipRadius * 0.12,
      pipRadius * 0.2,
      cx,
      cy,
      pipRadius * 1.15,
    )
    rimGrad.addColorStop(0, color)
    rimGrad.addColorStop(0.84, color)
    rimGrad.addColorStop(0.95, 'rgba(0,0,0,0.22)')
    rimGrad.addColorStop(1, 'rgba(0,0,0,0)')

    cCtx.beginPath()
    cCtx.arc(cx, cy, pipRadius * 1.15, 0, Math.PI * 2)
    cCtx.fillStyle = rimGrad
    cCtx.fill()

    // Smooth hemispherical depression in bump map for realistic inner pip shading
    const bGrad = bCtx.createRadialGradient(cx, cy, 0, cx, cy, pipRadius * 1.12)
    bGrad.addColorStop(0, '#101010')
    bGrad.addColorStop(0.7, '#383838')
    bGrad.addColorStop(0.94, '#d8d8d8')
    bGrad.addColorStop(1, '#ffffff')

    bCtx.beginPath()
    bCtx.arc(cx, cy, pipRadius * 1.12, 0, Math.PI * 2)
    bCtx.fillStyle = bGrad
    bCtx.fill()
  }

  const map = new THREE.CanvasTexture(colorCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 8

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.anisotropy = 8

  return { map, bumpMap }
}

export function createDieMesh(_sides: DieSides, preset: MaterialPreset): BuiltDieMesh {
  // RoundedBoxGeometry preserves BoxGeometry's 6 material groups: +X, -X, +Y, -Y, +Z, -Z
  // Standard opposite faces sum to 7: 3(+X), 4(-X), 6(+Y), 1(-Y), 2(+Z), 5(-Z)
  const faceMap: Array<{ normal: THREE.Vector3; value: number }> = [
    { normal: new THREE.Vector3(1, 0, 0), value: 3 },
    { normal: new THREE.Vector3(-1, 0, 0), value: 4 },
    { normal: new THREE.Vector3(0, 1, 0), value: 6 },
    { normal: new THREE.Vector3(0, -1, 0), value: 1 },
    { normal: new THREE.Vector3(0, 0, 1), value: 2 },
    { normal: new THREE.Vector3(0, 0, -1), value: 5 },
  ]

  const geom = new RoundedBoxGeometry(DIE_SIZE, DIE_SIZE, DIE_SIZE, DIE_SEGMENTS, DIE_RADIUS)
  const mats = faceMap.map((f) => {
    const { map, bumpMap } = createPipTextures(f.value, preset)
    return new THREE.MeshPhysicalMaterial({
      map,
      bumpMap,
      bumpScale: 0.045,
      roughness: preset.roughness,
      metalness: preset.metalness,
      clearcoat: preset.clearcoat,
      clearcoatRoughness: 0.14,
      reflectivity: 0.8,
    })
  })

  const mesh = new THREE.Mesh(geom, mats)
  mesh.castShadow = true
  mesh.receiveShadow = true

  return {
    mesh,
    faces: faceMap,
    radius: 0.78,
    halfHeight: DIE_SIZE / 2,
  }
}

export function disposeDieMesh(mesh: THREE.Mesh) {
  mesh.geometry.dispose()
  const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
  for (const m of mats) {
    if (m instanceof THREE.MeshStandardMaterial) {
      m.map?.dispose()
      m.bumpMap?.dispose()
    }
    m.dispose()
  }
}
