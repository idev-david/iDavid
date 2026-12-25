import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  FLOATING_POSTERS,
  GLOBAL_COMMUNITIES,
  INITIAL_LUMO_EVENTS,
  LUMO_CATEGORIES,
  MAJOR_EVENTS,
  type LumaCategory,
  type LumaEvent,
} from './eventsguide/data'
import { PosterArt } from './eventsguide/PosterArt'
import { LovelyHeartsLayer, StellarRaysCanvas, VividMeshCanvas } from './eventsguide/PortalWorlds'
import { LumaCreateView } from './eventsguide/LumaCreateView'
import { LumaAppViews, type LumaSubView } from './eventsguide/LumaAppViews'
import './eventsguide.css'

function downloadIcs(ev: LumaEvent) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LUMO//Luma Replica//EN',
    'BEGIN:VEVENT',
    `UID:${ev.id}@idavid.dev`,
    `DTSTART:${ev.isoStart}`,
    `DTEND:${ev.isoEnd}`,
    `SUMMARY:${ev.title}`,
    `LOCATION:${ev.venue}, ${ev.city}`,
    `DESCRIPTION:${ev.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${ev.id}.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

function CategoryGlyph({ name, color }: { name: LumaCategory; color: string }) {
  return (
    <span className="lumo-cat-icon" style={{ color }} aria-hidden="true">
      {name === 'Family' && '⌂'}
      {name === 'Books' && '📖'}
      {name === 'Games' && '⬡'}
      {name === 'Tech' && '</>'}
      {name === 'Food & Drink' && '🍜'}
      {name === 'AI' && '✦'}
      {name === 'Running' && '⚡'}
      {name === 'Arts & Culture' && '🎨'}
      {name === 'Climate' && '🌍'}
      {name === 'Fitness' && '◎'}
      {name === 'Wellness' && '✿'}
      {name === 'Crypto' && '₿'}
    </span>
  )
}

export default function EventsGuideApp() {
  const discoverRef = useRef<HTMLElement | null>(null)

  const [events, setEvents] = useState<LumaEvent[]>(() => {
    if (typeof window === 'undefined') return INITIAL_LUMO_EVENTS
    try {
      const raw = window.localStorage.getItem('lumo-custom-events')
      const custom = raw ? (JSON.parse(raw) as LumaEvent[]) : []
      return [...custom, ...INITIAL_LUMO_EVENTS]
    } catch {
      return INITIAL_LUMO_EVENTS
    }
  })

  const [rsvpMap, setRsvpMap] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') return {}
    try {
      const raw = window.localStorage.getItem('lumo-rsvps')
      return raw ? (JSON.parse(raw) as Record<string, string>) : {}
    } catch {
      return {}
    }
  })

  const [activeCategory, setActiveCategory] = useState<'All' | LumaCategory>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedEvent, setSelectedEvent] = useState<LumaEvent | null>(null)
  const [createOpen, setCreateOpen] = useState<boolean>(false)
  const [subView, setSubView] = useState<LumaSubView | null>(null)
  const [ctaHovered, setCtaHovered] = useState<boolean>(false)
  const [portalIdx, setPortalIdx] = useState<number>(2) // 0=Vivid, 1=Lovely, 2=Stellar -> first hover cycles to 0 (Vivid)

  const PORTAL_THEMES = [
    { id: 'vivid', adjective: 'Vivid' },
    { id: 'lovely', adjective: 'Lovely' },
    { id: 'stellar', adjective: 'Stellar' },
  ] as const
  const activePortal = PORTAL_THEMES[portalIdx]

  useEffect(() => {
    document.title = 'LUMO — Delightful events start here'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEvent(null)
        setCreateOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const scrollToDiscover = (category?: LumaCategory) => {
    if (category) setActiveCategory(category)
    discoverRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return events.filter((ev) => {
      if (activeCategory !== 'All' && ev.category !== activeCategory) return false
      if (q) {
        const hay = `${ev.title} ${ev.city} ${ev.venue} ${ev.category} ${ev.host}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [events, activeCategory, searchQuery])

  const handleRsvp = (ev: LumaEvent) => {
    const code = `LUMO-${Math.floor(100000 + Math.random() * 900000)}`
    setRsvpMap((prev) => {
      const next = { ...prev, [ev.id]: code }
      try {
        window.localStorage.setItem('lumo-rsvps', JSON.stringify(next))
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  const handleCancelRsvp = (id: string) => {
    setRsvpMap((prev) => {
      const next = { ...prev }
      delete next[id]
      try {
        window.localStorage.setItem('lumo-rsvps', JSON.stringify(next))
      } catch {
        // ignore storage errors
      }
      return next
    })
  }

  const handleCreateEvent = (created: LumaEvent) => {
    setEvents((prev) => {
      const next = [created, ...prev]
      try {
        const customOnly = next.filter((item) => item.id.startsWith('custom-'))
        window.localStorage.setItem('lumo-custom-events', JSON.stringify(customOnly))
      } catch {
        // ignore storage errors
      }
      return next
    })

    setCreateOpen(false)
    setActiveCategory('All')
    setSelectedEvent(created)
  }

  if (createOpen) {
    return (
      <LumaCreateView
        onClose={() => setCreateOpen(false)}
        onNavigateTab={(tab) => {
          setCreateOpen(false)
          setSubView(tab)
        }}
        onCreate={handleCreateEvent}
      />
    )
  }

  if (subView) {
    return (
      <>
        <LumaAppViews
          activeTab={subView}
          onTabChange={setSubView}
          onBackLanding={() => setSubView(null)}
          onOpenCreate={() => {
            setSubView(null)
            setCreateOpen(true)
          }}
          events={events}
          rsvpMap={rsvpMap}
          onSelectEvent={setSelectedEvent}
        />

        {/* Event Detail & One-Click RSVP Modal (shared) */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              className="lumo-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                className="lumo-modal"
                initial={{ y: 16, opacity: 0, scale: 0.97 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 10, opacity: 0, scale: 0.97 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="lumo-modal-banner" style={{ background: selectedEvent.gradient }}>
                  <button
                    type="button"
                    className="lumo-modal-close"
                    onClick={() => setSelectedEvent(null)}
                    aria-label="Close"
                  >
                    ×
                  </button>
                  <span className="lumo-modal-cat">{selectedEvent.category}</span>
                  <h2>{selectedEvent.title}</h2>
                </div>
                <div className="lumo-modal-body">
                  <div className="lumo-modal-row">
                    <span>📅</span>
                    <div>
                      <strong>{selectedEvent.dateLabel}</strong>
                      <small>{selectedEvent.timeLabel}</small>
                    </div>
                  </div>
                  <div className="lumo-modal-row">
                    <span>📍</span>
                    <div>
                      <strong>{selectedEvent.venue}</strong>
                      <small>{selectedEvent.city}</small>
                    </div>
                  </div>
                  <p className="lumo-modal-desc">{selectedEvent.description}</p>
                  {rsvpMap[selectedEvent.id] ? (
                    <div className="lumo-rsvp-confirmed">
                      <div>
                        <strong>You&apos;re Going!</strong>
                        <small>Ticket ID: {rsvpMap[selectedEvent.id]}</small>
                      </div>
                      <button
                        type="button"
                        className="lumo-pill-outline"
                        onClick={() => handleCancelRsvp(selectedEvent.id)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="lumo-rsvp-submit"
                      onClick={() => handleRsvp(selectedEvent)}
                    >
                      One-Click RSVP ({selectedEvent.priceLabel})
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )
  }

  return (
    <div className="lumo-app">
      {/* Top Minimal Header matching Luma */}
      <header className="lumo-topbar">
        <div className="lumo-topbar-left">
          <span className="lumo-spark" aria-hidden="true">✦</span>
          <a className="lumo-back-pill" href="/">
            ← iDavid
          </a>
        </div>

        <div className="lumo-topbar-right">
          <button type="button" className="lumo-nav-link" onClick={() => setSubView('discover')}>
            Explore Events
          </button>
          <button type="button" className="lumo-signin-pill" onClick={() => setCreateOpen(true)}>
            Create Event
          </button>
        </div>
      </header>

      {/* Hero with Orbiting Polaroid Event Cards (100dvh) */}
      <section className={`lumo-hero${ctaHovered ? ' is-cta-hovered' : ''}`}>
        <div className="lumo-orbit" aria-hidden="true">
          {FLOATING_POSTERS.map((fp, idx) => (
            <motion.div
              key={fp.id}
              className={`lumo-poster-slot ${fp.posClass} is-${fp.size}`}
              initial={{ opacity: 0, scale: 0.72, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.14 + idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                type="button"
                className="lumo-poster"
                style={{
                  animationDuration: `${fp.floatDuration}s`,
                  animationDelay: `${fp.floatDelay}s`,
                }}
                onClick={() => {
                  const target = events.find((ev) => ev.id === fp.eventId)
                  if (target) setSelectedEvent(target)
                }}
                tabIndex={-1}
              >
                <PosterArt poster={fp} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="lumo-hero-center">
          <motion.div
            className="lumo-wordmark"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            lumo<span>⁺</span>
          </motion.div>

          <h1>
            <span className="lumo-word-clip">
              <motion.span
                className="lumo-word"
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                Delightful
              </motion.span>
            </span>
            <br />
            <span className="lumo-word-clip">
              <motion.span
                className="lumo-word"
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                events
              </motion.span>
            </span>
            <br />
            <span className="lumo-word-clip">
              <motion.span
                className="lumo-word lumo-gradient-text"
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                start
              </motion.span>{' '}
              <motion.span
                className="lumo-word lumo-gradient-text"
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                here
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          >
            From run clubs to launch parties and firework shows, LUMO makes every event feel effortless.
          </motion.p>

          <motion.button
            type="button"
            className="lumo-hero-cta"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => {
              setPortalIdx((prev) => (prev + 1) % 3)
              setCtaHovered(true)
            }}
            onMouseLeave={() => setCtaHovered(false)}
            onClick={() => setCreateOpen(true)}
          >
            Create Your First Event
          </motion.button>
          <motion.button
            type="button"
            className="lumo-hero-subcta"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => scrollToDiscover()}
          >
            Discover Events →
          </motion.button>
        </div>

        {/* Circular Clip-Path Portal Reveal underneath */}
        <div className={`lumo-hero-portal is-${activePortal.id}`} aria-hidden="true">
          {/* Living animated backdrop per portal world */}
          {activePortal.id === 'vivid' && <VividMeshCanvas />}
          {activePortal.id === 'lovely' && <LovelyHeartsLayer />}
          {activePortal.id === 'stellar' && <StellarRaysCanvas />}

          {/* Duplicate orbiting posters with translucent tinted glass frames & real event photos */}
          <div className="lumo-orbit">
            {FLOATING_POSTERS.map((fp) => (
              <div key={`portal-${fp.id}`} className={`lumo-poster-slot ${fp.posClass} is-${fp.size}`}>
                <div
                  className="lumo-poster is-portal-card"
                  style={{
                    animationDuration: `${fp.floatDuration}s`,
                    animationDelay: `${fp.floatDelay}s`,
                  }}
                >
                  <PosterArt poster={fp} variant="portal" />
                </div>
              </div>
            ))}
          </div>

          {/* Crisp white inverted hero typography inside portal */}
          <div className="lumo-hero-center is-portal-text">
            <div className="lumo-wordmark">
              lumo<span>⁺</span>
            </div>
            <h1>
              {activePortal.adjective}
              <br />
              events
              <br />
              start here
            </h1>
            <p>
              From run clubs to launch parties and firework shows, LUMO makes every event feel effortless.
            </p>
            <div className="lumo-hero-cta is-portal-cta">Create Your First Event</div>
            <div className="lumo-hero-subcta is-portal-subcta">Discover Events →</div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="lumo-container">
        {/* Upcoming Major Events */}
        <motion.section
          className="lumo-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="lumo-sec-title">Upcoming Major Events</h2>
          <div className="lumo-major-grid">
            {MAJOR_EVENTS.map((m) => (
              <button
                key={m.id}
                type="button"
                className="lumo-major-card"
                onClick={() => scrollToDiscover('Tech')}
              >
                <span className="lumo-major-badge" style={{ background: m.badgeBg, color: m.badgeText }}>
                  {m.short}
                </span>
                <div className="lumo-major-meta">
                  <strong>{m.title}</strong>
                  <span>{m.dates} · {m.city}</span>
                </div>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Explore Global Communities */}
        <motion.section
          className="lumo-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="lumo-sec-title">Explore Global Communities</h2>
          <div className="lumo-comm-grid">
            {GLOBAL_COMMUNITIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className="lumo-comm-card"
                onClick={() => scrollToDiscover(c.category)}
              >
                <span className="lumo-comm-icon" style={{ background: c.bg, color: c.fg }}>
                  {c.mark}
                </span>
                <strong>{c.name}</strong>
                <p>{c.description}</p>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Browse by Category */}
        <motion.section
          className="lumo-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="lumo-sec-title">Browse by Category</h2>
          <div className="lumo-cat-grid">
            {LUMO_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                className={`lumo-cat-card${activeCategory === cat.name ? ' is-active' : ''}`}
                onClick={() => scrollToDiscover(cat.name)}
              >
                <CategoryGlyph name={cat.name} color={cat.color} />
                <strong>{cat.name}</strong>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Interactive Discover Events Feed */}
        <section ref={discoverRef} className="lumo-section lumo-discover" id="discover">
          <div className="lumo-discover-head">
            <div>
              <h2 className="lumo-sec-title">
                {activeCategory === 'All' ? 'Discover Events' : `${activeCategory} Events`}
              </h2>
              <span className="lumo-discover-count">
                {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'} · Click any event to RSVP
              </span>
            </div>

            <div className="lumo-discover-controls">
              <input
                type="search"
                className="lumo-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, city, host…"
                aria-label="Search events"
              />
              {activeCategory !== 'All' && (
                <button
                  type="button"
                  className="lumo-reset-pill"
                  onClick={() => setActiveCategory('All')}
                >
                  All Categories ✕
                </button>
              )}
            </div>
          </div>

          <div className="lumo-feed-grid">
            {filteredEvents.map((ev) => {
              const pass = rsvpMap[ev.id]
              return (
                <article
                  key={ev.id}
                  className="lumo-event-card"
                  onClick={() => setSelectedEvent(ev)}
                >
                  <div className="lumo-event-thumb" style={{ background: ev.gradient }}>
                    <span>{ev.posterTag}</span>
                  </div>
                  <div className="lumo-event-body">
                    <div className="lumo-event-top">
                      <span className="lumo-event-date">{ev.dateLabel} · {ev.city}</span>
                      <span className="lumo-event-price">{ev.priceLabel}</span>
                    </div>
                    <h3>{ev.title}</h3>
                    <p>{ev.venue} · Hosted by {ev.host}</p>
                    <div className="lumo-event-foot">
                      <span>{ev.attendees} going</span>
                      <strong className={pass ? 'is-going' : ''}>
                        {pass ? `Going · ${pass}` : 'RSVP →'}
                      </strong>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      {/* Bottom Atmospheric CTA & Footer matching Luma */}
      <footer className="lumo-footer-wrap">
        <div className="lumo-footer-cta">
          <h2 className="lumo-gradient-text">
            Your next unforgettable
            <br />
            memory awaits.
          </h2>
          <div className="lumo-footer-btns">
            <button type="button" className="lumo-pill-outline" onClick={() => scrollToDiscover()}>
              Discover Events
            </button>
            <button type="button" className="lumo-pill-soft" onClick={() => setCreateOpen(true)}>
              Create Event
            </button>
          </div>
        </div>

        <div className="lumo-footer-bar">
          <div className="lumo-footer-links">
            <span className="lumo-footer-brand">lumo⁺</span>
            <button type="button" onClick={() => scrollToDiscover()}>Discover</button>
            <button type="button" onClick={() => setCreateOpen(true)}>Create</button>
            <a href="/">Back to iDavid</a>
          </div>
          <span className="lumo-footer-copy">LUMO — Luma Replica</span>
        </div>
      </footer>

      {/* Event Detail & RSVP Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            className="lumo-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              className="lumo-modal"
              initial={{ y: 16, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lumo-modal-cover" style={{ background: selectedEvent.gradient }}>
                <button
                  type="button"
                  className="lumo-modal-close"
                  onClick={() => setSelectedEvent(null)}
                  aria-label="Close"
                >
                  ×
                </button>
                <span className="lumo-modal-badge">{selectedEvent.category} · {selectedEvent.city}</span>
                <h2>{selectedEvent.title}</h2>
                <p>{selectedEvent.dateLabel} · {selectedEvent.timeLabel}</p>
              </div>

              <div className="lumo-modal-content">
                <div className="lumo-modal-row">
                  <div>
                    <strong>Venue</strong>
                    <span>{selectedEvent.venue}, {selectedEvent.city}</span>
                  </div>
                  <button type="button" className="lumo-ics-btn" onClick={() => downloadIcs(selectedEvent)}>
                    Add to Calendar (.ics)
                  </button>
                </div>

                <div className="lumo-modal-row">
                  <div>
                    <strong>Hosted by {selectedEvent.host}</strong>
                    <span>{selectedEvent.hostRole} · {selectedEvent.attendees} attending</span>
                  </div>
                  <span className="lumo-price-tag">{selectedEvent.priceLabel}</span>
                </div>

                <p className="lumo-modal-desc">{selectedEvent.description}</p>

                {rsvpMap[selectedEvent.id] ? (
                  <div className="lumo-rsvp-confirmed">
                    <div>
                      <small>YOU&apos;RE IN · CHECK-IN PASS</small>
                      <strong>{rsvpMap[selectedEvent.id]}</strong>
                    </div>
                    <button type="button" onClick={() => handleCancelRsvp(selectedEvent.id)}>
                      Cancel RSVP
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="lumo-rsvp-submit"
                    onClick={() => handleRsvp(selectedEvent)}
                  >
                    One-Click RSVP ({selectedEvent.priceLabel})
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
