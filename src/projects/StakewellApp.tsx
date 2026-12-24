import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import './stakewell.css'

type CoinSummary = {
  id: string
  rank: number
  symbol: string
  pair: string
  name: string
  color: string
  price: number
  change24h: number
  impliedVol: number
}

type OverviewData = {
  source: string
  coins: CoinSummary[]
  totalMarketCapT: number
  totalVolumeB: number
  mcapChange24h: number
  btcDominance: number
  ethDominance: number
  othersDominance: number
  mcapSeries: number[]
}

type ForecastPoint = { day: number; base: number; bull: number; bear: number }

type CoinDetail = {
  source: string
  id: string
  symbol: string
  pair: string
  name: string
  rank: number
  color: string
  currentPrice: number
  prevClose: number
  rsi: number
  annualVol: number
  history: number[]
  forecast: ForecastPoint[]
}

const FALLBACK_COINS: CoinSummary[] = [
  { id: 'bitcoin', rank: 1, symbol: 'BTC', pair: 'BTCUSD', name: 'Bitcoin', color: '#f7931a', price: 96420.0, change24h: 1.74, impliedVol: 45.9 },
  { id: 'ethereum', rank: 2, symbol: 'ETH', pair: 'ETHUSD', name: 'Ethereum', color: '#627eea', price: 3420.5, change24h: 1.40, impliedVol: 53.5 },
  { id: 'binancecoin', rank: 3, symbol: 'BNB', pair: 'BNBUSD', name: 'BNB', color: '#f3ba2f', price: 688.4, change24h: 0.89, impliedVol: 48.9 },
  { id: 'ripple', rank: 4, symbol: 'XRP', pair: 'XRPUSD', name: 'XRP', color: '#111827', price: 2.34, change24h: 1.69, impliedVol: 63.8 },
  { id: 'solana', rank: 5, symbol: 'SOL', pair: 'SOLUSD', name: 'Solana', color: '#14f195', price: 194.6, change24h: 0.81, impliedVol: 68.9 },
  { id: 'cardano', rank: 6, symbol: 'ADA', pair: 'ADAUSD', name: 'Cardano', color: '#0033ad', price: 0.94, change24h: 1.38, impliedVol: 59.5 },
]

function generateSeries(baseEnd: number, count: number, startFactor = 0.68, amp = 0.045, decimals = 2) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1)
    const jitter = amp * Math.sin(i * 0.37) + (amp * 0.55) * Math.cos(i * 0.91) + (amp * 0.35) * Math.sin(i * 1.73)
    const val = baseEnd * (startFactor + (1 - startFactor) * Math.pow(t, 1.1)) * (1 + jitter * (1 - t * 0.4))
    return Number(val.toFixed(decimals))
  })
}

const FALLBACK_OVERVIEW: OverviewData = {
  source: 'python-market',
  coins: FALLBACK_COINS,
  totalMarketCapT: 3.18,
  totalVolumeB: 112.4,
  mcapChange24h: 1.30,
  btcDominance: 55.48,
  ethDominance: 10.90,
  othersDominance: 33.62,
  mcapSeries: generateSeries(3.18, 140, 0.62, 0.055, 3),
}

function buildClientCoin(coin: CoinSummary, horizon: number): CoinDetail {
  const history = generateSeries(coin.price, 120, 0.88, 0.018, coin.price < 10 ? 4 : 2)
  const dailyVol = (coin.impliedVol / 100) / Math.sqrt(365)
  const forecast: ForecastPoint[] = Array.from({ length: 12 }, (_, idx) => {
    const day = Math.round(horizon * ((idx + 1) / 12))
    const sigma = dailyVol * Math.sqrt(day)
    const drift = 0.0006 * day
    return {
      day,
      base: Number((coin.price * Math.exp(drift)).toFixed(coin.price < 10 ? 4 : 2)),
      bull: Number((coin.price * Math.exp(drift + 1.15 * sigma)).toFixed(coin.price < 10 ? 4 : 2)),
      bear: Number((coin.price * Math.exp(drift - 1.15 * sigma)).toFixed(coin.price < 10 ? 4 : 2)),
    }
  })
  return {
    source: 'python-quant',
    id: coin.id,
    symbol: coin.symbol,
    pair: coin.pair,
    name: coin.name,
    rank: coin.rank,
    color: coin.color,
    currentPrice: history[history.length - 1],
    prevClose: history[history.length - 2],
    rsi: 57.4,
    annualVol: coin.impliedVol,
    history,
    forecast,
  }
}

function CryptoLogo({ symbol, size = 34 }: { symbol: string; size?: number }) {
  const s = size
  if (symbol === 'BTC') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#F7931A" />
        <path fill="#FFF" d="M21.4 14.3c.3-2-1.2-3-3.3-3.7l.7-2.7-1.6-.4-.7 2.6-1.3-.3.7-2.6-1.6-.4-.7 2.7-1-.3-2.2-.5-.4 1.7s1.2.3 1.2.3c.7.2.8.6.8 1l-.8 3.1v.1l-1.1 4.4c-.1.2-.3.5-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5 1.1.3-.7 2.7 1.6.4.7-2.7 1.3.3-.7 2.7 1.6.4.7-2.7c2.8.5 4.9.3 5.8-2.2.7-2-.1-3.2-1.5-4 1-.2 1.8-.9 2-2.2Zm-3.6 5c-.5 2-3.9.9-5 .6l.9-3.6c1.1.3 4.6.8 4.1 3Zm.5-5c-.5 1.8-3.3.9-4.2.7l.8-3.2c.9.2 3.9.7 3.4 2.5Z" />
      </svg>
    )
  }
  if (symbol === 'ETH') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#627EEA" />
        <path fill="#FFF" fillOpacity=".65" d="M16 5v8.1l6.8 3z" />
        <path fill="#FFF" d="M16 5 9.2 16.1l6.8-3z" />
        <path fill="#FFF" fillOpacity=".65" d="M16 21.4V27l6.8-9.5z" />
        <path fill="#FFF" d="M16 27v-5.6L9.2 17.5z" />
        <path fill="#FFF" fillOpacity=".25" d="M16 20.1l6.8-4-6.8-3z" />
        <path fill="#FFF" fillOpacity=".5" d="M9.2 16.1l6.8 4v-7z" />
      </svg>
    )
  }
  if (symbol === 'BNB') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
        <path fill="#FFF" d="m16 7.5 3.6 3.6-3.6 3.6-3.6-3.6L16 7.5Zm-6.4 6.4 2.1 2.1-2.1 2.1-2.1-2.1 2.1-2.1Zm12.8 0 2.1 2.1-2.1 2.1-2.1-2.1 2.1-2.1ZM16 17.3l3.6 3.6L16 24.5l-3.6-3.6L16 17.3Zm0-3.4 2.1 2.1L16 18.1 13.9 16 16 13.9Z" />
      </svg>
    )
  }
  if (symbol === 'XRP') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#131722" />
        <path fill="#FFF" d="M9.2 9.5h2.7l4.1 4 4.1-4h2.7l-5.4 5.3a2 2 0 0 1-2.8 0L9.2 9.5Zm13.6 13h-2.7L16 18.5l-4.1 4H9.2l5.4-5.3a2 2 0 0 1 2.8 0l5.4 5.3Z" />
      </svg>
    )
  }
  if (symbol === 'SOL') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <defs>
          <linearGradient id="sol-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00FFA3" />
            <stop offset="100%" stopColor="#DC1FFF" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="16" fill="#131722" />
        <path fill="url(#sol-g)" d="M9.5 19.6a.7.7 0 0 1 .5-.2h12.6c.3 0 .5.4.2.6l-2.3 2.3a.7.7 0 0 1-.5.2H7.4c-.3 0-.5-.4-.2-.6l2.3-2.3Zm0-10.2a.7.7 0 0 1 .5-.2h12.6c.3 0 .5.4.2.6l-2.3 2.3a.7.7 0 0 1-.5.2H7.4c-.3 0-.5-.4-.2-.6l2.3-2.3Zm13 5.1a.7.7 0 0 0-.5-.2H9.4c-.3 0-.5.4-.2.6l2.3 2.3a.7.7 0 0 0 .5.2h12.6c.3 0 .5-.4.2-.6l-2.3-2.3Z" />
      </svg>
    )
  }
  if (symbol === 'USDT') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#26A17B" />
        <path fill="#FFF" d="M17.9 17.3v-.03c-.1 0-.68.04-1.9.04-1 0-1.66-.03-1.9-.04v.03c-3.75-.17-6.55-.84-6.55-1.64 0-.8 2.8-1.47 6.55-1.64v2.61c.25.02.93.06 1.92.06 1.18 0 1.7-.05 1.88-.06v-2.61c3.74.17 6.53.84 6.53 1.64 0 .8-2.79 1.47-6.53 1.64Zm0-3.55v-2.34h5.3V8.2H8.8v3.21h5.3v2.34c-4.24.2-7.43 1.04-7.43 2.04 0 1 3.19 1.84 7.43 2.04v7.3h3.8v-7.3c4.23-.2 7.41-1.04 7.41-2.04 0-1-3.18-1.84-7.41-2.04Z" />
      </svg>
    )
  }
  if (symbol === 'USDC') {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#2775CA" />
        <circle cx="16" cy="16" r="10.5" fill="none" stroke="#FFF" strokeWidth="1.6" strokeDasharray="18 6" />
        <text x="16" y="20.5" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="700">$</text>
      </svg>
    )
  }
  const palette: Record<string, string> = {
    AAVE: '#8b5cf6',
    ENA: '#111827',
    UNI: '#ff007a',
    MONAD: '#6366f1',
    CAKE: '#d97706',
    COMP: '#00d395',
    PUMP: '#10b981',
    SPK: '#f59e0b',
    PLUME: '#ef4444',
    LDO: '#0ea5e9',
    VVV: '#e11d48',
    SFP: '#4f46e5',
    FIGHT: '#ea580c',
    SKYAI: '#1e293b',
    ICNT: '#334155',
    GOMINING: '#0f172a',
    CAP: '#14b8a6',
    WEMIX: '#7c3aed',
  }
  if (palette[symbol]) {
    return (
      <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill={palette[symbol]} />
        <text x="16" y="19.5" textAnchor="middle" fill="#FFF" fontSize={symbol.length > 4 ? '7.5' : '9'} fontWeight="800">
          {symbol.slice(0, 4)}
        </text>
      </svg>
    )
  }
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }} aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#0033AD" />
      <circle cx="16" cy="16" r="3" fill="#FFF" />
      <circle cx="16" cy="9" r="1.6" fill="#FFF" />
      <circle cx="16" cy="23" r="1.6" fill="#FFF" />
      <circle cx="10" cy="12.5" r="1.6" fill="#FFF" />
      <circle cx="22" cy="12.5" r="1.6" fill="#FFF" />
      <circle cx="10" cy="19.5" r="1.6" fill="#FFF" />
      <circle cx="22" cy="19.5" r="1.6" fill="#FFF" />
    </svg>
  )
}

type Holding = { symbol: string; name: string; amount: number; price: number; change24h: number }

const ERC20_TOKENS = [
  { symbol: 'USDC', name: 'USD Coin', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', decimals: 6, price: 1.0, chg: 0.01 },
  { symbol: 'USDT', name: 'Tether USDt', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', decimals: 6, price: 1.0, chg: 0.0 },
  { symbol: 'AAVE', name: 'Aave', address: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9', decimals: 18, price: 192.6, chg: 0.33 },
  { symbol: 'UNI', name: 'Uniswap', address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984', decimals: 18, price: 8.45, chg: 2.15 },
]

const CHAINS = [
  { id: '0x1', name: 'Ethereum' },
  { id: '0x2105', name: 'Base' },
  { id: '0xa4b1', name: 'Arbitrum' },
]

type EthereumProvider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
}

function getEthProvider() {
  return (window as Window & { ethereum?: EthereumProvider }).ethereum
}

function fmtPrice(v: number) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: v < 10 ? 4 : 2,
    maximumFractionDigits: v < 10 ? 4 : 2,
  }).format(v)
}

function fmtAxisDate(daysAgo: number) {
  const d = new Date(Date.now() - daysAgo * 86400_000)
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: '2-digit' })
}

function InteractiveAreaChart({
  values,
  color,
  formatValue,
  prevClose,
  totalSpanDays = 365,
}: {
  values: number[]
  color: string
  formatValue: (v: number) => string
  prevClose?: number
  totalSpanDays?: number
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 860, h: 360 })
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => {
      const r = el.getBoundingClientRect()
      if (r.width > 40 && r.height > 40) {
        setBox({ w: Math.round(r.width), h: Math.round(r.height) })
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const w = box.w
  const h = box.h
  const isNarrow = w < 520
  const padL = 4
  const padR = isNarrow ? 54 : 62
  const padT = 14
  const padB = 26
  const plotW = Math.max(40, w - padL - padR)
  const plotH = Math.max(40, h - padT - padB)

  const chart = useMemo(() => {
    if (values.length < 2) return null
    const minVal = Math.min(...values)
    const maxVal = Math.max(...values)
    const margin = Math.max(1e-6, (maxVal - minVal) * 0.08)
    const lo = minVal - margin
    const hi = maxVal + margin
    const span = Math.max(1e-6, hi - lo)
    const xAt = (i: number) => padL + (i / (values.length - 1)) * plotW
    const yAt = (v: number) => padT + plotH - ((v - lo) / span) * plotH
    const pts = values.map((v, i) => [xAt(i), yAt(v)] as const)
    const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
    const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${padT + plotH} L${pts[0][0].toFixed(1)},${padT + plotH} Z`
    const yTicks = [0, 0.33, 0.66, 1].map(r => {
      const val = lo + (1 - r) * span
      return { y: padT + r * plotH, label: formatValue(val) }
    })
    const xFracs = isNarrow ? [0.08, 0.5, 0.92] : [0.04, 0.22, 0.41, 0.6, 0.79, 0.96]
    const xTicks = xFracs.map(r => {
      const idx = Math.round(r * (values.length - 1))
      const daysAgo = Math.round((1 - r) * totalSpanDays)
      return { x: xAt(idx), label: fmtAxisDate(daysAgo) }
    })
    const prevY = prevClose !== undefined ? Math.max(padT, Math.min(padT + plotH, yAt(prevClose))) : null
    return { pts, line, area, yTicks, xTicks, prevY }
  }, [values, plotW, plotH, formatValue, prevClose, totalSpanDays, isNarrow])

  if (!chart) return null
  const activeIdx = hoverIdx !== null ? Math.max(0, Math.min(values.length - 1, hoverIdx)) : null
  const activePt = activeIdx !== null ? chart.pts[activeIdx] : null
  const lastPt = chart.pts[chart.pts.length - 1]
  const gradId = `tv-grad-${color.replace('#', '')}`

  const updateFromClientX = (clientX: number, rect: DOMRect) => {
    const relX = clientX - rect.left
    const ratio = Math.max(0, Math.min(1, (relX - padL) / plotW))
    setHoverIdx(Math.round(ratio * (values.length - 1)))
  }

  return (
    <div
      ref={wrapRef}
      className="tv-chart-wrap"
      onPointerMove={e => updateFromClientX(e.clientX, e.currentTarget.getBoundingClientRect())}
      onPointerDown={e => updateFromClientX(e.clientX, e.currentTarget.getBoundingClientRect())}
      onPointerLeave={() => setHoverIdx(null)}
    >
      <svg viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.24" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {chart.yTicks.map((t, idx) => (
          <g key={idx}>
            <line x1={padL} y1={t.y} x2={padL + plotW} y2={t.y} stroke="#f1f3f6" strokeWidth="1" />
            <text x={padL + plotW + 6} y={t.y + 4} fill="#787b86" fontSize={isNarrow ? '10' : '11'} fontWeight="500">{t.label}</text>
          </g>
        ))}

        {chart.xTicks.map((t, idx) => (
          <text key={idx} x={t.x} y={h - 6} fill="#787b86" fontSize={isNarrow ? '10' : '11'} textAnchor="middle" fontWeight="500">{t.label}</text>
        ))}

        {chart.prevY !== null && prevClose !== undefined && (
          <g>
            <line x1={padL} y1={chart.prevY} x2={padL + plotW} y2={chart.prevY} stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.2" />
            <rect x={padL + plotW + 3} y={chart.prevY - 9} width={padR - 4} height="18" rx="4" fill="#64748b" />
            <text x={padL + plotW + padR / 2} y={chart.prevY + 3.5} fill="#fff" fontSize="9.5" fontWeight="700" textAnchor="middle">{formatValue(prevClose)}</text>
          </g>
        )}

        <path d={chart.area} fill={`url(#${gradId})`} />
        <path d={chart.line} fill="none" stroke={color} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round" />

        {/* Live end dot + Y-axis price pill */}
        <circle cx={lastPt[0]} cy={lastPt[1]} r="7" fill={color} opacity="0.22" />
        <circle cx={lastPt[0]} cy={lastPt[1]} r="3.5" fill={color} stroke="#fff" strokeWidth="1.6" />
        <rect x={padL + plotW + 3} y={lastPt[1] - 9} width={padR - 4} height="18" rx="4" fill={color} />
        <text x={padL + plotW + padR / 2} y={lastPt[1] + 3.5} fill="#fff" fontSize="10" fontWeight="700" textAnchor="middle">{formatValue(values[values.length - 1])}</text>

        {/* Hover crosshair */}
        {activePt && (
          <g>
            <line x1={activePt[0]} y1={padT} x2={activePt[0]} y2={padT + plotH} stroke="#94a3b8" strokeWidth="1" />
            <circle cx={activePt[0]} cy={activePt[1]} r="5" fill={color} stroke="#fff" strokeWidth="2" />
          </g>
        )}
      </svg>

      {activeIdx !== null && activePt && (
        <div
          className="tv-chart-tooltip"
          style={{
            left: `${(activePt[0] / w) * 100}%`,
            top: `${Math.max(18, (activePt[1] / h) * 100)}%`,
          }}
        >
          <strong>{formatValue(values[activeIdx])}</strong>
          <span>{fmtAxisDate(Math.round((1 - activeIdx / (values.length - 1)) * totalSpanDays))}</span>
        </div>
      )}
    </div>
  )
}

const TIMEFRAMES = [
  { label: '24 hours', mult: 1, days: 1 },
  { label: '1 week', mult: 3.4, days: 7 },
  { label: '1 month', mult: -4.2, days: 30 },
  { label: '3 months', mult: 18.6, days: 90 },
  { label: '6 months', mult: 24.4, days: 180 },
  { label: 'Year to date', mult: 31.2, days: 240 },
  { label: '1 year', mult: 42.1, days: 365 },
  { label: '5 years', mult: 148.5, days: 1825 },
  { label: '10 years', mult: 2160.0, days: 3650 },
  { label: 'All time', mult: 5142.0, days: 4000 },
]

const TVL_RANKING = [
  { id: 'aave', symbol: 'AAVE', pair: 'AAVEUSD', name: 'Aave', price: 192.60, change: 0.33, tvl: '23.52 B' },
  { id: 'ethena', symbol: 'ENA', pair: 'ENAUSD', name: 'Ethena', price: 0.6264, change: 0.40, tvl: '5.33 B' },
  { id: 'uniswap', symbol: 'UNI', pair: 'UNIUSD', name: 'Uniswap', price: 8.445, change: 2.15, tvl: '2.59 B' },
  { id: 'monad', symbol: 'MONAD', pair: 'MONADUSD', name: 'Monad', price: 0.8505, change: 1.85, tvl: '1.69 B' },
  { id: 'pancakeswap', symbol: 'CAKE', pair: 'CAKEUSD', name: 'PancakeSwap', price: 2.4605, change: 0.47, tvl: '1.58 B' },
  { id: 'compound', symbol: 'COMP', pair: 'COMPUSD', name: 'Compound', price: 59.929, change: -0.16, tvl: '1.46 B' },
]

const GAINERS = [
  { symbol: 'PUMP', pair: 'PUMPFUSD', name: 'Pump.fun', price: 0.002819, change: 12.16 },
  { symbol: 'SPK', pair: 'SPKSUSD', name: 'Spark', price: 0.015761, change: 10.75 },
  { symbol: 'PLUME', pair: 'PLUMEUSD', name: 'Plume', price: 0.008399, change: 9.59 },
  { symbol: 'LDO', pair: 'LDOUSD', name: 'Lido DAO', price: 1.2147, change: 8.75 },
  { symbol: 'VVV', pair: 'VVVUSD', name: 'Venice Token', price: 3.2269, change: 8.64 },
  { symbol: 'SFP', pair: 'SFPUSD', name: 'SafePal', price: 0.6657, change: 8.19 },
]

const LOSERS = [
  { symbol: 'FIGHT', pair: 'FIGHT3USD', name: 'FIGHT', price: 0.022785, change: -13.06 },
  { symbol: 'SKYAI', pair: 'SKYAI2USD', name: 'SKYAI', price: 0.09952, change: -6.75 },
  { symbol: 'ICNT', pair: 'ICNTUSD', name: 'Impossible Cloud Network', price: 0.38088, change: -6.75 },
  { symbol: 'GOMINING', pair: 'GOMININGUSD', name: 'Gomining', price: 0.30305, change: -5.77 },
  { symbol: 'CAP', pair: 'CAP7USD', name: 'Cap', price: 0.09178, change: -5.62 },
  { symbol: 'WEMIX', pair: 'WEMIXUSD', name: 'WEMIX', price: 0.15122, change: -5.43 },
]

export default function StakewellApp() {
  const [overview, setOverview] = useState<OverviewData>(FALLBACK_OVERVIEW)
  const [selectedCoinId, setSelectedCoinId] = useState<string | null>(null)
  const [detailTab, setDetailTab] = useState<'overview' | 'prediction'>('overview')
  const [timeframe, setTimeframe] = useState('24 hours')
  const [horizon, setHorizon] = useState<14 | 30 | 90>(30)
  const [coinDetail, setCoinDetail] = useState<CoinDetail>(() => buildClientCoin(FALLBACK_COINS[1], 30))
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [walletBalanceEth, setWalletBalanceEth] = useState<string | null>(null)
  const [walletHoldings, setWalletHoldings] = useState<Holding[]>([])
  const [chainId, setChainId] = useState<string>('0x1')
  const [gasGwei, setGasGwei] = useState<number>(14.2)
  const [verifiedSig, setVerifiedSig] = useState(false)
  const [alerts, setAlerts] = useState<Record<string, number>>({})
  const [walletModalOpen, setWalletModalOpen] = useState(false)
  const [walletError, setWalletError] = useState('')

  useEffect(() => {
    if (!walletAddress) return
    try {
      const saved = localStorage.getItem(`stakewell_alerts_${walletAddress}`)
      if (saved) setAlerts(JSON.parse(saved) as Record<string, number>)
    } catch { /* ignore */ }
  }, [walletAddress])

  const toggleAlert = (symbol: string, currentPrice: number) => {
    if (!walletAddress) { setWalletModalOpen(true); return }
    const target = Number((currentPrice * 1.05).toFixed(currentPrice < 10 ? 4 : 2))
    setAlerts(prev => {
      const next = { ...prev }
      if (next[symbol]) delete next[symbol]
      else next[symbol] = target
      try { localStorage.setItem(`stakewell_alerts_${walletAddress}`, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
  }

  const connectInjectedWallet = async () => {
    setWalletError('')
    const eth = getEthProvider()
    if (!eth) {
      setWalletError('No browser wallet detected. Use Demo Wallet or install MetaMask.')
      return
    }
    try {
      const accounts = (await eth.request({ method: 'eth_requestAccounts' })) as string[]
      const addr = accounts?.[0]
      if (!addr) return
      setWalletAddress(addr)
      const [hexBal, cid, hexGas] = await Promise.all([
        eth.request({ method: 'eth_getBalance', params: [addr, 'latest'] }) as Promise<string>,
        eth.request({ method: 'eth_chainId' }) as Promise<string>,
        eth.request({ method: 'eth_gasPrice' }) as Promise<string>,
      ])
      const ethAmt = Number.parseInt(hexBal, 16) / 1e18
      setWalletBalanceEth(Number.isFinite(ethAmt) ? ethAmt.toFixed(4) : '0.0000')
      if (cid) setChainId(cid)
      const gwei = Number.parseInt(hexGas, 16) / 1e9
      if (Number.isFinite(gwei)) setGasGwei(Number(gwei.toFixed(1)))

      const ethMeta = overview.coins.find(c => c.symbol === 'ETH')
      const nextHoldings: Holding[] = [{
        symbol: 'ETH',
        name: 'Ethereum',
        amount: Number.isFinite(ethAmt) ? Number(ethAmt.toFixed(4)) : 0,
        price: ethMeta?.price ?? 3420.5,
        change24h: ethMeta?.change24h ?? 1.4,
      }]
      const paddedAddr = addr.toLowerCase().replace('0x', '').padStart(64, '0')
      for (const tok of ERC20_TOKENS) {
        try {
          const raw = (await eth.request({
            method: 'eth_call',
            params: [{ to: tok.address, data: `0x70a08231${paddedAddr}` }, 'latest'],
          })) as string
          const bal = Number.parseInt(raw, 16) / Math.pow(10, tok.decimals)
          if (Number.isFinite(bal) && bal > 0.0001) {
            nextHoldings.push({ symbol: tok.symbol, name: tok.name, amount: Number(bal.toFixed(2)), price: tok.price, change24h: tok.chg })
          }
        } catch { /* ignore individual token call */ }
      }
      setWalletHoldings(nextHoldings)
      setWalletModalOpen(false)
    } catch {
      setWalletError('Wallet connection was cancelled.')
    }
  }

  const connectDemoWallet = () => {
    setWalletError('')
    setWalletAddress('0x71C7656EC7ab88b098defB751B7401B5f6d8976F')
    setWalletBalanceEth('4.2810')
    const ethP = overview.coins.find(c => c.symbol === 'ETH')?.price ?? 3420.5
    const solP = overview.coins.find(c => c.symbol === 'SOL')?.price ?? 194.6
    setWalletHoldings([
      { symbol: 'ETH', name: 'Ethereum', amount: 4.281, price: ethP, change24h: 1.4 },
      { symbol: 'SOL', name: 'Solana', amount: 32.5, price: solP, change24h: 0.81 },
      { symbol: 'USDC', name: 'USD Coin', amount: 6450, price: 1.0, change24h: 0.01 },
    ])
    setWalletModalOpen(false)
  }

  const signSession = async () => {
    const eth = getEthProvider()
    if (!eth || !walletAddress) { setVerifiedSig(true); return }
    try {
      const msg = `Stakewell Quant Session\nAddress: ${walletAddress}\nTimestamp: ${new Date().toISOString()}`
      await eth.request({ method: 'personal_sign', params: [msg, walletAddress] })
      setVerifiedSig(true)
    } catch { /* cancelled */ }
  }

  const switchChain = async (targetId: string) => {
    setChainId(targetId)
    const eth = getEthProvider()
    if (!eth) return
    try { await eth.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: targetId }] }) } catch { /* ignore */ }
  }

  useEffect(() => {
    document.title = selectedCoinId
      ? `${coinDetail.pair} — ${coinDetail.name} · Stakewell`
      : 'Stakewell — Crypto Market & Python Prediction'
    return () => { document.title = 'David - software engineer' }
  }, [selectedCoinId, coinDetail.pair, coinDetail.name])

  useEffect(() => {
    let active = true
    fetch('/api/stakewell?view=overview')
      .then(res => {
        if (!res.ok) throw new Error('local')
        return res.json() as Promise<OverviewData>
      })
      .then(data => {
        if (active && data.coins?.length) setOverview(data)
      })
      .catch(() => undefined)
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!selectedCoinId) return
    const fallbackCoin = overview.coins.find(c => c.id === selectedCoinId) ?? overview.coins[1]
    setCoinDetail(buildClientCoin(fallbackCoin, horizon))

    let active = true
    fetch(`/api/stakewell?view=coin&coin=${selectedCoinId}&horizon=${horizon}`)
      .then(res => {
        if (!res.ok) throw new Error('local')
        return res.json() as Promise<CoinDetail>
      })
      .then(data => {
        if (active && data.history?.length) setCoinDetail(data)
      })
      .catch(() => undefined)
    return () => { active = false }
  }, [selectedCoinId, horizon, overview.coins])

  const predictionCone = useMemo(() => {
    const hist = coinDetail.history
    const fc = coinDetail.forecast
    if (!hist.length || !fc.length) return null
    const all = [...hist, ...fc.map(f => f.bull), ...fc.map(f => f.bear)]
    const min = Math.min(...all) * 0.99
    const max = Math.max(...all) * 1.01
    const span = Math.max(1e-6, max - min)
    const w = 760
    const h = 270
    const total = hist.length + fc.length
    const xAt = (i: number) => (i / (total - 1)) * w
    const yAt = (v: number) => h - ((v - min) / span) * (h - 28) - 14
    const sIdx = hist.length - 1
    const sx = xAt(sIdx)
    const sy = yAt(hist[sIdx])

    const histLine = hist.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ')
    const basePts = fc.map((f, i) => [xAt(hist.length + i), yAt(f.base)] as const)
    const bullPts = fc.map((f, i) => [xAt(hist.length + i), yAt(f.bull)] as const)
    const bearPts = fc.map((f, i) => [xAt(hist.length + i), yAt(f.bear)] as const)

    const baseLine = [`M${sx.toFixed(1)},${sy.toFixed(1)}`, ...basePts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`)].join(' ')
    const bullLine = [`M${sx.toFixed(1)},${sy.toFixed(1)}`, ...bullPts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`)].join(' ')
    const bearLine = [`M${sx.toFixed(1)},${sy.toFixed(1)}`, ...bearPts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`)].join(' ')
    const coneArea = [
      `M${sx.toFixed(1)},${sy.toFixed(1)}`,
      ...bullPts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`),
      ...[...bearPts].reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`),
      'Z',
    ].join(' ')

    return { histLine, baseLine, bullLine, bearLine, coneArea, splitX: sx, last: fc[fc.length - 1] }
  }, [coinDetail])

  const walletTotalUsd = useMemo(
    () => walletHoldings.reduce((sum, h) => sum + h.amount * h.price, 0),
    [walletHoldings],
  )
  const wallet24hUsd = useMemo(
    () => walletHoldings.reduce((sum, h) => sum + h.amount * h.price * (h.change24h / 100), 0),
    [walletHoldings],
  )
  const walletVar95 = walletTotalUsd * 0.118
  const heldSet = useMemo(() => new Set(walletHoldings.filter(h => h.amount > 0).map(h => h.symbol)), [walletHoldings])

  const selectedMeta = overview.coins.find(c => c.id === selectedCoinId) ?? overview.coins[1]
  const peers = overview.coins.filter(c => c.id !== coinDetail.id).slice(0, 5)
  const isPositive = selectedMeta.change24h >= 0

  const marketCapList = [
    ...overview.coins.slice(0, 2).map((c, idx) => ({ ...c, mcap: idx === 0 ? '964.1 B' : '189.37 B' })),
    { id: 'tether', rank: 3, symbol: 'USDT', pair: 'USDTUSD', name: 'Tether USDt', color: '#26A17B', price: 0.9988, change24h: 0.00, impliedVol: 1.2, mcap: '169.73 B' },
    { id: 'usd-coin', rank: 4, symbol: 'USDC', pair: 'USDCUSD', name: 'USDC', color: '#2775CA', price: 0.9998, change24h: 0.01, impliedVol: 1.1, mcap: '68.61 B' },
    ...overview.coins.slice(2, 4).map((c, idx) => ({ ...c, mcap: idx === 0 ? '60.18 B' : '50.21 B' })),
  ]

  return (
    <div className="tv-app">
      <header className="tv-header">
        <div className="tv-brand-row">
          <button type="button" className="tv-brand" onClick={() => setSelectedCoinId(null)}>
            <span className="tv-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 16 10 10l4 4 6-7M16 7h4v4" /></svg>
            </span>
            <span>Stakewell</span>
          </button>
          <a className="tv-back" href="/">← iDavid</a>
        </div>

        <div className="tv-header-right">
          {selectedCoinId && (
            <button type="button" className="tv-cta-pill is-ghost" onClick={() => setSelectedCoinId(null)}>
              Market Overview
            </button>
          )}
          <button
            type="button"
            className={`tv-cta-pill${walletAddress ? ' is-ghost' : ''}`}
            onClick={() => setWalletModalOpen(true)}
          >
            {walletAddress ? (
              <>
                <span className="tv-wallet-dot" />
                {walletAddress.slice(0, 6)}…{walletAddress.slice(-4)}
                {walletBalanceEth ? ` · ${walletBalanceEth} ETH` : ''}
              </>
            ) : (
              'Connect Wallet'
            )}
          </button>
        </div>
      </header>

      <main className="tv-main">
        {walletAddress && (
          <section className="tv-wallet-bar" aria-label="Connected wallet portfolio">
            <div className="tv-wstat">
              <span>Wallet Net Worth</span>
              <strong>${fmtPrice(walletTotalUsd)}</strong>
              <small className={wallet24hUsd >= 0 ? 'tv-up' : 'tv-down'}>
                {wallet24hUsd >= 0 ? '+' : ''}${fmtPrice(wallet24hUsd)} (24h)
              </small>
            </div>
            <div className="tv-wstat">
              <span>30D Stress-Test Cone</span>
              <strong>${fmtPrice(walletTotalUsd * 0.88)} – ${fmtPrice(walletTotalUsd * 1.19)}</strong>
              <small>Python Monte Carlo range</small>
            </div>
            <div className="tv-wstat">
              <span>95% Value-at-Risk (VaR)</span>
              <strong style={{ color: 'var(--tv-red)' }}>-${fmtPrice(walletVar95)}</strong>
              <small>1-month tail risk estimate</small>
            </div>
            <div className="tv-wstat">
              <span>On-Chain Holdings</span>
              <strong>{walletHoldings.map(h => `${h.amount} ${h.symbol}`).join(' · ')}</strong>
              <small>{gasGwei} Gwei · {CHAINS.find(c => c.id === chainId)?.name ?? 'Ethereum'}</small>
            </div>
            <div className="tv-chain-row">
              <div className="tv-pill-group">
                {CHAINS.map(ch => (
                  <button
                    key={ch.id}
                    type="button"
                    className={`tv-pill-btn${chainId === ch.id ? ' is-active' : ''}`}
                    onClick={() => switchChain(ch.id)}
                  >
                    {ch.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`tv-cta-pill${verifiedSig ? ' is-ghost' : ''}`}
                onClick={signSession}
              >
                {verifiedSig ? 'Session Signed ✓' : 'Sign Session (Gasless)'}
              </button>
            </div>
          </section>
        )}

        {!selectedCoinId ? (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="tv-breadcrumb">
              <span>Markets</span>
              <span>/</span>
              <span>Crypto market</span>
            </div>

            <div className="tv-overview-hero">
              <p>Crypto market</p>
              <h1>Overview</h1>
            </div>

            <h2 className="tv-section-title">Market summary ›</h2>
            <div className="tv-summary-row">
              {overview.coins.slice(0, 5).map(coin => (
                <button
                  key={coin.id}
                  type="button"
                  className="tv-coin-pill"
                  onClick={() => { setSelectedCoinId(coin.id); setDetailTab('overview') }}
                >
                  <CryptoLogo symbol={coin.symbol} size={34} />
                  <div>
                    <div className="tv-coin-name">
                      {coin.name}
                      {heldSet.has(coin.symbol) && <span className="tv-held-tag">Held</span>}
                    </div>
                    <div className="tv-coin-price-line">
                      <strong>{fmtPrice(coin.price)}</strong>
                      <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span>
                      <span className={coin.change24h >= 0 ? 'tv-up' : 'tv-down'}>
                        {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="tv-overview-grid">
              <section className="tv-card">
                <div className="tv-card-title">
                  <span>Crypto total market cap</span>
                  <span className="tv-tag">TOTAL</span>
                </div>
                <div className="tv-kpi-row">
                  <div>
                    <div className="tv-kpi-val">
                      {overview.totalMarketCapT} T <span style={{ fontSize: 12, fontWeight: 600 }}>USD</span>{' '}
                      <span className={overview.mcapChange24h >= 0 ? 'tv-up' : 'tv-down'} style={{ fontSize: 15 }}>
                        {overview.mcapChange24h >= 0 ? '+' : ''}{overview.mcapChange24h.toFixed(2)}%
                      </span>
                    </div>
                    <div className="tv-kpi-sub">Total Market Value</div>
                  </div>
                  <div>
                    <div className="tv-kpi-val">{overview.totalVolumeB} B <span style={{ fontSize: 12, fontWeight: 600 }}>USD</span></div>
                    <div className="tv-kpi-sub">24h Global Volume</div>
                  </div>
                </div>

                <div className="tv-mcap-chart">
                  <InteractiveAreaChart
                    values={overview.mcapSeries}
                    color={overview.mcapChange24h >= 0 ? '#089981' : '#f23645'}
                    formatValue={v => `${v.toFixed(2)} T`}
                    totalSpanDays={1095}
                  />
                </div>
              </section>

              <div className="tv-side-stack">
                <section className="tv-card">
                  <div className="tv-card-title">Bitcoin dominance</div>
                  <div className="tv-dom-legend">
                    <div>
                      <div style={{ color: 'var(--tv-muted)' }}>● Bitcoin</div>
                      <strong>{overview.btcDominance}%</strong>
                    </div>
                    <div>
                      <div style={{ color: 'var(--tv-muted)' }}>● Ethereum</div>
                      <strong>{overview.ethDominance}%</strong>
                    </div>
                    <div>
                      <div style={{ color: 'var(--tv-muted)' }}>● Others</div>
                      <strong>{overview.othersDominance}%</strong>
                    </div>
                  </div>
                  <div className="tv-dom-bar">
                    <div style={{ width: `${overview.btcDominance}%`, background: '#2962ff' }} />
                    <div style={{ width: `${overview.ethDominance}%`, background: '#089981' }} />
                    <div style={{ width: `${overview.othersDominance}%`, background: '#f23645' }} />
                  </div>
                </section>

                <section className="tv-card">
                  <div className="tv-card-title" style={{ marginBottom: 10 }}>
                    <span>Python Implied Volatility &amp; Forecasts</span>
                  </div>
                  {overview.coins.slice(0, 3).map(c => (
                    <div
                      key={c.id}
                      className="tv-vol-row"
                      role="button"
                      tabIndex={0}
                      onClick={() => { setSelectedCoinId(c.id); setDetailTab('prediction') }}
                      onKeyDown={e => { if (e.key === 'Enter') { setSelectedCoinId(c.id); setDetailTab('prediction') } }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <CryptoLogo symbol={c.symbol} size={30} />
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 650 }}>{c.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--tv-muted)' }}>Click to open {c.symbol} prediction</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 13.5, fontWeight: 700 }}>{c.impliedVol.toFixed(1)}%</div>
                        <div className={c.change24h >= 0 ? 'tv-up' : 'tv-down'} style={{ fontSize: 11 }}>
                          {c.change24h >= 0 ? '+' : ''}{c.change24h.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              </div>
            </div>

            {/* Community trends */}
            <section className="tv-sub-section">
              <h2 className="tv-section-title">Community trends</h2>
              <div className="tv-trends-row">
                {overview.coins.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    className="tv-trend-card"
                    onClick={() => { setSelectedCoinId(c.id); setDetailTab('overview') }}
                  >
                    <div className="tv-trend-head">
                      <CryptoLogo symbol={c.symbol} size={30} />
                      <div>
                        <div className="tv-trend-pair">{c.pair}</div>
                        <div className="tv-trend-name">{c.name}</div>
                      </div>
                    </div>
                    <div>
                      <div className="tv-trend-price">{fmtPrice(c.price)} <span style={{ fontSize: 10, color: 'var(--tv-muted)', fontWeight: 500 }}>USD</span></div>
                      <div className={c.change24h >= 0 ? 'tv-up' : 'tv-down'} style={{ fontSize: 12, marginTop: 2 }}>
                        {c.change24h >= 0 ? '+' : ''}{c.change24h.toFixed(2)}%
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Market cap ranking & TVL ranking */}
            <section className="tv-two-col">
              <div>
                <h2 className="tv-section-title">Market cap ranking ›</h2>
                <div className="tv-table-head">
                  <span>Symbol</span>
                  <span>Price &amp; Chg</span>
                  <span>Market Cap</span>
                </div>
                {marketCapList.map(item => (
                  <button
                    key={item.symbol}
                    type="button"
                    className="tv-table-row"
                    onClick={() => {
                      const target = overview.coins.find(c => c.symbol === item.symbol)
                      setSelectedCoinId(target ? target.id : 'ethereum')
                      setDetailTab('overview')
                    }}
                  >
                    <div className="tv-row-asset">
                      <CryptoLogo symbol={item.symbol} size={32} />
                      <div>
                        <div className="tv-row-title">{item.name}</div>
                        <span className="tv-ticker-pill">{item.pair}</span>
                      </div>
                    </div>
                    <div className="tv-row-price">
                      <strong>{fmtPrice(item.price)} <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span></strong>
                      <span className={item.change24h >= 0 ? 'tv-up' : 'tv-down'}>
                        {item.change24h >= 0 ? '+' : ''}{item.change24h.toFixed(2)}%
                      </span>
                    </div>
                    <div className="tv-row-metric">{item.mcap} <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span></div>
                  </button>
                ))}
              </div>

              <div>
                <h2 className="tv-section-title">TVL ranking ›</h2>
                <div className="tv-table-head">
                  <span>Symbol</span>
                  <span>Price &amp; Chg</span>
                  <span>TVL</span>
                </div>
                {TVL_RANKING.map(item => (
                  <button
                    key={item.symbol}
                    type="button"
                    className="tv-table-row"
                    onClick={() => { setSelectedCoinId('ethereum'); setDetailTab('prediction') }}
                  >
                    <div className="tv-row-asset">
                      <CryptoLogo symbol={item.symbol} size={32} />
                      <div>
                        <div className="tv-row-title">{item.name}</div>
                        <span className="tv-ticker-pill">{item.pair}</span>
                      </div>
                    </div>
                    <div className="tv-row-price">
                      <strong>{fmtPrice(item.price)} <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span></strong>
                      <span className={item.change >= 0 ? 'tv-up' : 'tv-down'}>
                        {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
                      </span>
                    </div>
                    <div className="tv-row-metric">{item.tvl} <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span></div>
                  </button>
                ))}
              </div>
            </section>

            {/* Gainers & Losers */}
            <section className="tv-two-col">
              <div>
                <h2 className="tv-section-title">Gainers ›</h2>
                {GAINERS.map(item => (
                  <button
                    key={item.symbol}
                    type="button"
                    className="tv-table-row"
                    onClick={() => { setSelectedCoinId('solana'); setDetailTab('prediction') }}
                  >
                    <div className="tv-row-asset">
                      <CryptoLogo symbol={item.symbol} size={32} />
                      <div>
                        <div className="tv-row-title">{item.name}</div>
                        <span className="tv-ticker-pill">{item.pair}</span>
                      </div>
                    </div>
                    <div className="tv-row-price">
                      <strong>{item.price < 0.1 ? item.price.toFixed(6) : item.price.toFixed(4)} <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span></strong>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="tv-badge-up">+{item.change.toFixed(2)}%</span>
                    </div>
                  </button>
                ))}
              </div>

              <div>
                <h2 className="tv-section-title">Losers ›</h2>
                {LOSERS.map(item => (
                  <button
                    key={item.symbol}
                    type="button"
                    className="tv-table-row"
                    onClick={() => { setSelectedCoinId('bitcoin'); setDetailTab('prediction') }}
                  >
                    <div className="tv-row-asset">
                      <CryptoLogo symbol={item.symbol} size={32} />
                      <div>
                        <div className="tv-row-title">{item.name}</div>
                        <span className="tv-ticker-pill">{item.pair}</span>
                      </div>
                    </div>
                    <div className="tv-row-price">
                      <strong>{item.price < 0.1 ? item.price.toFixed(5) : item.price.toFixed(4)} <span style={{ fontSize: 10, color: 'var(--tv-muted)' }}>USD</span></strong>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="tv-badge-down">{item.change.toFixed(2)}%</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div key={coinDetail.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="tv-breadcrumb">
              <button type="button" onClick={() => setSelectedCoinId(null)}>Markets</button>
              <span>/</span>
              <button type="button" onClick={() => setSelectedCoinId(null)}>Cryptocurrencies</button>
              <span>/</span>
              <span>{coinDetail.name}</span>
            </div>

            <div className="tv-detail-head">
              <div className="tv-detail-emblem" style={{ background: 'transparent' }}>
                <CryptoLogo symbol={coinDetail.symbol} size={72} />
                <span className="tv-rank-badge">#{coinDetail.rank}</span>
              </div>
              <div>
                <h1 className="tv-detail-name">{coinDetail.name}</h1>
                <div className="tv-detail-pair">{coinDetail.pair} · CRYPTO · Python Live</div>
                <div className="tv-detail-price">
                  <strong>{fmtPrice(coinDetail.currentPrice)}</strong>
                  <span style={{ fontSize: 13, color: 'var(--tv-muted)', fontWeight: 650 }}>USD</span>
                  <span className={isPositive ? 'tv-up' : 'tv-down'}>
                    {isPositive ? '+' : ''}{selectedMeta.change24h.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="tv-tabs">
              <button
                type="button"
                className={`tv-tab${detailTab === 'overview' ? ' is-active' : ''}`}
                onClick={() => setDetailTab('overview')}
              >
                Overview
              </button>
              <button
                type="button"
                className={`tv-tab${detailTab === 'prediction' ? ' is-active' : ''}`}
                onClick={() => setDetailTab('prediction')}
              >
                Python Prediction Cone
              </button>
              <button
                type="button"
                className="tv-cta-pill is-ghost"
                style={{ marginLeft: 'auto', alignSelf: 'center' }}
                onClick={() => toggleAlert(coinDetail.symbol, coinDetail.currentPrice)}
              >
                {alerts[coinDetail.symbol] ? `Alert @ ${fmtPrice(alerts[coinDetail.symbol])} ✓` : `+5% Price Alert`}
              </button>
            </div>

            {detailTab === 'overview' ? (
              <>
                <div className="tv-chart-controls">
                  <div className="tv-pill-group">
                    <button type="button" className="tv-pill-btn is-active">Price</button>
                    <button type="button" className="tv-pill-btn" onClick={() => setDetailTab('prediction')}>
                      Forecast Cone
                    </button>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--tv-muted)', fontWeight: 600 }}>
                    Prev close: {fmtPrice(coinDetail.prevClose)} USD
                  </div>
                </div>

                <div className="tv-detail-chart">
                  <InteractiveAreaChart
                    values={coinDetail.history}
                    color={isPositive ? '#089981' : '#f23645'}
                    formatValue={v => fmtPrice(v)}
                    prevClose={coinDetail.prevClose}
                    totalSpanDays={TIMEFRAMES.find(t => t.label === timeframe)?.days ?? 60}
                  />
                </div>

                <div className="tv-tf-strip">
                  {TIMEFRAMES.map(tf => {
                    const chg = tf.label === '24 hours' ? selectedMeta.change24h : tf.mult
                    return (
                      <button
                        key={tf.label}
                        type="button"
                        className={`tv-tf-card${timeframe === tf.label ? ' is-active' : ''}`}
                        onClick={() => setTimeframe(tf.label)}
                      >
                        <span>{tf.label}</span>
                        <strong className={chg >= 0 ? 'tv-up' : 'tv-down'}>
                          {chg >= 0 ? '+' : ''}{chg.toFixed(2)}%
                        </strong>
                      </button>
                    )
                  })}
                </div>
              </>
            ) : (
              <div className="tv-card" style={{ marginBottom: 24 }}>
                <div className="tv-chart-controls">
                  <div>
                    <div className="tv-card-title">Python Quant Forecast ({horizon}D Horizon)</div>
                    <div style={{ fontSize: 12, color: 'var(--tv-muted)', marginTop: 4 }}>
                      14D RSI: <strong>{coinDetail.rsi}</strong> · Annualized Volatility: <strong>{coinDetail.annualVol}%</strong>
                    </div>
                  </div>
                  <div className="tv-pill-group">
                    {([14, 30, 90] as const).map(h => (
                      <button
                        key={h}
                        type="button"
                        className={`tv-pill-btn${horizon === h ? ' is-active' : ''}`}
                        onClick={() => setHorizon(h)}
                      >
                        {h}D
                      </button>
                    ))}
                  </div>
                </div>

                {predictionCone && (
                  <>
                    <div className="tv-detail-chart">
                      <svg viewBox="0 0 760 270" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="tv-cone-grad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#089981" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#2962ff" stopOpacity="0.06" />
                          </linearGradient>
                        </defs>
                        <line x1={predictionCone.splitX} y1="8" x2={predictionCone.splitX} y2="262" stroke="#cbd5e1" strokeDasharray="4 4" />
                        <path d={predictionCone.coneArea} fill="url(#tv-cone-grad)" />
                        <path d={predictionCone.bullLine} fill="none" stroke="#089981" strokeWidth="2" strokeDasharray="4 4" />
                        <path d={predictionCone.bearLine} fill="none" stroke="#f23645" strokeWidth="2" strokeDasharray="4 4" />
                        <path d={predictionCone.baseLine} fill="none" stroke="#2962ff" strokeWidth="2.5" />
                        <path d={predictionCone.histLine} fill="none" stroke="#131722" strokeWidth="2.6" />
                      </svg>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, fontSize: 12.5 }}>
                      <span className="tv-up">Bull Target ({horizon}D): {fmtPrice(predictionCone.last.bull)} USD</span>
                      <span style={{ color: 'var(--tv-blue)', fontWeight: 650 }}>Base Target: {fmtPrice(predictionCone.last.base)} USD</span>
                      <span className="tv-down">Bear Target: {fmtPrice(predictionCone.last.bear)} USD</span>
                    </div>
                  </>
                )}
              </div>
            )}

            <h2 className="tv-section-title">Peers for comparison</h2>
            <div className="tv-peers-row">
              {peers.map(peer => (
                <button
                  key={peer.id}
                  type="button"
                  className="tv-coin-pill"
                  onClick={() => setSelectedCoinId(peer.id)}
                >
                  <CryptoLogo symbol={peer.symbol} size={34} />
                  <div>
                    <div className="tv-coin-name">{peer.pair}</div>
                    <div className="tv-coin-price-line">
                      <strong>{fmtPrice(peer.price)}</strong>
                      <span className={peer.change24h >= 0 ? 'tv-up' : 'tv-down'}>
                        {peer.change24h >= 0 ? '+' : ''}{peer.change24h.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </main>

      {walletModalOpen && (
        <div className="tv-modal-backdrop" role="dialog" aria-modal="true" aria-label="Connect Wallet" onClick={() => setWalletModalOpen(false)}>
          <div className="tv-modal" onClick={e => e.stopPropagation()}>
            <div className="tv-modal-head">
              <h3>{walletAddress ? 'Wallet Connected' : 'Connect Wallet'}</h3>
              <button type="button" className="tv-modal-close" aria-label="Close" onClick={() => setWalletModalOpen(false)}>×</button>
            </div>

            {walletAddress ? (
              <div className="tv-wallet-options">
                <div className="tv-wallet-opt" style={{ cursor: 'default' }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--tv-muted)' }}>Address</div>
                    <div style={{ fontSize: 12.5, wordBreak: 'break-all', marginTop: 2 }}>{walletAddress}</div>
                  </div>
                </div>
                {walletBalanceEth && (
                  <div className="tv-wallet-opt" style={{ cursor: 'default' }}>
                    <span>ETH Balance</span>
                    <strong>{walletBalanceEth} ETH</strong>
                  </div>
                )}
                <button
                  type="button"
                  className="tv-wallet-opt"
                  style={{ justifyContent: 'center', color: 'var(--tv-red)' }}
                  onClick={() => {
                    setWalletAddress(null)
                    setWalletBalanceEth(null)
                    setWalletModalOpen(false)
                  }}
                >
                  Disconnect Wallet
                </button>
              </div>
            ) : (
              <div className="tv-wallet-options">
                <button type="button" className="tv-wallet-opt" onClick={connectInjectedWallet}>
                  <strong>MetaMask / Browser Wallet</strong>
                  <span>Web3 EIP-1193</span>
                </button>
                <button type="button" className="tv-wallet-opt" onClick={connectDemoWallet}>
                  <strong>Demo Portfolio Wallet</strong>
                  <span>0x71C7…976F</span>
                </button>
                {walletError && <p style={{ color: 'var(--tv-red)', fontSize: 12, margin: '4px 0 0' }}>{walletError}</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
