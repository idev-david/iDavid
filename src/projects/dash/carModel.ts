import * as THREE from 'three'

export interface CarRig {
  root: THREE.Group
  bodyGroup: THREE.Group
  wheels: THREE.Group[]
  frontWheels: THREE.Group[]
  brakeLights: THREE.MeshStandardMaterial
  nitroFlames: THREE.Group | null
  dispose: () => void
}

function makeWheel(): THREE.Group {
  const wheel = new THREE.Group()

  const tireGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 20)
  tireGeo.rotateZ(Math.PI / 2)
  const tireMat = new THREE.MeshStandardMaterial({
    color: '#17191e',
    roughness: 0.78,
    metalness: 0.08,
  })
  const tire = new THREE.Mesh(tireGeo, tireMat)
  tire.castShadow = true
  wheel.add(tire)

  const rimGeo = new THREE.CylinderGeometry(0.20, 0.20, 0.25, 16)
  rimGeo.rotateZ(Math.PI / 2)
  const rimMat = new THREE.MeshStandardMaterial({
    color: '#d4d8e2',
    roughness: 0.22,
    metalness: 0.85,
  })
  const rim = new THREE.Mesh(rimGeo, rimMat)
  wheel.add(rim)

  const capGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.26, 12)
  capGeo.rotateZ(Math.PI / 2)
  const capMat = new THREE.MeshStandardMaterial({
    color: '#2d323e',
    roughness: 0.35,
    metalness: 0.6,
  })
  wheel.add(new THREE.Mesh(capGeo, capMat))

  return wheel
}

function buildExtrudedBodyProfile(lengthScale = 1): THREE.ExtrudeGeometry {
  // Side profile in X (z-axis of car) and Y (height), extruded along Z (width of car)
  const s = new THREE.Shape()
  s.moveTo(-1.85 * lengthScale, 0.22)
  s.lineTo(1.78 * lengthScale, 0.20)
  s.lineTo(1.88 * lengthScale, 0.34)
  s.lineTo(1.76 * lengthScale, 0.56) // front nose
  s.lineTo(0.86 * lengthScale, 0.66) // hood line
  s.lineTo(0.24 * lengthScale, 1.04) // raked windshield
  s.lineTo(-0.76 * lengthScale, 1.05) // roof line
  s.lineTo(-1.58 * lengthScale, 0.72) // fastback rear
  s.lineTo(-1.88 * lengthScale, 0.66) // rear deck
  s.lineTo(-1.92 * lengthScale, 0.32)
  s.closePath()

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 1.48,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.09,
    bevelSegments: 3,
    curveSegments: 8,
  })
  // Center along Z then rotate so car length aligns with -Z (forward) and width with X
  geom.translate(0, 0, -0.74)
  geom.rotateY(Math.PI / 2)
  return geom
}

function buildCabinCanopy(): THREE.ExtrudeGeometry {
  const s = new THREE.Shape()
  s.moveTo(0.82, 0.64)
  s.lineTo(0.25, 1.02)
  s.lineTo(-0.72, 1.02)
  s.lineTo(-1.42, 0.70)
  s.lineTo(0.82, 0.64)
  s.closePath()

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 1.24,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.05,
    bevelSegments: 2,
  })
  geom.translate(0, 0, -0.62)
  geom.rotateY(Math.PI / 2)
  return geom
}

export function buildSportsCar(paintColor: string, isHero = true): CarRig {
  const root = new THREE.Group()
  const bodyGroup = new THREE.Group()
  root.add(bodyGroup)

  const disposables: Array<{ dispose: () => void }> = []

  // Sculpted main body
  const bodyGeo = buildExtrudedBodyProfile(isHero ? 1 : 0.94)
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: paintColor,
    roughness: 0.18,
    metalness: 0.38,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
  })
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat)
  bodyMesh.castShadow = true
  bodyMesh.receiveShadow = true
  bodyGroup.add(bodyMesh)
  disposables.push(bodyGeo, bodyMat)

  // Tinted glass canopy
  const glassGeo = buildCabinCanopy()
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#0e131f',
    roughness: 0.08,
    metalness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  })
  const glassMesh = new THREE.Mesh(glassGeo, glassMat)
  glassMesh.scale.set(1.01, 1.01, isHero ? 0.96 : 0.9)
  bodyGroup.add(glassMesh)
  disposables.push(glassGeo, glassMat)

  // Dark lower chassis / splitter
  const trimGeo = new THREE.BoxGeometry(1.74, 0.12, isHero ? 3.82 : 3.55)
  const trimMat = new THREE.MeshStandardMaterial({
    color: '#12141a',
    roughness: 0.65,
    metalness: 0.25,
  })
  const trimMesh = new THREE.Mesh(trimGeo, trimMat)
  trimMesh.position.set(0, 0.22, 0.02)
  trimMesh.castShadow = true
  bodyGroup.add(trimMesh)
  disposables.push(trimGeo, trimMat)

  // Taillight bar
  const tailGeo = new THREE.BoxGeometry(1.44, 0.09, 0.08)
  const brakeLights = new THREE.MeshStandardMaterial({
    color: '#ff223a',
    emissive: '#ff1a35',
    emissiveIntensity: isHero ? 1.15 : 0.7,
    roughness: 0.2,
  })
  const tailMesh = new THREE.Mesh(tailGeo, brakeLights)
  tailMesh.position.set(0, 0.52, isHero ? 1.93 : 1.8)
  bodyGroup.add(tailMesh)
  disposables.push(tailGeo, brakeLights)

  // Headlight strips
  const headGeo = new THREE.BoxGeometry(0.32, 0.07, 0.06)
  const headMat = new THREE.MeshStandardMaterial({
    color: '#fffbeb',
    emissive: '#fef3c7',
    emissiveIntensity: 1.4,
  })
  const hlLeft = new THREE.Mesh(headGeo, headMat)
  hlLeft.position.set(-0.56, 0.44, isHero ? -1.89 : -1.77)
  const hlRight = hlLeft.clone()
  hlRight.position.x = 0.56
  bodyGroup.add(hlLeft, hlRight)
  disposables.push(headGeo, headMat)

  let nitroFlames: THREE.Group | null = null

  if (isHero) {
    // Sleek GT Rear Wing Spoiler
    const wingGeo = new THREE.BoxGeometry(1.66, 0.05, 0.34)
    const wingMesh = new THREE.Mesh(wingGeo, trimMat)
    wingMesh.position.set(0, 0.94, 1.66)
    wingMesh.castShadow = true

    const strutGeo = new THREE.BoxGeometry(0.06, 0.26, 0.14)
    const strutL = new THREE.Mesh(strutGeo, trimMat)
    strutL.position.set(-0.46, 0.80, 1.66)
    const strutR = strutL.clone()
    strutR.position.x = 0.46
    bodyGroup.add(wingMesh, strutL, strutR)
    disposables.push(wingGeo, strutGeo)

    // Twin Exhaust Pipes
    const exGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.16, 12)
    exGeo.rotateX(Math.PI / 2)
    const exMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.9, roughness: 0.2 })
    const exL = new THREE.Mesh(exGeo, exMat)
    exL.position.set(-0.44, 0.25, 1.94)
    const exR = exL.clone()
    exR.position.x = 0.44
    bodyGroup.add(exL, exR)
    disposables.push(exGeo, exMat)

    // Dual Nitro Boost Exhaust Cones
    nitroFlames = new THREE.Group()
    const flameGeo = new THREE.ConeGeometry(0.09, 0.85, 10)
    flameGeo.rotateX(Math.PI / 2)
    flameGeo.translate(0, 0, 0.42)
    const flameMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.86,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const flameL = new THREE.Mesh(flameGeo, flameMat)
    flameL.position.set(-0.44, 0.25, 1.98)
    const flameR = flameL.clone()
    flameR.position.x = 0.44
    nitroFlames.add(flameL, flameR)
    nitroFlames.visible = false
    bodyGroup.add(nitroFlames)
    disposables.push(flameGeo, flameMat)
  }

  // 4 Wheels
  const wheelCoords: Array<[number, number, number]> = [
    [-0.84, 0.32, isHero ? -1.22 : -1.12],
    [0.84, 0.32, isHero ? -1.22 : -1.12],
    [-0.84, 0.32, isHero ? 1.20 : 1.12],
    [0.84, 0.32, isHero ? 1.20 : 1.12],
  ]

  const wheels: THREE.Group[] = []
  const frontWheels: THREE.Group[] = []

  wheelCoords.forEach(([x, y, z], idx) => {
    const w = makeWheel()
    w.position.set(x, y, z)
    root.add(w)
    wheels.push(w)
    if (idx < 2) frontWheels.push(w)
  })

  return {
    root,
    bodyGroup,
    wheels,
    frontWheels,
    brakeLights,
    nitroFlames,
    dispose: () => {
      for (const d of disposables) d.dispose()
      wheels.forEach((w) => {
        w.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
            else obj.material.dispose()
          }
        })
      })
    },
  }
}
