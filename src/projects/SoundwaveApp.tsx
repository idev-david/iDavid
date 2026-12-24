import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import './soundwave.css'

type Track = {
  id: string
  title: string
  artist: string
  album: string
  artwork: string
  previewUrl: string
  durationSec: number
  genre: string
}

type Playlist = {
  id: string
  title: string
  shortTitle: string
  subtitle: string
  query: string
  gradient: string
  cardBg: string
  accent: string
}

const PLAYLISTS: Playlist[] = [
  {
    id: 'afrobeats',
    title: 'Afrobeats Essentials',
    shortTitle: 'Afrobeats',
    subtitle: 'Burna Boy · Wizkid · Tems · Rema',
    query: 'afrobeats burna boy',
    gradient: 'linear-gradient(135deg, #fa2d48 0%, #f59e0b 100%)',
    cardBg: '#f07b72',
    accent: 'radial-gradient(circle at 25% 20%, #fa2d48, #581c87 60%, transparent 90%)',
  },
  {
    id: 'coding',
    title: 'Late Night Coding',
    shortTitle: 'Late Night',
    subtitle: 'Ambient · Lo-Fi · Synthwave',
    query: 'lofi chill',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    cardBg: '#f2e366',
    accent: 'radial-gradient(circle at 25% 20%, #3b82f6, #1e1b4b 60%, transparent 90%)',
  },
  {
    id: 'soul',
    title: 'R&B & Soul',
    shortTitle: 'R&B & Soul',
    subtitle: 'Giveon · SZA · Daniel Caesar',
    query: 'sza rnb',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #6366f1 100%)',
    cardBg: '#a9aef5',
    accent: 'radial-gradient(circle at 25% 20%, #ec4899, #312e81 60%, transparent 90%)',
  },
  {
    id: 'electronic',
    title: 'Electronic Pulse',
    shortTitle: 'Electronic',
    subtitle: 'Fred again.. · Kaytranada · Disclosure',
    query: 'disclosure electronic',
    gradient: 'linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)',
    cardBg: '#78d9b8',
    accent: 'radial-gradient(circle at 25% 20%, #10b981, #0f172a 60%, transparent 90%)',
  },
]

const GENRE_CHIPS = ['Top Hits', 'Afrobeats', 'R&B', 'Lo-Fi', 'Jazz', 'Electronic', 'Pop'] as const

const LIKED_KEY = 'soundwave_liked_tracks_v1'

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

async function fetchTracks(term: string, signal?: AbortSignal): Promise<Track[]> {
  const url = `https://itunes.apple.com/search?media=music&entity=song&limit=18&term=${encodeURIComponent(term)}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error('API request failed')
  const json = await res.json() as {
    results?: Array<{
      trackId?: number
      trackName?: string
      artistName?: string
      collectionName?: string
      artworkUrl100?: string
      previewUrl?: string
      trackTimeMillis?: number
      primaryGenreName?: string
    }>
  }
  return (json.results ?? [])
    .filter(item => item.trackId && item.trackName && item.previewUrl)
    .map(item => ({
      id: String(item.trackId),
      title: item.trackName!,
      artist: item.artistName ?? 'Unknown Artist',
      album: item.collectionName ?? 'Single',
      artwork: (item.artworkUrl100 ?? '').replace('100x100bb', '400x400bb'),
      previewUrl: item.previewUrl!,
      durationSec: Math.round((item.trackTimeMillis ?? 30000) / 1000),
      genre: item.primaryGenreName ?? 'Music',
    }))
}

export default function SoundwaveApp() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [tab, setTab] = useState<'browse' | 'search' | 'library'>('browse')
  const [activePlaylist, setActivePlaylist] = useState<Playlist>(PLAYLISTS[0])
  const [activeChip, setActiveChip] = useState<string>('Top Hits')
  const [query, setQuery] = useState('')
  const [tracks, setTracks] = useState<Track[]>([])
  const [playlistCovers, setPlaylistCovers] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [queue, setQueue] = useState<Track[]>([])
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [playing, setPlaying] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(30)
  const [volume, setVolume] = useState(0.85)

  const [likedTracks, setLikedTracks] = useState<Track[]>(() => {
    try {
      const raw = localStorage.getItem(LIKED_KEY)
      return raw ? (JSON.parse(raw) as Track[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    document.title = 'Soundwave — Music Streaming'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(likedTracks))
    } catch {
      // ignore storage quota errors
    }
  }, [likedTracks])

  const loadTerm = useCallback((term: string) => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    fetchTracks(term, controller.signal)
      .then(list => {
        setTracks(list)
        if (!currentTrack && list.length > 0) {
          setCurrentTrack(list[0])
          setQueue(list)
        }
      })
      .catch(err => {
        if ((err as Error).name !== 'AbortError') {
          setError('Could not reach music catalog right now. Check your connection and try again.')
        }
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [currentTrack])

  useEffect(() => {
    const controller = new AbortController()
    for (const pl of PLAYLISTS) {
      fetchTracks(pl.query, controller.signal)
        .then(list => {
          const uniqueArts = Array.from(new Set(list.map(t => t.artwork).filter(Boolean))).slice(0, 4)
          if (uniqueArts.length > 0) {
            setPlaylistCovers(prev => ({ ...prev, [pl.id]: uniqueArts }))
          }
        })
        .catch(() => undefined)
    }
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (tab === 'browse') {
      return loadTerm(activePlaylist.query)
    }
    return undefined
  }, [tab, activePlaylist, loadTerm])

  useEffect(() => {
    if (tab !== 'search') return undefined
    const trimmed = query.trim()
    const term = trimmed || (activeChip === 'Top Hits' ? 'top hits 2025' : activeChip)
    const timer = window.setTimeout(() => loadTerm(term), trimmed ? 320 : 0)
    return () => window.clearTimeout(timer)
  }, [tab, query, activeChip, loadTerm])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const playTrack = useCallback((track: Track, list: Track[]) => {
    setQueue(list)
    setCurrentTrack(track)
    setCurrentTime(0)
    const audio = audioRef.current
    if (!audio) return
    if (audio.src !== track.previewUrl) {
      audio.src = track.previewUrl
    }
    void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }, [])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !currentTrack) return
    if (!audio.src) audio.src = currentTrack.previewUrl
    if (audio.paused) {
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      audio.pause()
      setPlaying(false)
    }
  }, [currentTrack])

  const stepTrack = useCallback((dir: 1 | -1) => {
    if (queue.length === 0 || !currentTrack) return
    if (shuffle && queue.length > 1) {
      const candidates = queue.filter(t => t.id !== currentTrack.id)
      const pick = candidates[Math.floor(Math.random() * candidates.length)]
      if (pick) playTrack(pick, queue)
      return
    }
    const idx = queue.findIndex(t => t.id === currentTrack.id)
    const nextIdx = (idx + dir + queue.length) % queue.length
    playTrack(queue[nextIdx], queue)
  }, [currentTrack, playTrack, queue, shuffle])

  const toggleLike = useCallback((track: Track) => {
    setLikedTracks(prev =>
      prev.some(t => t.id === track.id)
        ? prev.filter(t => t.id !== track.id)
        : [track, ...prev],
    )
  }, [])

  const likedIds = useMemo(() => new Set(likedTracks.map(t => t.id)), [likedTracks])
  const visibleTracks = tab === 'library' ? likedTracks : tracks

  return (
    <div className="sw-app">
      <div className="sw-ambient" style={{ background: activePlaylist.accent }} aria-hidden="true" />

      <audio
        ref={audioRef}
        onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={e => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration)
          }
        }}
        onEnded={() => {
          if (repeat && audioRef.current) {
            audioRef.current.currentTime = 0
            void audioRef.current.play()
          } else {
            stepTrack(1)
          }
        }}
      />

      {/* Sidebar */}
      <aside className="sw-sidebar">
        <div className="sw-brand-row">
          <div className="sw-brand">
            <span className="sw-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" /></svg>
            </span>
            <span>Soundwave</span>
          </div>
          <a className="sw-back-link" href="/" aria-label="Back to iDavid portfolio">← iDavid</a>
        </div>

        <nav className="sw-nav" aria-label="Soundwave sections">
          <button type="button" className={`sw-nav-btn${tab === 'browse' ? ' is-active' : ''}`} onClick={() => setTab('browse')}>
            <svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z" /></svg>
            Browse
          </button>
          <button type="button" className={`sw-nav-btn${tab === 'search' ? ' is-active' : ''}`} onClick={() => setTab('search')}>
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            Search
          </button>
          <button type="button" className={`sw-nav-btn${tab === 'library' ? ' is-active' : ''}`} onClick={() => setTab('library')}>
            <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.2-9A5.4 5.4 0 0 1 12 6.4 5.4 5.4 0 0 1 21.2 12C19 16.5 12 21 12 21Z" /></svg>
            Liked ({likedTracks.length})
          </button>
        </nav>

        <div className="sw-sidebar-section">
          <span className="sw-sidebar-label">Curated Playlists</span>
          {PLAYLISTS.map(pl => (
            <button
              key={pl.id}
              type="button"
              className={`sw-playlist-link${tab === 'browse' && activePlaylist.id === pl.id ? ' is-active' : ''}`}
              onClick={() => {
                setTab('browse')
                setActivePlaylist(pl)
              }}
            >
              <span className="sw-playlist-dot" style={{ background: pl.gradient }} aria-hidden="true" />
              <span>{pl.title}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="sw-main">
        <div className="sw-topbar">
          <div className="sw-search-wrap">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input
              type="search"
              className="sw-search-input"
              placeholder="Search artists, songs, or albums…"
              value={query}
              onFocus={() => setTab('search')}
              onChange={e => {
                setTab('search')
                setQuery(e.target.value)
              }}
            />
          </div>
          <div className="sw-topbar-meta">
            <a className="sw-back-link sw-mobile-back" href="/">← iDavid</a>
            <div className="sw-api-badge"><span />Live Catalog</div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'browse' && (
            <motion.div
              key={`browse-${activePlaylist.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <section className="sw-hero">
                <div>
                  <p className="sw-hero-kicker">Featured Playlist</p>
                  <h1>{activePlaylist.title}</h1>
                  <p>{activePlaylist.subtitle} — Live 30-second high-definition previews streamed directly via API integration.</p>
                  <div className="sw-hero-actions">
                    <button
                      type="button"
                      className="sw-btn-primary"
                      onClick={() => tracks[0] && playTrack(tracks[0], tracks)}
                      disabled={tracks.length === 0}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 3.8 16 10 5.5 16.2V3.8Z" /></svg>
                      Play Playlist
                    </button>
                    <button
                      type="button"
                      className="sw-btn-ghost"
                      onClick={() => {
                        if (tracks.length === 0) return
                        setShuffle(true)
                        const pick = tracks[Math.floor(Math.random() * tracks.length)]
                        playTrack(pick, tracks)
                      }}
                    >
                      Shuffle
                    </button>
                  </div>
                </div>
                {tracks[0]?.artwork && (
                  <img className="sw-hero-art" src={tracks[0].artwork} alt={activePlaylist.title} />
                )}
              </section>

              <div className="sw-section-head">
                <h2>Curated Collections</h2>
                <span>4 mixes</span>
              </div>
              <div className="sw-playlist-grid">
                {PLAYLISTS.map(pl => {
                  const fallbackCovers = Object.values(playlistCovers).find(list => list.length > 0) ?? []
                  const covers = (playlistCovers[pl.id]?.length ?? 0) > 0 ? playlistCovers[pl.id] : fallbackCovers
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      className="sw-card"
                      onClick={() => setActivePlaylist(pl)}
                    >
                      <div className="sw-card-cover" style={{ background: pl.cardBg }}>
                        <div className="sw-radio-head">
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" /></svg>
                        </div>
                        <div className="sw-radio-circles">
                          {(covers[1] ?? covers[0]) && <img className="sw-radio-circle is-side is-left" src={covers[1] ?? covers[0]} alt="" />}
                          {covers[0] && <img className="sw-radio-circle is-center" src={covers[0]} alt="" />}
                          {(covers[2] ?? covers[0]) && <img className="sw-radio-circle is-side is-right" src={covers[2] ?? covers[0]} alt="" />}
                        </div>
                        <div className="sw-radio-label">{pl.shortTitle}</div>
                      </div>
                      <div>
                        <div className="sw-card-title">{pl.title}</div>
                        <div className="sw-card-sub">{pl.subtitle}</div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {tab === 'search' && (
          <div className="sw-chips" role="tablist" aria-label="Genres">
            {GENRE_CHIPS.map(chip => (
              <button
                key={chip}
                type="button"
                className={`sw-chip${activeChip === chip && !query.trim() ? ' is-active' : ''}`}
                onClick={() => {
                  setQuery('')
                  setActiveChip(chip)
                }}
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <div className="sw-section-head">
          <h2>
            {tab === 'library'
              ? 'Liked Songs'
              : tab === 'search'
                ? (query.trim() ? `Results for “${query.trim()}”` : `${activeChip} Mix`)
                : 'Tracklist'}
          </h2>
          <span>{loading ? 'Loading…' : `${visibleTracks.length} tracks`}</span>
        </div>

        {error && <p style={{ color: '#ff8a9b', fontSize: 13 }}>{error}</p>}

        {tab === 'library' && visibleTracks.length === 0 ? (
          <p style={{ color: 'var(--sw-muted)', fontSize: 14 }}>
            No liked songs yet. Tap the heart on any track to save it here.
          </p>
        ) : (
          <div className="sw-track-list">
            {visibleTracks.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id
              const isLiked = likedIds.has(track.id)
              return (
                <div
                  key={track.id}
                  className={`sw-track-row${isCurrent ? ' is-active' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => playTrack(track, visibleTracks)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      playTrack(track, visibleTracks)
                    }
                  }}
                >
                  <span className="sw-track-idx">
                    {isCurrent && playing ? (
                      <span className="sw-eq" aria-label="Playing"><i /><i /><i /></span>
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <img className="sw-track-art" src={track.artwork} alt="" loading="lazy" />
                  <div className="sw-track-meta">
                    <div className="sw-track-title">{track.title}</div>
                    <div className="sw-track-artist">{track.artist}</div>
                  </div>
                  <div className="sw-track-album">{track.album}</div>
                  <button
                    type="button"
                    className={`sw-like-btn${isLiked ? ' is-liked' : ''}`}
                    aria-label={isLiked ? `Remove ${track.title} from liked songs` : `Like ${track.title}`}
                    onClick={e => {
                      e.stopPropagation()
                      toggleLike(track)
                    }}
                  >
                    <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.2-9A5.4 5.4 0 0 1 12 6.4 5.4 5.4 0 0 1 21.2 12C19 16.5 12 21 12 21Z" /></svg>
                  </button>
                  <span className="sw-track-dur">{formatTime(track.durationSec)}</span>
                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* Persistent Player Bar */}
      <footer className="sw-player" aria-label="Audio player">
        <div className="sw-player-now">
          {currentTrack ? (
            <>
              <img className="sw-player-art" src={currentTrack.artwork} alt={currentTrack.title} />
              <div className="sw-player-info">
                <div className="sw-player-title">{currentTrack.title}</div>
                <div className="sw-player-artist">{currentTrack.artist}</div>
              </div>
            </>
          ) : (
            <div className="sw-player-info">
              <div className="sw-player-title">Soundwave</div>
              <div className="sw-player-artist">Select a track to play</div>
            </div>
          )}
        </div>

        <div className="sw-player-center">
          <div className="sw-controls">
            <button
              type="button"
              className={`sw-ctrl-btn${shuffle ? ' is-active' : ''}`}
              aria-label="Shuffle"
              onClick={() => setShuffle(v => !v)}
            >
              <svg viewBox="0 0 24 24"><path d="M16 3h5v5h-2V6.41l-4.29 4.3-1.42-1.42L17.59 5H16V3ZM4 6h5.59l2.7 2.7-1.42 1.42L8.76 8H4V6Zm12 15h5v-5h-2v1.59l-4.29-4.3-1.42 1.42L17.59 19H16v2ZM4 18h4.76l7.53-7.53 1.42 1.42L9.59 20H4v-2Z" /></svg>
            </button>
            <button type="button" className="sw-ctrl-btn" aria-label="Previous track" onClick={() => stepTrack(-1)}>
              <svg viewBox="0 0 24 24"><path d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z" /></svg>
            </button>
            <button type="button" className="sw-play-main" aria-label={playing ? 'Pause' : 'Play'} onClick={togglePlay}>
              {playing ? (
                <svg viewBox="0 0 24 24"><path d="M6 5h4v14H6V5Zm8 0h4v14h-4V5Z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5Z" /></svg>
              )}
            </button>
            <button type="button" className="sw-ctrl-btn" aria-label="Next track" onClick={() => stepTrack(1)}>
              <svg viewBox="0 0 24 24"><path d="M16 6h2v12h-2V6Zm-10 0v12l8.5-6L6 6Z" /></svg>
            </button>
            <button
              type="button"
              className={`sw-ctrl-btn${repeat ? ' is-active' : ''}`}
              aria-label="Repeat"
              onClick={() => setRepeat(v => !v)}
            >
              <svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7Zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4Z" /></svg>
            </button>
          </div>
          <div className="sw-progress-row">
            <span className="sw-clock">{formatTime(currentTime)}</span>
            <input
              type="range"
              className="sw-range"
              min={0}
              max={duration || 30}
              step={0.1}
              value={Math.min(currentTime, duration || 30)}
              aria-label="Seek preview"
              onChange={e => {
                const next = Number(e.target.value)
                setCurrentTime(next)
                if (audioRef.current) audioRef.current.currentTime = next
              }}
            />
            <span className="sw-clock">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="sw-player-right">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--sw-muted)' }} aria-hidden="true">
            <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02Z" />
          </svg>
          <input
            type="range"
            className="sw-vol"
            min={0}
            max={1}
            step={0.02}
            value={volume}
            aria-label="Volume"
            onChange={e => setVolume(Number(e.target.value))}
          />
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="sw-mobile-tabs" aria-label="Soundwave mobile navigation">
        <button type="button" className={`sw-mobile-tab${tab === 'browse' ? ' is-active' : ''}`} onClick={() => setTab('browse')}>Browse</button>
        <button type="button" className={`sw-mobile-tab${tab === 'search' ? ' is-active' : ''}`} onClick={() => setTab('search')}>Search</button>
        <button type="button" className={`sw-mobile-tab${tab === 'library' ? ' is-active' : ''}`} onClick={() => setTab('library')}>Liked ({likedTracks.length})</button>
      </nav>
    </div>
  )
}
