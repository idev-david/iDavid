import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { LumaCategory, LumaEvent } from './data'
import type { LumaSubView } from './LumaAppViews'

const COVER_PRESETS = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=720&q=85',
  'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=720&q=85',
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=720&q=85',
  'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=720&q=85',
]

const PAGE_THEMES = [
  { id: 'minimal', name: 'Minimal', bgLight: '#eef1f4', bgDark: '#131517', preview: '#e8ecf2', accent: '#3b66b5', badge: '' },
  { id: 'quantum', name: 'Quantum', bgLight: '#ede9fe', bgDark: '#171324', preview: 'linear-gradient(135deg, #38bdf8, #c084fc, #f472b6)', accent: '#7c3aed', badge: '' },
  { id: 'ambient', name: 'Ambient', bgLight: '#18181b', bgDark: '#09090b', preview: 'radial-gradient(circle at 30% 40%, #312e81, #09090b 75%)', accent: '#6366f1', badge: '', forceDark: true },
  { id: 'texture', name: 'Texture', bgLight: '#f3e8ff', bgDark: '#1c1624', preview: 'linear-gradient(135deg, #fbcfe8 0%, #ddd6fe 50%, #bae6fd 100%)', accent: '#a855f7', badge: '' },
  { id: 'emoji', name: 'Emoji', bgLight: '#fce7f3', bgDark: '#23141d', preview: 'linear-gradient(135deg, #fbcfe8, #fde68a)', accent: '#ec4899', badge: '🥳' },
  { id: 'confetti', name: 'Confetti', bgLight: '#f5f3ff', bgDark: '#1a1229', preview: 'linear-gradient(135deg, #6d28d9, #a855f7)', accent: '#7c3aed', badge: '✦' },
  { id: 'pattern', name: 'Pattern', bgLight: '#e0e7ff', bgDark: '#12162b', preview: 'repeating-linear-gradient(45deg, #4338ca 0 4px, #6366f1 4px 8px)', accent: '#4f46e5', badge: '' },
  { id: 'playful', name: 'Playful', bgLight: '#ecfdf5', bgDark: '#0f1c18', preview: 'linear-gradient(135deg, #0f172a, #134e4a)', accent: '#10b981', badge: '👾' },
  { id: 'seasonal', name: 'Seasonal', bgLight: '#fef3c7', bgDark: '#1f160e', preview: 'linear-gradient(135deg, #b45309, #f59e0b)', accent: '#d97706', badge: '🍁' },
] as const

const COLOR_OPTIONS = [
  { name: 'Custom', hex: '#3b66b5' },
  { name: 'Slate', hex: '#5c6c7d' },
  { name: 'Violet', hex: '#7c3aed' },
  { name: 'Rose', hex: '#e11d48' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Amber', hex: '#d97706' },
] as const

const STYLE_OPTIONS = ['—', 'Soft', 'Bold'] as const

const FONT_OPTIONS = [
  { name: 'Factoria', css: "'Georgia', 'Times New Roman', serif" },
  { name: 'Standard', css: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" },
  { name: 'Editorial', css: "'Palatino', 'Book Antiqua', serif" },
  { name: 'Mono', css: "ui-monospace, SFMono-Regular, Menlo, monospace" },
] as const

const DISPLAY_OPTIONS = ['Auto', 'Light', 'Dark'] as const

interface LumaCreateViewProps {
  onClose: () => void
  onNavigateTab: (tab: LumaSubView) => void
  onCreate: (event: LumaEvent) => void
}

export function LumaCreateView({ onClose, onNavigateTab, onCreate }: LumaCreateViewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [coverIdx, setCoverIdx] = useState(0)
  const [customCover, setCustomCover] = useState<string | null>(null)
  const [themeIdx, setThemeIdx] = useState(0)
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false)
  const [colorIdx, setColorIdx] = useState(0)
  const [styleIdx, setStyleIdx] = useState(0)
  const [fontIdx, setFontIdx] = useState(0)
  const [displayIdx, setDisplayIdx] = useState(0)

  const [calendarName, setCalendarName] = useState<'Personal Calendar' | 'Build Club'>('Personal Calendar')
  const [visibility, setVisibility] = useState<'Public' | 'Private'>('Public')
  const [title, setTitle] = useState('')
  const [startDate, setStartDate] = useState('Fri, Dec 25')
  const [startTime, setStartTime] = useState('07:00 PM')
  const [endDate, setEndDate] = useState('Fri, Dec 25')
  const [endTime, setEndTime] = useState('08:00 PM')

  const [editingLocation, setEditingLocation] = useState(false)
  const [location, setLocation] = useState('')
  const [editingDesc, setEditingDesc] = useState(false)
  const [description, setDescription] = useState('')

  const [editingPrice, setEditingPrice] = useState(false)
  const [price, setPrice] = useState('Free')
  const [requireApproval, setRequireApproval] = useState(false)
  const [editingCapacity, setEditingCapacity] = useState(false)
  const [capacity, setCapacity] = useState('Unlimited')

  const [clockLabel, setClockLabel] = useState('6:55 PM GMT+1')

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()
      const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      setClockLabel(`${timeStr} GMT+1`)
    }
    updateClock()
    const timer = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(timer)
  }, [])

  const theme = PAGE_THEMES[themeIdx]
  const colorChoice = COLOR_OPTIONS[colorIdx]
  const styleChoice = STYLE_OPTIONS[styleIdx]
  const fontChoice = FONT_OPTIONS[fontIdx]
  const displayChoice = DISPLAY_OPTIONS[displayIdx]
  const coverSrc = customCover || COVER_PRESETS[coverIdx]

  const forcedModeClass =
    'forceDark' in theme && theme.forceDark
      ? ' is-forced-dark'
      : displayChoice === 'Dark'
        ? ' is-forced-dark'
        : displayChoice === 'Light'
          ? ' is-forced-light'
          : ''

  const handleShuffle = () => {
    setCustomCover(null)
    setCoverIdx((prev) => (prev + 1) % COVER_PRESETS.length)
    setThemeIdx((prev) => (prev + 1) % PAGE_THEMES.length)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setCustomCover(url)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanTitle = title.trim() || 'Untitled Event'
    const cleanPrice = price.trim() || 'Free'
    const isFree = cleanPrice.toLowerCase() === 'free'
    const category: LumaCategory = 'Tech'

    onCreate({
      id: `custom-${Date.now()}`,
      title: cleanTitle,
      category,
      city: location.trim() ? location.trim().split(',')[0] : 'Lagos',
      venue: location.trim() || 'Offline location or virtual link',
      dateLabel: startDate.trim() || 'Fri, Dec 25',
      timeLabel: `${startTime.trim()} – ${endTime.trim()}`,
      isoStart: '20261225T180000Z',
      isoEnd: '20261225T190000Z',
      priceLabel: cleanPrice,
      isFree,
      host: calendarName === 'Personal Calendar' ? 'You (Host)' : calendarName,
      hostRole: `${visibility}${requireApproval ? ' · Approval Required' : ''}`,
      attendees: 1,
      gradient: `linear-gradient(135deg, ${theme.accent} 0%, #1e293b 100%)`,
      posterTag: category,
      description:
        description.trim() ||
        `Hosted by ${calendarName} · Capacity: ${capacity}.`,
    })
  }

  return (
    <motion.div
      className={`lumo-create-page${forcedModeClass}`}
      data-theme={theme.id}
      style={{
        ['--create-bg-light' as string]: theme.bgLight,
        ['--create-bg-dark' as string]: theme.bgDark,
        ['--create-accent' as string]: colorChoice.hex,
      }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Luma /create Top Navigation Bar */}
      <header className="lumo-create-topbar">
        <div className="lumo-create-top-left">
          <button type="button" className="lumo-create-brand" onClick={onClose} aria-label="Back to LUMO">
            ✦
          </button>
          <a className="lumo-back-pill" href="/">
            ← iDavid
          </a>
        </div>

        <nav className="lumo-create-top-nav">
          <button type="button" onClick={() => onNavigateTab('events')}>
            <span aria-hidden="true">🎟</span> Events
          </button>
          <button type="button" onClick={() => onNavigateTab('calendars')}>
            <span aria-hidden="true">🗓</span> Calendars
          </button>
          <button type="button" onClick={() => onNavigateTab('discover')}>
            <span aria-hidden="true">🧭</span> Discover
          </button>
        </nav>

        <div className="lumo-create-top-right">
          <span className="lumo-create-clock">{clockLabel}</span>
          <span className="lumo-create-nav-label">Create Event</span>
          <span className="lumo-create-bell" aria-hidden="true">🔔</span>
          <span className="lumo-create-avatar" aria-hidden="true">:)</span>
        </div>
      </header>

      {/* Centered Two-Column Luma Create Form */}
      <form className="lumo-create-shell" onSubmit={handleSubmit}>
        {/* Left Column: Square Cover + Theme Picker */}
        <div className="lumo-create-left">
          <div className="lumo-create-cover-wrap">
            <img src={coverSrc} alt="Event cover" className="lumo-create-cover-img" />
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="lumo-sr-only"
              onChange={handleFileChange}
            />
            <button
              type="button"
              className="lumo-create-cover-btn"
              onClick={() => fileRef.current?.click()}
              title="Upload custom cover image"
            >
              🖼
            </button>
          </div>

          <div className="lumo-create-theme-row">
            <button
              type="button"
              className={`lumo-create-theme-pill${themeDrawerOpen ? ' is-open' : ''}`}
              onClick={() => setThemeDrawerOpen((o) => !o)}
            >
              <span className="lumo-create-theme-thumb" style={{ background: theme.preview }} />
              <span className="lumo-create-theme-meta">
                <small>Theme</small>
                <strong>{theme.name}</strong>
              </span>
              <span className="lumo-create-chev">⌄</span>
            </button>

            <button
              type="button"
              className="lumo-create-shuffle"
              onClick={handleShuffle}
              title="Shuffle cover & theme"
              aria-label="Shuffle cover and theme"
            >
              🔀
            </button>
          </div>
        </div>

        {/* Right Column: Form Controls */}
        <div className="lumo-create-right">
          <div className="lumo-create-pills-row">
            <button
              type="button"
              className="lumo-create-mini-pill"
              onClick={() =>
                setCalendarName((prev) => (prev === 'Personal Calendar' ? 'Build Club' : 'Personal Calendar'))
              }
            >
              <span className="lumo-cal-dot" />
              {calendarName} ⌄
            </button>

            <button
              type="button"
              className="lumo-create-mini-pill"
              onClick={() => setVisibility((prev) => (prev === 'Public' ? 'Private' : 'Public'))}
            >
              🌐 {visibility} ⌄
            </button>
          </div>

          <input
            type="text"
            className="lumo-create-title-input"
            placeholder="Event Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ fontFamily: fontChoice.css }}
            autoFocus
          />

          {/* Start / End + Timezone */}
          <div className="lumo-create-datetime-row">
            <div className="lumo-create-time-card">
              <div className="lumo-create-time-line">
                <span className="lumo-time-dot is-solid" />
                <span className="lumo-time-label">Start</span>
                <div className="lumo-time-inputs">
                  <input
                    type="text"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    aria-label="Start date"
                  />
                  <input
                    type="text"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    aria-label="Start time"
                  />
                </div>
              </div>

              <div className="lumo-create-time-line">
                <span className="lumo-time-dot is-hollow" />
                <span className="lumo-time-label">End</span>
                <div className="lumo-time-inputs">
                  <input
                    type="text"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    aria-label="End date"
                  />
                  <input
                    type="text"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    aria-label="End time"
                  />
                </div>
              </div>
            </div>

            <div className="lumo-create-tz-card">
              <span aria-hidden="true">🌐</span>
              <strong>GMT+01:00</strong>
              <small>Lagos</small>
            </div>
          </div>

          {/* Add Event Location */}
          <div className="lumo-create-block" onClick={() => setEditingLocation(true)}>
            <span className="lumo-create-block-icon" aria-hidden="true">📍</span>
            {editingLocation ? (
              <input
                type="text"
                className="lumo-create-inline-input"
                placeholder="Enter venue, address, or Zoom/Meet link"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                autoFocus
              />
            ) : (
              <div>
                <strong>{location || 'Add Event Location'}</strong>
                <small>Offline location or virtual link</small>
              </div>
            )}
          </div>

          {/* Add Description */}
          <div className="lumo-create-block" onClick={() => setEditingDesc(true)}>
            <span className="lumo-create-block-icon" aria-hidden="true">📄</span>
            {editingDesc ? (
              <textarea
                rows={3}
                className="lumo-create-inline-textarea"
                placeholder="Tell guests what to expect..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                autoFocus
              />
            ) : (
              <div>
                <strong>{description ? 'Edit Description' : 'Add Description'}</strong>
                {description && <small>{description}</small>}
              </div>
            )}
          </div>

          {/* Event Options */}
          <div className="lumo-create-options-wrap">
            <span className="lumo-create-options-label">Event Options</span>
            <div className="lumo-create-options-card">
              <div className="lumo-create-opt-row">
                <span className="lumo-opt-left">🎟 Ticket Price</span>
                {editingPrice ? (
                  <input
                    type="text"
                    className="lumo-opt-inline"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    onBlur={() => setEditingPrice(false)}
                    autoFocus
                  />
                ) : (
                  <button type="button" className="lumo-opt-val" onClick={() => setEditingPrice(true)}>
                    {price || 'Free'} ✎
                  </button>
                )}
              </div>

              <div className="lumo-create-opt-row">
                <span className="lumo-opt-left">👤 Require Approval</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={requireApproval}
                  className={`lumo-switch${requireApproval ? ' is-on' : ''}`}
                  onClick={() => setRequireApproval((v) => !v)}
                >
                  <span className="lumo-switch-thumb" />
                </button>
              </div>

              <div className="lumo-create-opt-row">
                <span className="lumo-opt-left">⤒ Capacity</span>
                {editingCapacity ? (
                  <input
                    type="text"
                    className="lumo-opt-inline"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    onBlur={() => setEditingCapacity(false)}
                    autoFocus
                  />
                ) : (
                  <button type="button" className="lumo-opt-val" onClick={() => setEditingCapacity(true)}>
                    {capacity || 'Unlimited'} ✎
                  </button>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="lumo-create-submit-btn"
            style={{ backgroundColor: colorChoice.hex }}
          >
            Create Event
          </button>
        </div>
      </form>

      {/* Bottom Theme Drawer matching luma.com/create */}
      <AnimatePresence>
        {themeDrawerOpen && (
          <motion.div
            className="lumo-theme-drawer"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="lumo-drawer-handle"
              onClick={() => setThemeDrawerOpen(false)}
              aria-label="Close theme drawer"
            />

            <div className="lumo-drawer-themes">
              {PAGE_THEMES.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={`lumo-drawer-theme-item${themeIdx === idx ? ' is-active' : ''}`}
                  onClick={() => setThemeIdx(idx)}
                >
                  <div className="lumo-drawer-thumb" style={{ background: t.preview }}>
                    <span className="lumo-drawer-mini-card">
                      <i />
                      <em />
                    </span>
                    {t.badge && <span className="lumo-drawer-badge">{t.badge}</span>}
                  </div>
                  <span>{t.name}</span>
                </button>
              ))}
            </div>

            <div className="lumo-drawer-controls">
              <button
                type="button"
                className="lumo-drawer-ctrl-pill"
                onClick={() => setColorIdx((i) => (i + 1) % COLOR_OPTIONS.length)}
              >
                <span className="lumo-ctrl-swatch" style={{ background: colorChoice.hex }} />
                <span className="lumo-ctrl-label">Color</span>
                <strong>{colorChoice.name}</strong>
                <span className="lumo-ctrl-chev">⌄</span>
              </button>

              <button
                type="button"
                className="lumo-drawer-ctrl-pill"
                onClick={() => setStyleIdx((i) => (i + 1) % STYLE_OPTIONS.length)}
              >
                <span className="lumo-ctrl-swatch is-neutral" />
                <span className="lumo-ctrl-label">Style</span>
                <strong>{styleChoice}</strong>
                <span className="lumo-ctrl-chev">⌄</span>
              </button>

              <button
                type="button"
                className="lumo-drawer-ctrl-pill"
                onClick={() => setFontIdx((i) => (i + 1) % FONT_OPTIONS.length)}
              >
                <span className="lumo-ctrl-ag">Ag</span>
                <span className="lumo-ctrl-label">Font</span>
                <strong>{fontChoice.name}</strong>
                <span className="lumo-ctrl-chev">⌄</span>
              </button>

              <button
                type="button"
                className="lumo-drawer-ctrl-pill"
                onClick={() => setDisplayIdx((i) => (i + 1) % DISPLAY_OPTIONS.length)}
              >
                <span className="lumo-ctrl-display">◐</span>
                <span className="lumo-ctrl-label">Display</span>
                <strong>{displayChoice}</strong>
                <span className="lumo-ctrl-chev">⌄</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
