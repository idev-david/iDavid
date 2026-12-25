import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import {
  GLOBAL_COMMUNITIES,
  LUMO_CATEGORIES,
  type LumaCategory,
  type LumaEvent,
} from './data'

export type LumaSubView = 'events' | 'calendars' | 'discover'

const CATEGORY_COUNTS: Record<LumaCategory, string> = {
  Family: '290 Events',
  Books: '457 Events',
  Games: '333 Events',
  Tech: '2K Events',
  'Food & Drink': '262 Events',
  AI: '2K Events',
  Running: '356 Events',
  'Arts & Culture': '2K Events',
  Climate: '317 Events',
  Fitness: '953 Events',
  Wellness: '579 Events',
  Crypto: '231 Events',
  Design: '640 Events',
}

const REGIONS: Record<string, Array<{ city: string; count: string; color: string }>> = {
  Africa: [
    { city: 'Cape Town', count: '18 Events', color: '#0ea5e9' },
    { city: 'Lagos', count: '24 Events', color: '#78716c' },
    { city: 'Nairobi', count: '14 Events', color: '#16a34a' },
    { city: 'Accra', count: '9 Events', color: '#eab308' },
  ],
  Europe: [
    { city: 'London', count: '142 Events', color: '#2563eb' },
    { city: 'Paris', count: '96 Events', color: '#db2777' },
    { city: 'Berlin', count: '78 Events', color: '#f97316' },
    { city: 'Amsterdam', count: '54 Events', color: '#10b981' },
  ],
  'Asia & Pacific': [
    { city: 'Tokyo', count: '118 Events', color: '#ef4444' },
    { city: 'Singapore', count: '84 Events', color: '#8b5cf6' },
    { city: 'Seoul', count: '62 Events', color: '#06b6d4' },
    { city: 'Sydney', count: '41 Events', color: '#eab308' },
  ],
  'South America': [
    { city: 'São Paulo', count: '49 Events', color: '#16a34a' },
    { city: 'Buenos Aires', count: '37 Events', color: '#0284c7' },
    { city: 'Bogotá', count: '22 Events', color: '#f59e0b' },
  ],
  'North America': [
    { city: 'San Francisco', count: '310 Events', color: '#f97316' },
    { city: 'New York', count: '285 Events', color: '#1d4ed8' },
    { city: 'Toronto', count: '92 Events', color: '#dc2626' },
    { city: 'Austin', count: '68 Events', color: '#10b981' },
  ],
}

const ONBOARDING_STEPS = [
  {
    title: 'Welcome to Luma Calendar',
    body: 'Luma Calendar lets you easily share and manage your events. Every event on Luma is part of a calendar. Let’s see how they work.',
  },
  {
    title: 'Invite Subscribers',
    body: 'Grow an audience around your recurring meetups, hackathons, or dinner clubs. Followers get notified automatically when you publish.',
  },
  {
    title: 'Collaborate with Co-Hosts',
    body: 'Add admins and team members to help review RSVPs, manage check-ins, and customize your calendar page.',
  },
  {
    title: 'Custom Domain & Branding',
    body: 'Give your community a dedicated home with custom themes, cover banners, and instant calendar sync.',
  },
  {
    title: 'Ready to Launch',
    body: 'Create your first calendar or follow featured communities in Discover to fill up your feed.',
  },
]

interface LumaAppViewsProps {
  activeTab: LumaSubView
  onTabChange: (tab: LumaSubView) => void
  onBackLanding: () => void
  onOpenCreate: () => void
  events: LumaEvent[]
  rsvpMap: Record<string, string>
  onSelectEvent: (ev: LumaEvent) => void
}

export function LumaAppViews({
  activeTab,
  onTabChange,
  onBackLanding,
  onOpenCreate,
  events,
  rsvpMap,
  onSelectEvent,
}: LumaAppViewsProps) {
  const [clockLabel, setClockLabel] = useState('6:58 PM GMT+1')
  const [eventsFilter, setEventsFilter] = useState<'upcoming' | 'past'>('upcoming')
  const [onboardStep, setOnboardStep] = useState(0)
  const [followedIds, setFollowedIds] = useState<string[]>([])
  const [activeRegion, setActiveRegion] = useState<string>('Africa')
  const [selectedCity, setSelectedCity] = useState<string | null>(null)
  const [selectedCat, setSelectedCat] = useState<LumaCategory | null>(null)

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

  const myEvents = events.filter((ev) => ev.id.startsWith('custom-') || Boolean(rsvpMap[ev.id]))

  const toggleFollow = (id: string) => {
    setFollowedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const followedCommunities = GLOBAL_COMMUNITIES.filter((c) => followedIds.includes(c.id))

  const discoverFiltered = events.filter((ev) => {
    if (selectedCat && ev.category !== selectedCat) return false
    if (selectedCity && ev.city.toLowerCase() !== selectedCity.toLowerCase()) return false
    return true
  })

  return (
    <div className="lumo-subpage">
      {/* Shared Top Navigation */}
      <header className="lumo-create-topbar">
        <div className="lumo-create-top-left">
          <button type="button" className="lumo-create-brand" onClick={onBackLanding} title="Back to LUMO Home">
            ✦
          </button>
          <a className="lumo-back-pill" href="/">
            ← iDavid
          </a>
        </div>

        <nav className="lumo-create-top-nav">
          <button
            type="button"
            className={activeTab === 'events' ? 'is-active' : ''}
            onClick={() => onTabChange('events')}
          >
            <span aria-hidden="true">🎟</span> Events
          </button>
          <button
            type="button"
            className={activeTab === 'calendars' ? 'is-active' : ''}
            onClick={() => onTabChange('calendars')}
          >
            <span aria-hidden="true">🗓</span> Calendars
          </button>
          <button
            type="button"
            className={activeTab === 'discover' ? 'is-active' : ''}
            onClick={() => onTabChange('discover')}
          >
            <span aria-hidden="true">🧭</span> Discover
          </button>
        </nav>

        <div className="lumo-create-top-right">
          <span className="lumo-create-clock">{clockLabel}</span>
          <button type="button" className="lumo-sub-create-btn" onClick={onOpenCreate}>
            Create Event
          </button>
          <span className="lumo-create-bell" aria-hidden="true">🔔</span>
          <span className="lumo-create-avatar" aria-hidden="true">:)</span>
        </div>
      </header>

      <main className="lumo-sub-main">
        {/* EVENTS TAB */}
        {activeTab === 'events' && (
          <motion.div
            key="tab-events"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="lumo-sub-head-row">
              <h1>Events</h1>
              <div className="lumo-seg-toggle">
                <button
                  type="button"
                  className={eventsFilter === 'upcoming' ? 'is-active' : ''}
                  onClick={() => setEventsFilter('upcoming')}
                >
                  Upcoming
                </button>
                <button
                  type="button"
                  className={eventsFilter === 'past' ? 'is-active' : ''}
                  onClick={() => setEventsFilter('past')}
                >
                  Past
                </button>
              </div>
            </div>

            {eventsFilter === 'upcoming' && myEvents.length > 0 ? (
              <div className="lumo-feed-grid" style={{ marginTop: 24 }}>
                {myEvents.map((ev) => (
                  <article key={ev.id} className="lumo-event-card" onClick={() => onSelectEvent(ev)}>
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
                        <span className="lumo-rsvp-chip">Going ✓</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="lumo-empty-state">
                <div className="lumo-empty-icon-wrap" aria-hidden="true">
                  <div className="lumo-empty-cal-box">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="lumo-empty-badge">0</span>
                </div>
                <h2>{eventsFilter === 'upcoming' ? 'No Upcoming Events' : 'No Past Events'}</h2>
                <p>
                  {eventsFilter === 'upcoming'
                    ? 'You have no upcoming events. Why not host one?'
                    : 'Your past attended and hosted events will appear here.'}
                </p>
                <button type="button" className="lumo-empty-cta" onClick={onOpenCreate}>
                  + Create Event
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* CALENDARS TAB */}
        {activeTab === 'calendars' && (
          <motion.div
            key="tab-calendars"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="lumo-sub-head-row">
              <h1>Calendars</h1>
            </div>

            {/* Welcome to Luma Calendar Onboarding Card */}
            <div className="lumo-cal-welcome-card">
              <div className="lumo-cal-welcome-art" aria-hidden="true">
                <div className="lumo-cal-mini-page">
                  <div className="lumo-cal-mini-dot" />
                  <div className="lumo-cal-mini-line is-lg" />
                  <div className="lumo-cal-mini-line is-sm" />
                </div>
              </div>

              <div className="lumo-cal-welcome-body">
                <h3>{ONBOARDING_STEPS[onboardStep].title}</h3>
                <p>{ONBOARDING_STEPS[onboardStep].body}</p>
                <div className="lumo-cal-welcome-foot">
                  <div className="lumo-cal-progress">
                    {ONBOARDING_STEPS.map((_, idx) => (
                      <span key={idx} className={idx === onboardStep ? 'is-active' : ''} />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="lumo-cal-next-btn"
                    onClick={() => setOnboardStep((prev) => (prev + 1) % ONBOARDING_STEPS.length)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* My Calendars */}
            <div className="lumo-cal-sec">
              <div className="lumo-cal-sec-head">
                <h2>My Calendars</h2>
                <button type="button" className="lumo-cal-create-pill" onClick={onOpenCreate}>
                  + Create
                </button>
              </div>
              <div className="lumo-cal-cards-row">
                <div className="lumo-cal-empty-card">
                  <div className="lumo-cal-zero-icon">0</div>
                  <strong>No Calendars</strong>
                  <p>You are not an admin of any calendars.</p>
                </div>
              </div>
            </div>

            <hr className="lumo-sub-divider" />

            {/* Following */}
            <div className="lumo-cal-sec">
              <div className="lumo-cal-sec-head">
                <h2>Following</h2>
              </div>
              {followedCommunities.length > 0 ? (
                <div className="lumo-discover-cal-grid">
                  {followedCommunities.map((c) => (
                    <div key={c.id} className="lumo-discover-cal-card">
                      <div className="lumo-discover-cal-top">
                        <span className="lumo-comm-icon" style={{ background: c.bg, color: c.fg, marginBottom: 0 }}>
                          {c.mark}
                        </span>
                        <button
                          type="button"
                          className="lumo-follow-pill is-following"
                          onClick={() => toggleFollow(c.id)}
                        >
                          Following
                        </button>
                      </div>
                      <strong>{c.name}</strong>
                      <p>{c.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="lumo-cal-cards-row">
                  <div className="lumo-cal-empty-card">
                    <div className="lumo-cal-zero-icon">0</div>
                    <strong>No Calendars Yet</strong>
                    <p>When you follow a calendar, it&apos;ll show up here.</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* DISCOVER TAB */}
        {activeTab === 'discover' && (
          <motion.div
            key="tab-discover"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="lumo-sub-head-col">
              <h1>Discover Events</h1>
              <p>Explore popular events near you, browse by category, or check out some of the great community calendars.</p>
            </div>

            {/* Browse by Category (3-col horizontal pills with event counts) */}
            <section className="lumo-sub-block">
              <h2 className="lumo-sub-h2">Browse by Category</h2>
              <div className="lumo-discover-cat-grid">
                {LUMO_CATEGORIES.map((cat) => {
                  const active = selectedCat === cat.name
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      className={`lumo-discover-cat-pill${active ? ' is-active' : ''}`}
                      onClick={() => setSelectedCat(active ? null : cat.name)}
                    >
                      <span className="lumo-discover-cat-ico" style={{ color: cat.color }}>
                        {cat.name === 'Family' && '⌂'}
                        {cat.name === 'Books' && '📖'}
                        {cat.name === 'Games' && '⬡'}
                        {cat.name === 'Tech' && '</>'}
                        {cat.name === 'Food & Drink' && '🍜'}
                        {cat.name === 'AI' && '✦'}
                        {cat.name === 'Running' && '⚡'}
                        {cat.name === 'Arts & Culture' && '🎨'}
                        {cat.name === 'Climate' && '🌍'}
                        {cat.name === 'Fitness' && '◎'}
                        {cat.name === 'Wellness' && '✿'}
                        {cat.name === 'Crypto' && '₿'}
                      </span>
                      <span className="lumo-discover-cat-text">
                        <strong>{cat.name}</strong>
                        <small>{CATEGORY_COUNTS[cat.name]}</small>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Featured Calendars (3-col with Follow button) */}
            <section className="lumo-sub-block">
              <h2 className="lumo-sub-h2">Featured Calendars</h2>
              <div className="lumo-discover-cal-grid">
                {GLOBAL_COMMUNITIES.map((c) => {
                  const isFollowed = followedIds.includes(c.id)
                  return (
                    <div key={c.id} className="lumo-discover-cal-card">
                      <div className="lumo-discover-cal-top">
                        <span className="lumo-comm-icon" style={{ background: c.bg, color: c.fg, marginBottom: 0 }}>
                          {c.mark}
                        </span>
                        <button
                          type="button"
                          className={`lumo-follow-pill${isFollowed ? ' is-following' : ''}`}
                          onClick={() => toggleFollow(c.id)}
                        >
                          {isFollowed ? 'Following' : 'Follow'}
                        </button>
                      </div>
                      <strong>{c.name}</strong>
                      <p>{c.description}</p>
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Explore Local Events */}
            <section className="lumo-sub-block">
              <h2 className="lumo-sub-h2">Explore Local Events</h2>
              <div className="lumo-region-tabs">
                {Object.keys(REGIONS).map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    className={activeRegion === reg ? 'is-active' : ''}
                    onClick={() => {
                      setActiveRegion(reg)
                      setSelectedCity(null)
                    }}
                  >
                    {reg}
                  </button>
                ))}
              </div>

              <div className="lumo-city-grid">
                {REGIONS[activeRegion].map((item) => {
                  const isCity = selectedCity === item.city
                  return (
                    <button
                      key={item.city}
                      type="button"
                      className={`lumo-city-pill${isCity ? ' is-active' : ''}`}
                      onClick={() => setSelectedCity(isCity ? null : item.city)}
                    >
                      <span className="lumo-city-avatar" style={{ background: item.color }}>
                        {item.city.slice(0, 1)}
                      </span>
                      <span className="lumo-city-meta">
                        <strong>{item.city}</strong>
                        <small>{item.count}</small>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="lumo-feed-grid" style={{ marginTop: 22 }}>
                {discoverFiltered.map((ev) => (
                  <article key={ev.id} className="lumo-event-card" onClick={() => onSelectEvent(ev)}>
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
                        {rsvpMap[ev.id] ? (
                          <span className="lumo-rsvp-chip">Going ✓</span>
                        ) : (
                          <span className="lumo-rsvp-link">RSVP →</span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {/* Shared Minimal Footer */}
        <footer className="lumo-sub-footer">
          <div className="lumo-sub-footer-left">
            <span aria-hidden="true">✦</span>
            <button type="button" onClick={() => onTabChange('discover')}>Discover</button>
            <button type="button" onClick={onOpenCreate}>Pricing</button>
            <button type="button" onClick={onBackLanding}>Help</button>
          </div>
          <div className="lumo-sub-footer-right" aria-hidden="true">
            <span>◎</span>
            <span>𝕏</span>
            <span>✉</span>
          </div>
        </footer>
      </main>
    </div>
  )
}
