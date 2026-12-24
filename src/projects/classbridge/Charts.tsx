import { useMemo, useState } from 'react'
import type { MonthlyAttendance, SubjectResult, TrajectoryPoint } from './data'

function smoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i]
    const next = points[i + 1]
    const cpX = (curr.x + next.x) / 2
    d += ` C ${cpX.toFixed(1)} ${curr.y.toFixed(1)}, ${cpX.toFixed(1)} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`
  }
  return d
}

export function MiniSparkline({
  values,
  color = '#2D4EF5',
  id = 'gpa-spark',
}: {
  values: number[]
  color?: string
  id?: string
}) {
  const width = 92
  const height = 34
  const pad = 3
  const min = Math.min(...values) - 0.8
  const max = Math.max(...values) + 0.8
  const pts = values.map((v, i) => ({
    x: pad + (i / Math.max(1, values.length - 1)) * (width - pad * 2),
    y: height - pad - ((v - min) / Math.max(1, max - min)) * (height - pad * 2),
  }))
  const line = smoothPath(pts)
  const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${height} L ${pts[0].x.toFixed(1)} ${height} Z`
  const last = pts[pts.length - 1]

  return (
    <svg className="cb-sparkline" viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.26" />
          <stop offset="100%" stopColor={color} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx={last.x} cy={last.y} r="3" fill={color} />
    </svg>
  )
}

export function MiniBarStrip({ subjects }: { subjects: SubjectResult[] }) {
  return (
    <div className="cb-mini-bars" aria-hidden="true">
      {subjects.map((sub) => {
        const h = Math.max(24, Math.min(100, (sub.total - 50) * 2))
        return (
          <div key={sub.code} className="cb-mini-bar-col" title={`${sub.shortName}: ${sub.total}%`}>
            <span
              className="cb-mini-bar-fill"
              style={{
                height: `${h}%`,
                background: sub.total >= 85 ? '#0E9F6E' : sub.total >= 75 ? '#2D4EF5' : '#D97706',
              }}
            />
          </div>
        )
      })}
    </div>
  )
}

export function CircularProgressRing({
  percent,
  size = 54,
  stroke = 5,
  color = '#0E9F6E',
  label,
  sublabel,
}: {
  percent: number
  size?: number
  stroke?: number
  color?: string
  label?: string
  sublabel?: string
}) {
  const clamped = Math.max(0, Math.min(100, percent))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - clamped / 100)

  return (
    <div className="cb-ring" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--cb-track)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      {(label || sublabel) && (
        <div className="cb-ring-center">
          {label && <span className="cb-ring-label">{label}</span>}
          {sublabel && <span className="cb-ring-sub">{sublabel}</span>}
        </div>
      )}
    </div>
  )
}

export function PerformanceAreaChart({
  trajectory,
  subjects,
  mode,
}: {
  trajectory: TrajectoryPoint[]
  subjects: SubjectResult[]
  mode: 'trend' | 'subject'
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(trajectory.length - 1)

  const layout = useMemo(() => {
    const w = 640
    const h = 238
    const padL = 38
    const padR = 16
    const padT = 18
    const padB = 34
    const innerW = w - padL - padR
    const innerH = h - padT - padB

    const allVals = trajectory.flatMap((t) => [t.student, t.median])
    const min = Math.floor(Math.min(...allVals) / 5) * 5 - 2
    const max = Math.ceil(Math.max(...allVals) / 5) * 5 + 2
    const ticks = [min, Math.round((min + max) / 2), max]

    const toY = (v: number) => padT + innerH - ((v - min) / Math.max(1, max - min)) * innerH
    const toX = (i: number) => padL + (i / Math.max(1, trajectory.length - 1)) * innerW

    const studentPts = trajectory.map((t, i) => ({ x: toX(i), y: toY(t.student), data: t }))
    const medianPts = trajectory.map((t, i) => ({ x: toX(i), y: toY(t.median), data: t }))
    const studentPath = smoothPath(studentPts)
    const medianPath = smoothPath(medianPts)
    const areaPath = `${studentPath} L ${studentPts[studentPts.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${studentPts[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`

    return { w, h, padL, padR, padT, padB, innerW, innerH, ticks, toY, studentPts, medianPts, studentPath, medianPath, areaPath }
  }, [trajectory])

  if (mode === 'subject') {
    const sorted = [...subjects].sort((a, b) => b.total - a.total)
    return (
      <div className="cb-subject-bars-chart">
        {sorted.map((sub) => {
          const diff = Number((sub.total - sub.classAvg).toFixed(1))
          return (
            <div className="cb-subj-comp-row" key={sub.code}>
              <div className="cb-subj-comp-label">
                <span className="cb-dot" style={{ background: sub.color }} />
                <span>{sub.name}</span>
              </div>
              <div className="cb-subj-comp-track">
                <div
                  className="cb-subj-comp-fill"
                  style={{ width: `${sub.total}%`, background: sub.color }}
                />
                <div
                  className="cb-subj-comp-median"
                  style={{ left: `${sub.classAvg}%` }}
                  title={`Class median: ${sub.classAvg}%`}
                />
              </div>
              <div className="cb-subj-comp-meta">
                <strong>{sub.total}%</strong>
                <span className={diff >= 0 ? 'is-pos' : 'is-neg'}>
                  {diff >= 0 ? `+${diff}` : diff}
                </span>
              </div>
            </div>
          )
        })}
        <div className="cb-comp-legend">
          <span><i className="cb-legend-line" /> Vertical marker indicates cohort average</span>
        </div>
      </div>
    )
  }

  const safeIdx = Math.min(hoveredIdx, layout.studentPts.length - 1)
  const active = layout.studentPts[safeIdx]
  const activeMedian = layout.medianPts[safeIdx]
  const delta = (active.data.student - active.data.median).toFixed(1)
  const tooltipLeftPct = (active.x / layout.w) * 100
  const alignLeftOfPoint = tooltipLeftPct > 68
  const alignRightOfPoint = tooltipLeftPct < 30

  return (
    <div className="cb-area-chart-wrap">
      <div
        className="cb-chart-tooltip"
        style={{
          left: alignLeftOfPoint ? undefined : alignRightOfPoint ? '46px' : `${tooltipLeftPct + 2}%`,
          right: alignLeftOfPoint ? `${Math.max(10, 100 - tooltipLeftPct + 3)}%` : undefined,
        }}
      >
        <div className="cb-tt-head">
          <span>{active.data.label}</span>
          {active.data.event && <em>{active.data.event}</em>}
        </div>
        <div className="cb-tt-row">
          <span className="cb-tt-key"><i style={{ background: '#2D4EF5' }} /> Tobi</span>
          <strong>{active.data.student.toFixed(1)}%</strong>
        </div>
        <div className="cb-tt-row">
          <span className="cb-tt-key"><i style={{ background: '#94A3B8' }} /> Median</span>
          <span>{active.data.median.toFixed(1)}%</span>
        </div>
        <div className="cb-tt-delta">+{delta} pts vs cohort</div>
      </div>

      <svg
        className="cb-area-svg"
        viewBox={`0 0 ${layout.w} ${layout.h}`}
        role="img"
        aria-label="Weekly academic performance trend compared to cohort median"
      >
        <defs>
          <linearGradient id="cbAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2D4EF5" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#2D4EF5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#2D4EF5" stopOpacity="0" />
          </linearGradient>
        </defs>

        {layout.ticks.map((tick) => {
          const y = layout.toY(tick)
          return (
            <g key={tick}>
              <line
                x1={layout.padL}
                y1={y}
                x2={layout.w - layout.padR}
                y2={y}
                stroke="var(--cb-grid)"
                strokeDasharray="3 4"
              />
              <text
                x={layout.padL - 8}
                y={y + 4}
                textAnchor="end"
                className="cb-axis-text"
              >
                {tick}
              </text>
            </g>
          )
        })}

        <line
          x1={active.x}
          y1={layout.padT}
          x2={active.x}
          y2={layout.padT + layout.innerH}
          stroke="var(--cb-accent)"
          strokeOpacity="0.28"
          strokeDasharray="3 3"
        />

        <path d={layout.areaPath} fill="url(#cbAreaGrad)" />
        <path
          d={layout.medianPath}
          fill="none"
          stroke="var(--cb-muted)"
          strokeWidth="1.7"
          strokeOpacity="0.55"
          strokeDasharray="5 5"
        />
        <path
          d={layout.studentPath}
          fill="none"
          stroke="#2D4EF5"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <circle
          cx={activeMedian.x}
          cy={activeMedian.y}
          r="3.5"
          fill="var(--cb-card)"
          stroke="var(--cb-muted)"
          strokeWidth="1.8"
        />
        <circle
          cx={active.x}
          cy={active.y}
          r="8"
          fill="#2D4EF5"
          fillOpacity="0.16"
        />
        <circle
          cx={active.x}
          cy={active.y}
          r="4.2"
          fill="#2D4EF5"
          stroke="var(--cb-card)"
          strokeWidth="2"
        />

        {layout.studentPts.map((pt, i) => {
          const hitW = layout.innerW / layout.studentPts.length
          return (
            <g key={pt.data.week}>
              <text
                x={pt.x}
                y={layout.h - 10}
                textAnchor="middle"
                className={`cb-axis-text${i === safeIdx ? ' is-active' : ''}`}
              >
                {pt.data.week}
              </text>
              <rect
                x={pt.x - hitW / 2}
                y={layout.padT}
                width={hitW}
                height={layout.innerH + 22}
                fill="transparent"
                style={{ cursor: 'crosshair' }}
                onMouseEnter={() => setHoveredIdx(i)}
                onClick={() => setHoveredIdx(i)}
              />
            </g>
          )
        })}
      </svg>

      <div className="cb-chart-legend-bar">
        <span><i className="is-solid" /> Tobi Adeyemi (rolling avg)</span>
        <span><i className="is-dashed" /> Cohort median (SS2 Sci)</span>
        <span className="cb-legend-milestones">Hover any week to inspect</span>
      </div>
    </div>
  )
}

export function MonthlyAttendanceChart({ data }: { data: MonthlyAttendance[] }) {
  return (
    <div className="cb-monthly-chart">
      {data.map((m) => {
        const total = m.present + m.late + m.excused + m.absent
        const pPct = (m.present / Math.max(1, total)) * 100
        const lPct = (m.late / Math.max(1, total)) * 100
        const ePct = (m.excused / Math.max(1, total)) * 100
        const aPct = (m.absent / Math.max(1, total)) * 100
        return (
          <div className="cb-month-col" key={m.month}>
            <span className="cb-month-pct">{Math.round(((m.present + m.excused) / total) * 100)}%</span>
            <div className="cb-month-stack" title={`${m.month}: ${m.present} Present, ${m.late} Late, ${m.excused} Excused, ${m.absent} Absent`}>
              {aPct > 0 && <span className="cb-seg-a" style={{ height: `${aPct}%` }} />}
              {ePct > 0 && <span className="cb-seg-e" style={{ height: `${ePct}%` }} />}
              {lPct > 0 && <span className="cb-seg-l" style={{ height: `${lPct}%` }} />}
              <span className="cb-seg-p" style={{ height: `${pPct}%` }} />
            </div>
            <span className="cb-month-lbl">{m.month}</span>
          </div>
        )
      })}
    </div>
  )
}
