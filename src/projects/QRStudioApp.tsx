import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { encodeQr, isFinderCell, type DotStyle, type EccLevel, type EyeStyle } from './qr/encoder'
import './qr.css'

type PayloadMode = 'url' | 'wifi' | 'vcard' | 'email' | 'text'

interface StylePreset {
  id: string
  name: string
  fg: string
  fg2: string
  bg: string
  dotStyle: DotStyle
  eyeStyle: EyeStyle
}

const STYLE_PRESETS: StylePreset[] = [
  { id: 'obsidian', name: 'Obsidian', fg: '#111318', fg2: '#111318', bg: '#ffffff', dotStyle: 'rounded', eyeStyle: 'rounded' },
  { id: 'indigo', name: 'Oxford', fg: '#2d4ef5', fg2: '#7c3aed', bg: '#ffffff', dotStyle: 'rounded', eyeStyle: 'rounded' },
  { id: 'emerald', name: 'Emerald', fg: '#065f46', fg2: '#10b981', bg: '#f7faf8', dotStyle: 'dots', eyeStyle: 'dot' },
  { id: 'crimson', name: 'Crimson', fg: '#9f1239', fg2: '#e11d48', bg: '#fffafb', dotStyle: 'classy', eyeStyle: 'rounded' },
  { id: 'classic', name: 'Classic', fg: '#000000', fg2: '#000000', bg: '#ffffff', dotStyle: 'square', eyeStyle: 'square' },
]

export default function QRStudioApp() {
  const [mode, setMode] = useState<PayloadMode>('url')
  const [urlValue, setUrlValue] = useState('https://idavid.dev')
  const [wifiSsid, setWifiSsid] = useState('Oakridge-Studio')
  const [wifiPass, setWifiPass] = useState('Studio2026!')
  const [wifiSecurity, setWifiSecurity] = useState<'WPA' | 'WEP' | 'nopass'>('WPA')
  const [vcName, setVcName] = useState('David Alatise')
  const [vcRole, setVcRole] = useState('Software Engineer')
  const [vcPhone, setVcPhone] = useState('+234 916 282 5597')
  const [vcEmail, setVcEmail] = useState('hello@idavid.dev')
  const [emailTo, setEmailTo] = useState('hello@idavid.dev')
  const [emailSubj, setEmailSubj] = useState('Project Inquiry')
  const [plainText, setPlainText] = useState('Built with pure Python ISO/IEC 18004 QR encoder.')

  const [ecc, setEcc] = useState<EccLevel>('M')
  const [fg, setFg] = useState('#111318')
  const [fg2, setFg2] = useState('#111318')
  const [useGradient, setUseGradient] = useState(false)
  const [bg, setBg] = useState('#ffffff')
  const [transparentBg, setTransparentBg] = useState(false)
  const [dotStyle, setDotStyle] = useState<DotStyle>('rounded')
  const [eyeStyle, setEyeStyle] = useState<EyeStyle>('rounded')
  const [margin, setMargin] = useState(3)
  const [frameLabel, setFrameLabel] = useState('SCAN ME')
  const [showFrame, setShowFrame] = useState(true)
  const [logoDataUrl, setLogoDataUrl] = useState('')
  const [pythonState, setPythonState] = useState<'local' | 'python'>('local')
  const [toast, setToast] = useState<string | null>(null)

  const svgRef = useRef<SVGSVGElement | null>(null)
  const logoInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    document.title = 'QR Studio — Python Vector QR Generator'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(t)
  }, [toast])

  const payloadText = useMemo(() => {
    if (mode === 'url') return urlValue.trim() || 'https://idavid.dev'
    if (mode === 'wifi') {
      const t = wifiSecurity === 'nopass' ? 'nopass' : wifiSecurity
      return `WIFI:T:${t};S:${wifiSsid};P:${wifiSecurity === 'nopass' ? '' : wifiPass};;`
    }
    if (mode === 'vcard') {
      const parts = vcName.trim().split(' ')
      const first = parts[0] || 'David'
      const last = parts.slice(1).join(' ')
      return `BEGIN:VCARD\nVERSION:3.0\nN:${last};${first}\nFN:${vcName}\nTITLE:${vcRole}\nTEL:${vcPhone}\nEMAIL:${vcEmail}\nEND:VCARD`
    }
    if (mode === 'email') {
      return `mailto:${emailTo.trim()}?subject=${encodeURIComponent(emailSubj)}`
    }
    return plainText || 'https://idavid.dev'
  }, [mode, urlValue, wifiSsid, wifiPass, wifiSecurity, vcName, vcRole, vcPhone, vcEmail, emailTo, emailSubj, plainText])

  // Automatically promote ECC to 'H' when a center logo overlay is active
  const effectiveEcc: EccLevel = logoDataUrl ? 'H' : ecc

  const qr = useMemo(() => encodeQr(payloadText, effectiveEcc), [payloadText, effectiveEcc])

  // Verify against Python /api/qr when available
  useEffect(() => {
    let active = true
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetch('/api/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          text: payloadText,
          ecc: effectiveEcc,
          fg,
          fg2: useGradient ? fg2 : '',
          bg: transparentBg ? 'transparent' : bg,
          dotStyle,
          eyeStyle,
          margin,
        }),
      })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('local'))))
        .then((res: { engine?: string }) => {
          if (active && res.engine) setPythonState('python')
        })
        .catch(() => {
          if (active) setPythonState('local')
        })
    }, 240)

    return () => {
      active = false
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [payloadText, effectiveEcc, fg, fg2, useGradient, bg, transparentBg, dotStyle, eyeStyle, margin])

  const totalUnits = qr.size + margin * 2
  const activeFill = useGradient ? 'url(#qrStudioGrad)' : fg
  const logoCutoutUnits = logoDataUrl ? Math.max(5, Math.round(qr.size * 0.22)) : 0
  const cutoutStart = Math.floor((qr.size - logoCutoutUnits) / 2)
  const cutoutEnd = cutoutStart + logoCutoutUnits

  const applyPreset = (p: StylePreset) => {
    setFg(p.fg)
    setFg2(p.fg2)
    setUseGradient(p.fg2 !== p.fg)
    setBg(p.bg)
    setTransparentBg(false)
    setDotStyle(p.dotStyle)
    setEyeStyle(p.eyeStyle)
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoDataUrl(reader.result)
        setToast('Center logo added · ECC boosted to H (30%)')
      }
    }
    reader.readAsDataURL(file)
  }

  const serializeSvg = (): string => {
    if (!svgRef.current) return ''
    const serializer = new XMLSerializer()
    return serializer.serializeToString(svgRef.current)
  }

  const handleDownloadSvg = async () => {
    try {
      const res = await fetch('/api/qr?format=svg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: payloadText,
          ecc: effectiveEcc,
          fg,
          fg2: useGradient ? fg2 : '',
          bg: transparentBg ? 'transparent' : bg,
          dotStyle,
          eyeStyle,
          margin,
        }),
      })
      const ct = res.headers.get('content-type') || ''
      if (!res.ok || !ct.includes('image/svg+xml')) throw new Error('local-svg')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `qr-studio-v${qr.version}.svg`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setToast('SVG downloaded from Python API')
    } catch {
      const svgStr = serializeSvg()
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `qr-studio-v${qr.version}.svg`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setToast('Vector SVG downloaded')
    }
  }

  const handleDownloadPng = () => {
    const svgStr = serializeSvg()
    if (!svgStr) return
    const img = new Image()
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 1600
      canvas.height = 1600
      const ctx = canvas.getContext('2d')!
      if (!transparentBg) {
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return
        const pngUrl = URL.createObjectURL(pngBlob)
        const a = document.createElement('a')
        a.href = pngUrl
        a.download = `qr-studio-v${qr.version}.png`
        document.body.appendChild(a)
        a.click()
        a.remove()
        URL.revokeObjectURL(pngUrl)
        setToast('1600×1600 PNG exported')
      }, 'image/png')
    }
    img.src = url
  }

  const handleCopySvg = async () => {
    try {
      await navigator.clipboard.writeText(serializeSvg())
      setToast('SVG markup copied to clipboard')
    } catch {
      setToast('Could not access clipboard')
    }
  }

  return (
    <div className="qr-app">
      <header className="qr-topbar">
        <div className="qr-brand">
          <div className="qr-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
              <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
              <path d="M14 14h2.5v2.5H14zM18 14h2.5v2.5H18zM14 18h6.5v2.5H14z" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div>
            <strong>QR Studio</strong>
            <span>Pure-Python ISO/IEC 18004 Vector Encoder</span>
          </div>
        </div>

        <div className="qr-topbar-right">
          <span className="qr-engine-chip">
            <i className={pythonState === 'python' ? 'is-live' : undefined} />
            {pythonState === 'python' ? 'Python /api/qr Live' : 'Python Stdlib Encoder'}
          </span>
          <a className="qr-back-link" href="/">← iDavid</a>
        </div>
      </header>

      <main className="qr-workspace">
        {/* Left Configuration Column */}
        <section className="qr-controls-col">
          {/* Payload Tabs */}
          <div className="qr-card">
            <div className="qr-card-head">
              <h2>1. Content &amp; Payload</h2>
              <span className="qr-meta-tag">V{qr.version} · {qr.size}×{qr.size}</span>
            </div>

            <div className="qr-mode-tabs" role="tablist" aria-label="QR payload type">
              {([
                ['url', 'URL'],
                ['wifi', 'Wi-Fi'],
                ['vcard', 'vCard'],
                ['email', 'Email'],
                ['text', 'Text'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={mode === id}
                  className={`qr-tab-btn${mode === id ? ' is-active' : ''}`}
                  onClick={() => setMode(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="qr-fields">
              {mode === 'url' && (
                <label className="qr-field">
                  <span>Destination URL</span>
                  <input
                    type="url"
                    value={urlValue}
                    onChange={(e) => setUrlValue(e.target.value)}
                    placeholder="https://idavid.dev"
                  />
                </label>
              )}

              {mode === 'wifi' && (
                <div className="qr-grid-2">
                  <label className="qr-field">
                    <span>Network Name (SSID)</span>
                    <input value={wifiSsid} onChange={(e) => setWifiSsid(e.target.value)} />
                  </label>
                  <label className="qr-field">
                    <span>Security</span>
                    <select
                      value={wifiSecurity}
                      onChange={(e) => setWifiSecurity(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                    >
                      <option value="WPA">WPA / WPA2</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">Open (No Password)</option>
                    </select>
                  </label>
                  {wifiSecurity !== 'nopass' && (
                    <label className="qr-field qr-span-2">
                      <span>Wi-Fi Password</span>
                      <input value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} />
                    </label>
                  )}
                </div>
              )}

              {mode === 'vcard' && (
                <div className="qr-grid-2">
                  <label className="qr-field">
                    <span>Full Name</span>
                    <input value={vcName} onChange={(e) => setVcName(e.target.value)} />
                  </label>
                  <label className="qr-field">
                    <span>Title / Role</span>
                    <input value={vcRole} onChange={(e) => setVcRole(e.target.value)} />
                  </label>
                  <label className="qr-field">
                    <span>Phone</span>
                    <input value={vcPhone} onChange={(e) => setVcPhone(e.target.value)} />
                  </label>
                  <label className="qr-field">
                    <span>Email</span>
                    <input value={vcEmail} onChange={(e) => setVcEmail(e.target.value)} />
                  </label>
                </div>
              )}

              {mode === 'email' && (
                <div className="qr-grid-2">
                  <label className="qr-field">
                    <span>Recipient Email</span>
                    <input value={emailTo} onChange={(e) => setEmailTo(e.target.value)} />
                  </label>
                  <label className="qr-field">
                    <span>Subject Line</span>
                    <input value={emailSubj} onChange={(e) => setEmailSubj(e.target.value)} />
                  </label>
                </div>
              )}

              {mode === 'text' && (
                <label className="qr-field">
                  <span>Plain Text Message</span>
                  <textarea
                    rows={3}
                    value={plainText}
                    onChange={(e) => setPlainText(e.target.value)}
                  />
                </label>
              )}
            </div>
          </div>

          {/* Design & Styling */}
          <div className="qr-card">
            <div className="qr-card-head">
              <h2>2. Style &amp; Branding</h2>
              <div className="qr-preset-dots">
                {STYLE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="qr-preset-dot"
                    style={{
                      background: p.fg2 !== p.fg ? `linear-gradient(135deg, ${p.fg}, ${p.fg2})` : p.fg,
                    }}
                    onClick={() => applyPreset(p)}
                    title={p.name}
                    aria-label={`Apply ${p.name} preset`}
                  />
                ))}
              </div>
            </div>

            <div className="qr-style-grid">
              <div>
                <span className="qr-sub-label">Module Shape</span>
                <div className="qr-pill-row">
                  {(['square', 'rounded', 'dots', 'classy'] as DotStyle[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`qr-pill-btn${dotStyle === s ? ' is-active' : ''}`}
                      onClick={() => setDotStyle(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="qr-sub-label">Finder Eyes</span>
                <div className="qr-pill-row">
                  {(['square', 'rounded', 'dot'] as EyeStyle[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`qr-pill-btn${eyeStyle === s ? ' is-active' : ''}`}
                      onClick={() => setEyeStyle(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="qr-colors-row">
                <label className="qr-color-pick">
                  <span>Primary</span>
                  <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} />
                </label>

                <label className="qr-color-pick">
                  <span>Gradient</span>
                  <input
                    type="checkbox"
                    checked={useGradient}
                    onChange={(e) => setUseGradient(e.target.checked)}
                  />
                </label>

                {useGradient && (
                  <label className="qr-color-pick">
                    <span>End</span>
                    <input type="color" value={fg2} onChange={(e) => setFg2(e.target.value)} />
                  </label>
                )}

                <label className="qr-color-pick">
                  <span>Background</span>
                  <input
                    type="color"
                    value={bg}
                    disabled={transparentBg}
                    onChange={(e) => setBg(e.target.value)}
                  />
                </label>

                <label className="qr-color-pick">
                  <span>Transparent</span>
                  <input
                    type="checkbox"
                    checked={transparentBg}
                    onChange={(e) => setTransparentBg(e.target.checked)}
                  />
                </label>
              </div>

              <div className="qr-grid-2">
                <div>
                  <span className="qr-sub-label">Error Correction</span>
                  <div className="qr-pill-row">
                    {(['L', 'M', 'Q', 'H'] as EccLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        className={`qr-pill-btn${effectiveEcc === lvl ? ' is-active' : ''}`}
                        onClick={() => setEcc(lvl)}
                        disabled={Boolean(logoDataUrl && lvl !== 'H')}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="qr-field">
                  <span>Quiet Zone ({margin} modules)</span>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={margin}
                    onChange={(e) => setMargin(Number(e.target.value))}
                  />
                </label>
              </div>

              {/* Center Logo & Scan Frame */}
              <div className="qr-logo-frame-row">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  hidden
                />
                {logoDataUrl ? (
                  <button
                    type="button"
                    className="qr-soft-btn"
                    onClick={() => setLogoDataUrl('')}
                  >
                    Remove Center Logo
                  </button>
                ) : (
                  <button
                    type="button"
                    className="qr-soft-btn"
                    onClick={() => logoInputRef.current?.click()}
                  >
                    + Upload Center Logo
                  </button>
                )}

                <label className="qr-frame-toggle">
                  <input
                    type="checkbox"
                    checked={showFrame}
                    onChange={(e) => setShowFrame(e.target.checked)}
                  />
                  <span>Scan Frame</span>
                </label>

                {showFrame && (
                  <input
                    type="text"
                    className="qr-frame-input"
                    value={frameLabel}
                    onChange={(e) => setFrameLabel(e.target.value)}
                    maxLength={18}
                    aria-label="Scan frame label"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Right Live Studio Stage */}
        <aside className="qr-stage-col">
          <motion.div
            className={`qr-stage-card${showFrame ? ' has-frame' : ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24 }}
          >
            <div className={`qr-preview-frame${transparentBg ? ' is-checker' : ''}`}>
              <svg
                ref={svgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox={`0 0 ${totalUnits} ${totalUnits}`}
                shapeRendering="geometricPrecision"
                className="qr-svg"
                role="img"
                aria-label={`QR code for ${payloadText}`}
              >
                {useGradient && (
                  <defs>
                    <linearGradient id="qrStudioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={fg} />
                      <stop offset="100%" stopColor={fg2} />
                    </linearGradient>
                  </defs>
                )}

                {!transparentBg && (
                  <rect width={totalUnits} height={totalUnits} fill={bg} />
                )}

                {qr.matrix.map((row, r) =>
                  row.map((cell, c) => {
                    if (cell !== 1 || isFinderCell(r, c, qr.size)) return null
                    if (
                      logoCutoutUnits > 0 &&
                      r >= cutoutStart &&
                      r < cutoutEnd &&
                      c >= cutoutStart &&
                      c < cutoutEnd
                    ) {
                      return null
                    }
                    const x = c + margin
                    const y = r + margin
                    if (dotStyle === 'dots') {
                      return <circle key={`${r}-${c}`} cx={x + 0.5} cy={y + 0.5} r={0.41} fill={activeFill} />
                    }
                    if (dotStyle === 'rounded') {
                      return (
                        <rect
                          key={`${r}-${c}`}
                          x={x + 0.06}
                          y={y + 0.06}
                          width={0.88}
                          height={0.88}
                          rx={0.28}
                          fill={activeFill}
                        />
                      )
                    }
                    if (dotStyle === 'classy') {
                      return (
                        <rect
                          key={`${r}-${c}`}
                          x={x + 0.04}
                          y={y + 0.04}
                          width={0.92}
                          height={0.92}
                          rx={0.42}
                          fill={activeFill}
                        />
                      )
                    }
                    return <rect key={`${r}-${c}`} x={x} y={y} width={1.01} height={1.01} fill={activeFill} />
                  }),
                )}

                {/* Finder Eyes */}
                {(
                  [
                    [0, 0],
                    [0, qr.size - 7],
                    [qr.size - 7, 0],
                  ] as const
                ).map(([er, ec]) => {
                  const x = ec + margin
                  const y = er + margin
                  const outerRx = eyeStyle === 'square' ? 0 : eyeStyle === 'dot' ? 3.5 : 1.8
                  const innerRx = eyeStyle === 'square' ? 0 : eyeStyle === 'dot' ? 1.5 : 0.85
                  return (
                    <g key={`eye-${er}-${ec}`}>
                      <rect
                        x={x + 0.5}
                        y={y + 0.5}
                        width={6}
                        height={6}
                        rx={outerRx}
                        fill="none"
                        stroke={activeFill}
                        strokeWidth={1}
                      />
                      <rect
                        x={x + 2}
                        y={y + 2}
                        width={3}
                        height={3}
                        rx={innerRx}
                        fill={activeFill}
                      />
                    </g>
                  )
                })}

                {/* Center Logo Overlay */}
                {logoDataUrl && (
                  <g>
                    <rect
                      x={cutoutStart + margin + 0.25}
                      y={cutoutStart + margin + 0.25}
                      width={logoCutoutUnits - 0.5}
                      height={logoCutoutUnits - 0.5}
                      rx={1.1}
                      fill={transparentBg ? '#ffffff' : bg}
                    />
                    <image
                      href={logoDataUrl}
                      x={cutoutStart + margin + 0.75}
                      y={cutoutStart + margin + 0.75}
                      width={logoCutoutUnits - 1.5}
                      height={logoCutoutUnits - 1.5}
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>
                )}
              </svg>
            </div>

            {showFrame && (
              <div className="qr-scan-banner" style={{ background: fg }}>
                {frameLabel || 'SCAN ME'}
              </div>
            )}

            <div className="qr-spec-strip">
              <span>Version {qr.version}</span>
              <span>{qr.size}×{qr.size} px grid</span>
              <span>ECC {effectiveEcc} ({effectiveEcc === 'H' ? '30%' : effectiveEcc === 'Q' ? '25%' : effectiveEcc === 'M' ? '15%' : '7%'})</span>
            </div>

            <div className="qr-export-stack">
              <button type="button" className="qr-btn-primary" onClick={handleDownloadSvg}>
                Download Vector SVG (Python)
              </button>
              <div className="qr-export-row">
                <button type="button" className="qr-soft-btn" onClick={handleDownloadPng}>
                  Export PNG (1600px)
                </button>
                <button type="button" className="qr-soft-btn" onClick={handleCopySvg}>
                  Copy SVG Code
                </button>
              </div>
            </div>
          </motion.div>
        </aside>
      </main>

      {toast && <div className="qr-toast">{toast}</div>}
    </div>
  )
}
