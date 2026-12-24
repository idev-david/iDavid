export type DieSides = 6

export interface DieConfig {
  id: string
  sides: DieSides
}

export interface DieResult {
  id: string
  value: number
}

export interface RollRecord {
  id: string
  timestamp: string
  diceCount: number
  dice: DieResult[]
  total: number
  isDoubles?: boolean
}

export interface MaterialPreset {
  id: string
  name: string
  studioBg: string
  spotlightBg: string
  dieColor: string
  inkColor: string
  accentColor: string
  roughness: number
  metalness: number
  clearcoat: number
  isLightStudio?: boolean
}

export const MATERIAL_PRESETS: MaterialPreset[] = [
  {
    id: 'crimson',
    name: 'Studio Crimson',
    studioBg: '#d40000',
    spotlightBg: '#ef1a1a',
    dieColor: '#f4f4f6',
    inkColor: '#121316',
    accentColor: '#121316',
    roughness: 0.2,
    metalness: 0.02,
    clearcoat: 0.72,
  },
  {
    id: 'obsidian',
    name: 'Obsidian & Gold',
    studioBg: '#101218',
    spotlightBg: '#1c202b',
    dieColor: '#181a22',
    inkColor: '#f5c451',
    accentColor: '#f5c451',
    roughness: 0.24,
    metalness: 0.16,
    clearcoat: 0.55,
  },
  {
    id: 'emerald',
    name: 'Emerald Baize',
    studioBg: '#0b5e43',
    spotlightBg: '#127a57',
    dieColor: '#f7f4ec',
    inkColor: '#14161a',
    accentColor: '#c81e32',
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 0.68,
  },
  {
    id: 'cobalt',
    name: 'Royal Cobalt',
    studioBg: '#1539a8',
    spotlightBg: '#234fd1',
    dieColor: '#f6f7fb',
    inkColor: '#101524',
    accentColor: '#101524',
    roughness: 0.18,
    metalness: 0.04,
    clearcoat: 0.7,
  },
  {
    id: 'alabaster',
    name: 'Warm Alabaster',
    studioBg: '#e8e4dc',
    spotlightBg: '#f6f4ef',
    dieColor: '#17191f',
    inkColor: '#f6f4ef',
    accentColor: '#f6f4ef',
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.45,
    isLightStudio: true,
  },
]
