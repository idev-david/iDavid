import * as THREE from 'three'
import type { FaceMeta } from './geometry'
import type { DieSides } from './types'
import { diceAudio } from './sound'

export interface DieBody {
  id: string
  sides: DieSides
  mesh: THREE.Mesh
  faces: FaceMeta[]
  radius: number
  halfHeight: number
  isTetra?: boolean
  pos: THREE.Vector3
  vel: THREE.Vector3
  quat: THREE.Quaternion
  angVel: THREE.Vector3
  settled: boolean
  settleTime: number
  targetQuat: THREE.Quaternion | null
  value: number
}

export interface TrayBounds {
  halfX: number
  halfZ: number
  floorY: number
}

const WORLD_UP = new THREE.Vector3(0, 1, 0)
const WORLD_DOWN = new THREE.Vector3(0, -1, 0)
const GRAVITY = -25.5
const WALL_RESTITUTION = 0.58

// RoundedBox dimensions match geometry.ts: DIE_SIZE = 1.26 (half = 0.63), DIE_RADIUS = 0.22
const CORNER_R = 0.22
const CORE_HALF = 0.63 - CORNER_R // 0.41
const INV_INERTIA = 1 / ((2 / 3) * 0.63 * 0.63) // ~3.779

const LOCAL_CORNERS: THREE.Vector3[] = [
  new THREE.Vector3(-CORE_HALF, -CORE_HALF, -CORE_HALF),
  new THREE.Vector3(CORE_HALF, -CORE_HALF, -CORE_HALF),
  new THREE.Vector3(-CORE_HALF, CORE_HALF, -CORE_HALF),
  new THREE.Vector3(CORE_HALF, CORE_HALF, -CORE_HALF),
  new THREE.Vector3(-CORE_HALF, -CORE_HALF, CORE_HALF),
  new THREE.Vector3(CORE_HALF, -CORE_HALF, CORE_HALF),
  new THREE.Vector3(-CORE_HALF, CORE_HALF, CORE_HALF),
  new THREE.Vector3(CORE_HALF, CORE_HALF, CORE_HALF),
]

export function readTopFace(body: DieBody): {
  value: number
  alignQuat: THREE.Quaternion
  alignmentDot: number
  bestNormalWorld: THREE.Vector3
} {
  const refDir = body.isTetra ? WORLD_DOWN : WORLD_UP
  let bestDot = -Infinity
  let bestFace = body.faces[0]

  const worldNormal = new THREE.Vector3()
  for (const face of body.faces) {
    worldNormal.copy(face.normal).applyQuaternion(body.quat)
    const d = worldNormal.dot(refDir)
    if (d > bestDot) {
      bestDot = d
      bestFace = face
    }
  }

  worldNormal.copy(bestFace.normal).applyQuaternion(body.quat).normalize()
  const delta = new THREE.Quaternion().setFromUnitVectors(worldNormal, refDir)
  const alignQuat = delta.multiply(body.quat).normalize()

  return { value: bestFace.value, alignQuat, alignmentDot: bestDot, bestNormalWorld: worldNormal }
}

export function launchDie(
  body: DieBody,
  index: number,
  totalCount: number,
  bounds: TrayBounds,
  impulseDir?: THREE.Vector2,
) {
  const spreadAngle =
    totalCount > 1 ? (index / totalCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.45 : 0
  const scale = totalCount > 1 ? Math.min(1, 0.45 + totalCount * 0.12) : 0
  const ringX = Math.max(0.4, (bounds.halfX - 1.1) * 0.55) * scale
  const ringZ = Math.max(0.4, (bounds.halfZ - 1.1) * 0.55) * scale

  body.pos.set(
    Math.cos(spreadAngle) * ringX + (Math.random() - 0.5) * 0.35,
    2.15 + index * 0.36 + Math.random() * 0.45,
    Math.sin(spreadAngle) * ringZ + (Math.random() - 0.5) * 0.35,
  )

  const dirX = impulseDir ? impulseDir.x : (Math.random() - 0.5) * 1.45
  const dirZ = impulseDir ? impulseDir.y : (Math.random() - 0.5) * 1.45

  body.vel.set(
    dirX * 6.4 + (Math.random() - 0.5) * 4.8,
    1.6 + Math.random() * 1.9,
    dirZ * 6.4 + (Math.random() - 0.5) * 4.8,
  )

  body.quat.setFromEuler(
    new THREE.Euler(
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
    ),
  )

  body.angVel.set(
    (Math.random() - 0.5) * 27,
    (Math.random() - 0.5) * 24,
    (Math.random() - 0.5) * 27,
  )

  body.settled = false
  body.settleTime = 0
  body.targetQuat = null
}

// Reusable scratch vectors to keep 60fps loop zero-allocation
const _angDelta = new THREE.Quaternion()
const _axis = new THREE.Vector3()
const _diff = new THREE.Vector3()
const _cornerWorld = new THREE.Vector3()
const _contactRel = new THREE.Vector3()
const _vContact = new THREE.Vector3()
const _cross = new THREE.Vector3()
const _rCrossN = new THREE.Vector3()
const _vTang = new THREE.Vector3()
const _tDir = new THREE.Vector3()
const _rCrossT = new THREE.Vector3()
const _tipAxis = new THREE.Vector3()
const _worldCorners: THREE.Vector3[] = Array.from({ length: 8 }, () => new THREE.Vector3())

export function stepPhysics(
  bodies: DieBody[],
  bounds: TrayBounds,
  dt: number,
  muted: boolean,
): boolean {
  const clampedDt = Math.min(dt, 0.032)
  const substeps = 6
  const h = clampedDt / substeps

  for (let step = 0; step < substeps; step++) {
    for (const b of bodies) {
      if (b.settled) {
        if (b.targetQuat) {
          b.quat.slerp(b.targetQuat, Math.min(1, h * 20))
        }
        continue
      }

      // Gravity & linear integration
      b.vel.y += GRAVITY * h
      b.pos.addScaledVector(b.vel, h)

      // Angular integration
      const angSpeed = b.angVel.length()
      if (angSpeed > 0.0001) {
        _axis.copy(b.angVel).divideScalar(angSpeed)
        _angDelta.setFromAxisAngle(_axis, angSpeed * h)
        b.quat.premultiply(_angDelta).normalize()
      }

      // Air drag
      b.vel.multiplyScalar(1 - 0.08 * h)
      b.angVel.multiplyScalar(1 - 0.12 * h)

      // Exact 8-corner rounded-box floor collision + tipping torque
      let minCornerY = Infinity
      let minRelY = Infinity
      let maxAbsX = 0
      let maxAbsZ = 0

      for (let k = 0; k < 8; k++) {
        _cornerWorld.copy(LOCAL_CORNERS[k]).applyQuaternion(b.quat)
        _worldCorners[k].copy(_cornerWorld)
        if (_cornerWorld.y < minRelY) minRelY = _cornerWorld.y
        const worldY = b.pos.y + _cornerWorld.y - CORNER_R
        if (worldY < minCornerY) minCornerY = worldY
        if (Math.abs(_cornerWorld.x) > maxAbsX) maxAbsX = Math.abs(_cornerWorld.x)
        if (Math.abs(_cornerWorld.z) > maxAbsZ) maxAbsZ = Math.abs(_cornerWorld.z)
      }

      if (minCornerY <= bounds.floorY) {
        // Lift die out of any floor penetration so edges/corners never clip into the platform
        const penetration = bounds.floorY - minCornerY
        b.pos.y += penetration

        // Average all corners near the lowest contact plane to get the true support point / patch
        _contactRel.set(0, 0, 0)
        let contactCount = 0
        for (let k = 0; k < 8; k++) {
          if (_worldCorners[k].y <= minRelY + 0.025) {
            _contactRel.add(_worldCorners[k])
            contactCount++
          }
        }
        if (contactCount > 0) {
          _contactRel.divideScalar(contactCount)
        }
        _contactRel.y -= CORNER_R

        // Contact point velocity: v_c = v + w × r
        _cross.crossVectors(b.angVel, _contactRel)
        _vContact.copy(b.vel).add(_cross)
        const vn = _vContact.y

        _rCrossN.crossVectors(_contactRel, WORLD_UP)
        const kn = 1 + INV_INERTIA * _rCrossN.lengthSq()

        let jnApplied = Math.abs(GRAVITY) * h
        if (vn < 0) {
          const restitution = vn < -1.3 ? 0.42 : vn < -0.7 ? 0.18 : 0
          const jn = (-(1 + restitution) * vn) / kn
          if (vn < -1.05) {
            diceAudio.playImpact(Math.abs(vn), 'felt', muted)
          }
          b.vel.y += jn
          b.angVel.addScaledVector(_rCrossN, jn * INV_INERTIA)
          jnApplied = Math.max(jnApplied, jn)
        }

        // Recompute contact velocity for tangential friction
        _cross.crossVectors(b.angVel, _contactRel)
        _vContact.copy(b.vel).add(_cross)
        _vTang.set(_vContact.x, 0, _vContact.z)
        const tangSpeed = _vTang.length()

        if (tangSpeed > 0.0005) {
          _tDir.copy(_vTang).divideScalar(tangSpeed)
          _rCrossT.crossVectors(_contactRel, _tDir)
          const kt = 1 + INV_INERTIA * _rCrossT.lengthSq()
          const maxFriction = 0.46 * jnApplied
          const jt = Math.min(tangSpeed / kt, maxFriction)

          b.vel.addScaledVector(_tDir, -jt)
          b.angVel.addScaledVector(_rCrossT, -jt * INV_INERTIA)
        }

        // Balanced surface damping for solid acrylic/resin dice feel
        b.vel.x *= Math.pow(0.4, h)
        b.vel.z *= Math.pow(0.4, h)
        b.angVel.multiplyScalar(Math.pow(0.35, h))

        // If resting slowly while still tilted on an edge/corner, let gravity torque tip it smoothly onto a face
        if (b.vel.lengthSq() < 0.12 && b.angVel.lengthSq() < 0.85) {
          const { alignmentDot, bestNormalWorld } = readTopFace(b)
          if (alignmentDot < 0.996) {
            _tipAxis.crossVectors(bestNormalWorld, WORLD_UP)
            if (_tipAxis.lengthSq() > 0.0001) {
              _tipAxis.normalize()
              b.angVel.addScaledVector(_tipAxis, 15 * h)
            }
          }
        }
      }

      // Exact rounded-box wall collisions
      const extentX = maxAbsX + CORNER_R
      const extentZ = maxAbsZ + CORNER_R
      const limitX = bounds.halfX - extentX
      const limitZ = bounds.halfZ - extentZ

      if (b.pos.x > limitX) {
        b.pos.x = limitX
        if (Math.abs(b.vel.x) > 0.7) diceAudio.playImpact(Math.abs(b.vel.x), 'wall', muted)
        b.vel.x = -Math.abs(b.vel.x) * WALL_RESTITUTION
        b.angVel.z += b.vel.y * 0.45
      } else if (b.pos.x < -limitX) {
        b.pos.x = -limitX
        if (Math.abs(b.vel.x) > 0.7) diceAudio.playImpact(Math.abs(b.vel.x), 'wall', muted)
        b.vel.x = Math.abs(b.vel.x) * WALL_RESTITUTION
        b.angVel.z -= b.vel.y * 0.45
      }

      if (b.pos.z > limitZ) {
        b.pos.z = limitZ
        if (Math.abs(b.vel.z) > 0.7) diceAudio.playImpact(Math.abs(b.vel.z), 'wall', muted)
        b.vel.z = -Math.abs(b.vel.z) * WALL_RESTITUTION
        b.angVel.x -= b.vel.y * 0.45
      } else if (b.pos.z < -limitZ) {
        b.pos.z = -limitZ
        if (Math.abs(b.vel.z) > 0.7) diceAudio.playImpact(Math.abs(b.vel.z), 'wall', muted)
        b.vel.z = Math.abs(b.vel.z) * WALL_RESTITUTION
        b.angVel.x += b.vel.y * 0.45
      }
    }

    // Die-to-die elastic collisions
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i]
        const b = bodies[j]
        _diff.subVectors(b.pos, a.pos)
        const dist = _diff.length()
        const minDist = a.radius + b.radius
        if (dist > 0.0001 && dist < minDist) {
          const normal = _diff.divideScalar(dist)
          const overlap = minDist - dist
          a.pos.addScaledVector(normal, -overlap * 0.5)
          b.pos.addScaledVector(normal, overlap * 0.5)

          const relVel = new THREE.Vector3().subVectors(b.vel, a.vel)
          const velAlongNormal = relVel.dot(normal)
          if (velAlongNormal < 0) {
            const impulse = -(1 + 0.52) * velAlongNormal * 0.5
            if (impulse > 0.75) {
              diceAudio.playImpact(impulse, 'die', muted)
            }
            a.vel.addScaledVector(normal, -impulse)
            b.vel.addScaledVector(normal, impulse)
            a.angVel.addScaledVector(normal, -impulse * 1.4)
            b.angVel.addScaledVector(normal, impulse * 1.4)
            a.settled = false
            b.settled = false
          }
        }
      }
    }
  }

  // Check settle state — only settle once a face is genuinely flat on the floor
  let allSettled = true
  for (const b of bodies) {
    if (!b.settled) {
      const linSpeed = b.vel.length()
      const angSpeed = b.angVel.length()
      const { value, alignQuat, alignmentDot } = readTopFace(b)
      const isFlatOnFloor =
        b.pos.y <= bounds.floorY + b.halfHeight + 0.012 && alignmentDot >= 0.996

      if (isFlatOnFloor && linSpeed < 0.16 && angSpeed < 0.28) {
        b.settleTime += clampedDt
        if (b.settleTime > 0.14) {
          b.settled = true
          b.vel.set(0, 0, 0)
          b.angVel.set(0, 0, 0)
          b.pos.y = bounds.floorY + b.halfHeight
          b.value = value
          b.targetQuat = alignQuat
        } else {
          allSettled = false
        }
      } else {
        b.settleTime = 0
        allSettled = false
      }
    }
    b.mesh.position.copy(b.pos)
    b.mesh.quaternion.copy(b.quat)
  }

  return allSettled
}
