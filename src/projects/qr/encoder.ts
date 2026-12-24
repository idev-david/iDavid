export type EccLevel = 'L' | 'M' | 'Q' | 'H'
export type DotStyle = 'square' | 'rounded' | 'dots' | 'classy'
export type EyeStyle = 'square' | 'rounded' | 'dot'

export interface QrResult {
  matrix: number[][]
  version: number
  size: number
  ecc: EccLevel
}

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)
{
  let x = 1
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255]
  }
}

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(deg: number): number[] {
  let g = [1]
  for (let i = 0; i < deg; i++) {
    const nxt = new Array<number>(g.length + 1).fill(0)
    const root = GF_EXP[i]
    for (let j = 0; j < g.length; j++) {
      nxt[j] ^= g[j]
      nxt[j + 1] ^= gfMul(g[j], root)
    }
    g = nxt
  }
  return g
}

function rsRemainder(data: number[], ecLen: number): number[] {
  const gen = rsGeneratorPoly(ecLen)
  const res = [...data, ...new Array<number>(ecLen).fill(0)]
  for (let i = 0; i < data.length; i++) {
    const factor = res[i]
    if (factor !== 0) {
      for (let j = 1; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], factor)
      }
    }
  }
  return res.slice(data.length)
}

type EccRow = [number, number, number, number, number, number]

const ECC_TABLE: Record<number, Record<EccLevel, EccRow>> = {
  1: { L: [26, 7, 1, 19, 0, 0], M: [26, 10, 1, 16, 0, 0], Q: [26, 13, 1, 13, 0, 0], H: [26, 17, 1, 9, 0, 0] },
  2: { L: [44, 10, 1, 34, 0, 0], M: [44, 16, 1, 28, 0, 0], Q: [44, 22, 1, 22, 0, 0], H: [44, 28, 1, 16, 0, 0] },
  3: { L: [70, 15, 1, 55, 0, 0], M: [70, 26, 1, 44, 0, 0], Q: [70, 18, 2, 17, 0, 0], H: [70, 22, 2, 13, 0, 0] },
  4: { L: [100, 20, 1, 80, 0, 0], M: [100, 18, 2, 32, 0, 0], Q: [100, 26, 2, 24, 0, 0], H: [100, 16, 4, 9, 0, 0] },
  5: { L: [134, 26, 1, 108, 0, 0], M: [134, 24, 2, 43, 0, 0], Q: [134, 18, 2, 15, 2, 16], H: [134, 22, 2, 11, 2, 12] },
  6: { L: [172, 18, 2, 68, 0, 0], M: [172, 16, 4, 27, 0, 0], Q: [172, 24, 4, 19, 0, 0], H: [172, 28, 4, 15, 0, 0] },
  7: { L: [196, 20, 2, 78, 0, 0], M: [196, 18, 4, 31, 0, 0], Q: [196, 18, 2, 14, 4, 15], H: [196, 26, 4, 13, 1, 14] },
  8: { L: [242, 24, 2, 97, 0, 0], M: [242, 22, 2, 38, 2, 39], Q: [242, 22, 4, 18, 2, 19], H: [242, 26, 4, 14, 2, 15] },
  9: { L: [292, 30, 2, 116, 0, 0], M: [292, 22, 3, 36, 2, 37], Q: [292, 20, 4, 16, 4, 17], H: [292, 24, 4, 12, 4, 13] },
  10: { L: [346, 18, 2, 68, 2, 69], M: [346, 26, 4, 43, 1, 44], Q: [346, 24, 6, 19, 2, 20], H: [346, 28, 6, 15, 2, 16] },
  11: { L: [404, 20, 4, 81, 0, 0], M: [404, 30, 1, 50, 4, 51], Q: [404, 28, 4, 22, 4, 23], H: [404, 24, 3, 12, 8, 13] },
  12: { L: [466, 24, 2, 92, 2, 93], M: [466, 22, 6, 36, 2, 37], Q: [466, 26, 4, 20, 6, 21], H: [466, 28, 7, 14, 4, 15] },
}

const ALIGNMENT_POSITIONS: Record<number, number[]> = {
  1: [],
  2: [6, 18],
  3: [6, 22],
  4: [6, 26],
  5: [6, 30],
  6: [6, 34],
  7: [6, 22, 38],
  8: [6, 24, 42],
  9: [6, 26, 46],
  10: [6, 28, 50],
  11: [6, 30, 54],
  12: [6, 32, 58],
}

const REMAINDER_BITS: Record<number, number> = {
  1: 0, 2: 7, 3: 7, 4: 7, 5: 7, 6: 7, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0,
}

const ECC_FORMAT_BITS: Record<EccLevel, number> = { L: 0b01, M: 0b00, Q: 0b11, H: 0b10 }

function computeFormatBits(ecc: EccLevel, maskId: number): number {
  const data = (ECC_FORMAT_BITS[ecc] << 3) | maskId
  let rem = data << 10
  const poly = 0b10100110111
  for (let bit = 14; bit >= 10; bit--) {
    if (rem & (1 << bit)) rem ^= poly << (bit - 10)
  }
  return ((data << 10) | rem) ^ 0b101010000010010
}

function computeVersionBits(version: number): number {
  let rem = version << 12
  const poly = 0b1111100100101
  for (let bit = 17; bit >= 12; bit--) {
    if (rem & (1 << bit)) rem ^= poly << (bit - 12)
  }
  return (version << 12) | rem
}

function chooseVersion(byteLen: number, ecc: EccLevel): number {
  for (let ver = 1; ver <= 12; ver++) {
    const [, , g1b, g1d, g2b, g2d] = ECC_TABLE[ver][ecc]
    const capCw = g1b * g1d + g2b * g2d
    const headerBits = 4 + (ver <= 9 ? 8 : 16)
    if (headerBits + byteLen * 8 <= capCw * 8) return ver
  }
  return 12
}

export function encodeQr(text: string, ecc: EccLevel = 'M'): QrResult {
  const raw = new TextEncoder().encode(text || 'https://idavid.dev')
  const version = chooseVersion(raw.length, ecc)
  const size = version * 4 + 17
  const [, ecPerBlock, g1b, g1d, g2b, g2d] = ECC_TABLE[version][ecc]
  const capCw = g1b * g1d + g2b * g2d
  const countBits = version <= 9 ? 8 : 16
  const maxBytes = Math.floor((capCw * 8 - 4 - countBits) / 8)
  const payload = raw.slice(0, maxBytes)

  const bits: number[] = []
  const pushBits = (val: number, len: number) => {
    for (let s = len - 1; s >= 0; s--) bits.push((val >> s) & 1)
  }

  pushBits(0b0100, 4)
  pushBits(payload.length, countBits)
  for (const b of payload) pushBits(b, 8)

  const totalDataBits = capCw * 8
  const terminator = Math.min(4, totalDataBits - bits.length)
  pushBits(0, terminator)
  while (bits.length % 8 !== 0) bits.push(0)

  const dataCw: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j]
    dataCw.push(val)
  }

  const padBytes = [0xec, 0x11]
  let padIdx = 0
  while (dataCw.length < capCw) {
    dataCw.push(padBytes[padIdx % 2])
    padIdx++
  }

  const blocksData: number[][] = []
  const blocksEc: number[][] = []
  let cursor = 0
  for (const [count, bSize] of [
    [g1b, g1d],
    [g2b, g2d],
  ] as const) {
    for (let i = 0; i < count; i++) {
      const blk = dataCw.slice(cursor, cursor + bSize)
      cursor += bSize
      blocksData.push(blk)
      blocksEc.push(rsRemainder(blk, ecPerBlock))
    }
  }

  const codewords: number[] = []
  const maxD = Math.max(...blocksData.map((b) => b.length))
  for (let i = 0; i < maxD; i++) {
    for (const blk of blocksData) {
      if (i < blk.length) codewords.push(blk[i])
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const ecBlk of blocksEc) codewords.push(ecBlk[i])
  }

  const bitstream: number[] = []
  for (const cw of codewords) {
    for (let s = 7; s >= 0; s--) bitstream.push((cw >> s) & 1)
  }
  for (let i = 0; i < REMAINDER_BITS[version]; i++) bitstream.push(0)

  const grid = Array.from({ length: size }, () => new Array<number>(size).fill(0))
  const isFunc = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))

  const setFunc = (r: number, c: number, val: number) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      grid[r][c] = val
      isFunc[r][c] = true
    }
  }

  const drawFinder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const rr = r0 + dr
        const cc = c0 + dc
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue
        if (dr === -1 || dr === 7 || dc === -1 || dc === 7) {
          setFunc(rr, cc, 0)
        } else if (
          dr === 0 ||
          dr === 6 ||
          dc === 0 ||
          dc === 6 ||
          (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
        ) {
          setFunc(rr, cc, 1)
        } else {
          setFunc(rr, cc, 0)
        }
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, size - 7)
  drawFinder(size - 7, 0)

  for (let i = 8; i < size - 8; i++) {
    const val = i % 2 === 0 ? 1 : 0
    setFunc(6, i, val)
    setFunc(i, 6, val)
  }

  const centers = ALIGNMENT_POSITIONS[version]
  for (const rc of centers) {
    for (const cc of centers) {
      if ((rc === 6 && cc === 6) || (rc === 6 && cc === size - 7) || (rc === size - 7 && cc === 6)) {
        continue
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const val = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0) ? 1 : 0
          setFunc(rc + dr, cc + dc, val)
        }
      }
    }
  }

  setFunc(4 * version + 9, 8, 1)

  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      setFunc(8, i, 0)
      setFunc(i, 8, 0)
    }
  }
  for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, 0)
  for (let i = 0; i < 7; i++) setFunc(size - 1 - i, 8, 0)

  if (version >= 7) {
    const vbits = computeVersionBits(version)
    for (let i = 0; i < 18; i++) {
      const bit = (vbits >> i) & 1
      const a = size - 11 + (i % 3)
      const b = Math.floor(i / 3)
      setFunc(a, b, bit)
      setFunc(b, a, bit)
    }
  }

  let bitIdx = 0
  let col = size - 1
  let upward = true
  while (col > 0) {
    if (col === 6) col -= 1
    for (let step = 0; step < size; step++) {
      const row = upward ? size - 1 - step : step
      for (const dc of [0, -1]) {
        const c = col + dc
        if (!isFunc[row][c]) {
          grid[row][c] = bitIdx < bitstream.length ? bitstream[bitIdx] : 0
          bitIdx++
        }
      }
    }
    upward = !upward
    col -= 2
  }

  const maskCond = (m: number, r: number, c: number): boolean => {
    if (m === 0) return (r + c) % 2 === 0
    if (m === 1) return r % 2 === 0
    if (m === 2) return c % 3 === 0
    if (m === 3) return (r + c) % 3 === 0
    if (m === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0
    if (m === 5) return ((r * c) % 2) + ((r * c) % 3) === 0
    if (m === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0
    return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  }

  const applyFormat = (mat: number[][], maskId: number) => {
    const fbits = computeFormatBits(ecc, maskId)
    for (let i = 0; i < 15; i++) {
      const bit = (fbits >> i) & 1
      if (i < 6) mat[i][8] = bit
      else if (i < 8) mat[i + 1][8] = bit
      else if (i === 8) mat[8][7] = bit
      else mat[8][14 - i] = bit

      if (i < 8) mat[8][size - 1 - i] = bit
      else mat[size - 15 + i][8] = bit
    }
  }

  const penalty = (mat: number[][]): number => {
    let score = 0
    for (let r = 0; r < size; r++) {
      let run = 1
      for (let c = 1; c < size; c++) {
        if (mat[r][c] === mat[r][c - 1]) run++
        else {
          if (run >= 5) score += 3 + (run - 5)
          run = 1
        }
      }
      if (run >= 5) score += 3 + (run - 5)
    }
    for (let c = 0; c < size; c++) {
      let run = 1
      for (let r = 1; r < size; r++) {
        if (mat[r][c] === mat[r - 1][c]) run++
        else {
          if (run >= 5) score += 3 + (run - 5)
          run = 1
        }
      }
      if (run >= 5) score += 3 + (run - 5)
    }
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const s = mat[r][c] + mat[r][c + 1] + mat[r + 1][c] + mat[r + 1][c + 1]
        if (s === 0 || s === 4) score += 3
      }
    }
    let dark = 0
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) dark += mat[r][c]
    }
    const pct = (dark * 100) / (size * size)
    const k5 = Math.min(Math.abs(Math.floor(pct / 5) * 5 - 50), Math.abs(Math.ceil(pct / 5) * 5 - 50)) / 5
    return score + Math.floor(k5) * 10
  }

  let bestMat = grid
  let bestScore = Infinity
  for (let mId = 0; mId < 8; mId++) {
    const cand = grid.map((row, r) =>
      row.map((val, c) => (!isFunc[r][c] && maskCond(mId, r, c) ? val ^ 1 : val)),
    )
    applyFormat(cand, mId)
    const sc = penalty(cand)
    if (sc < bestScore) {
      bestScore = sc
      bestMat = cand
    }
  }

  return { matrix: bestMat, version, size, ecc }
}

export function isFinderCell(r: number, c: number, size: number): boolean {
  return (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7)
}
