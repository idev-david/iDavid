import { useEffect, useState } from 'react'
import './youtubedownloader.css'

interface VideoFormatItem {
  height: number
  label: string
  ext: string
  size_mb: number | null
  has_audio: boolean
  direct_url: string
}

interface AudioFormatItem {
  id: string
  label: string
  ext: string
  size_mb: number | null
  direct_url: string
}

interface SubtitleItem {
  lang: string
  name: string
  direct_url?: string
}

interface VideoInfo {
  id: string
  title: string
  channel: string
  description?: string
  duration: number
  view_count?: number | null
  like_count?: number | null
  thumbnail: string | null
  video_formats: VideoFormatItem[]
  audio_formats: AudioFormatItem[]
  subtitles: SubtitleItem[]
}

function formatDuration(seconds: number) {
  if (!seconds || seconds <= 0) return '0:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${m}:${String(s).padStart(2, '0')}`
}

function formatCompactCount(val?: number | null) {
  if (!val || val <= 0) return null
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`
  if (val >= 1_000) return `${Math.round(val / 1_000)}K`
  return String(val)
}

const DEFAULT_API = (import.meta.env.VITE_YT_API_URL as string | undefined)?.replace(/\/+$/, '') || ''

export default function YoutubeDownloaderApp() {
  const [apiBase, setApiBase] = useState<string>(() => {
    if (DEFAULT_API) return DEFAULT_API
    if (typeof window === 'undefined') return 'http://localhost:8000'
    return window.localStorage.getItem('idavid-yt-api-url') || 'http://localhost:8000'
  })
  const [showEndpoint, setShowEndpoint] = useState(false)
  const [vpsOnline, setVpsOnline] = useState<boolean | null>(null)

  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [info, setInfo] = useState<VideoInfo | null>(null)
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'subtitles'>('video')
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null)

  useEffect(() => {
    document.title = 'YouTube Downloader — Python + yt-dlp'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    let active = true
    const clean = apiBase.replace(/\/+$/, '')
    if (!clean) {
      setVpsOnline(false)
      return
    }
    fetch(`${clean}/health`)
      .then((r) => r.ok)
      .then((ok) => {
        if (active) setVpsOnline(ok)
      })
      .catch(() => {
        if (active) setVpsOnline(false)
      })
    return () => {
      active = false
    }
  }, [apiBase])

  const saveApiBase = (next: string) => {
    const clean = next.trim().replace(/\/+$/, '')
    setApiBase(clean)
    try {
      window.localStorage.setItem('idavid-yt-api-url', clean)
    } catch {
      // ignore storage errors
    }
  }

  const handleFetchInfo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim()) return
    setLoading(true)
    setErrorMsg('')
    setInfo(null)
    setActiveTab('video')

    try {
      const clean = apiBase.replace(/\/+$/, '')
      const res = await fetch(`${clean}/api/info`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.detail || 'Could not fetch video metadata from VPS.')
      }
      setInfo(data as VideoInfo)
      setVpsOnline(true)
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not reach your VPS API. Check that FastAPI is running and CORS/HTTPS is configured.',
      )
    } finally {
      setLoading(false)
    }
  }

  const triggerDirectDownload = (directUrl: string, key: string, ext = 'mp4') => {
    if (!directUrl) return
    setDownloadingKey(key)

    const safeTitle = (info?.title || 'youtube-video').replace(/[\\/:*?"<>|]+/g, '').trim() || 'youtube-video'
    let finalUrl = directUrl
    try {
      const parsed = new URL(directUrl)
      if (!parsed.searchParams.has('title')) {
        parsed.searchParams.set('title', safeTitle)
      }
      finalUrl = parsed.toString()
    } catch {
      // keep original URL if parsing fails
    }

    const a = document.createElement('a')
    a.href = finalUrl
    a.download = `${safeTitle}.${ext.toLowerCase()}`
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()

    window.setTimeout(() => setDownloadingKey(null), 1200)
  }

  const viewsLabel = formatCompactCount(info?.view_count)
  const likesLabel = formatCompactCount(info?.like_count)

  return (
    <div className="yt-app">
      <div className="yt-ambient-grid" aria-hidden="true" />
      <div className="yt-ambient-glow" aria-hidden="true" />

      <header className="yt-topbar">
        <a className="yt-back-pill" href="/">
          ← iDavid
        </a>

        <div className="yt-brand">
          <span className="yt-brand-mark" aria-hidden="true">▷</span>
          <strong>YTDL</strong>
          <button
            type="button"
            className={`yt-status-pill${vpsOnline ? ' is-online' : ''}`}
            onClick={() => setShowEndpoint((s) => !s)}
            title="Configure VPS API URL"
          >
            <i />
            {vpsOnline ? 'VPS CONNECTED' : 'CONFIGURE VPS'}
          </button>
        </div>
      </header>

      <main className="yt-shell">
        <section className="yt-hero">
          <span className="yt-eyebrow">PYTHON · FASTAPI · YT-DLP · FFMPEG</span>
          <h1>YouTube Downloader</h1>
          <p>
            Videos, Shorts, and Music links work. Paste a link below to stream HD MP4 or MP3 directly from your VPS.
          </p>
        </section>

        <section className="yt-glass-card">
          {showEndpoint && (
            <div className="yt-endpoint-bar">
              <label htmlFor="yt-vps-url">VPS API Endpoint</label>
              <div className="yt-endpoint-row">
                <input
                  id="yt-vps-url"
                  type="url"
                  value={apiBase}
                  onChange={(e) => saveApiBase(e.target.value)}
                  placeholder="https://yt-api.idavid.dev"
                />
                <button type="button" onClick={() => setShowEndpoint(false)}>
                  Done
                </button>
              </div>
            </div>
          )}

          <form className="yt-search-form" onSubmit={handleFetchInfo}>
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube video or Shorts URL…"
            />
            {url && (
              <button
                type="button"
                className="yt-clear-btn"
                onClick={() => {
                  setUrl('')
                  setInfo(null)
                  setErrorMsg('')
                }}
              >
                × Clear
              </button>
            )}
            <button type="submit" disabled={loading}>
              {loading ? 'Fetching…' : '↓ Download'}
            </button>
          </form>

          {errorMsg && <div className="yt-error-box">{errorMsg}</div>}

          {info && (
            <div className="yt-details-wrap">
              {/* Media Summary Row */}
              <div className="yt-media-preview">
                {info.thumbnail && <img src={info.thumbnail} alt={info.title} />}
                <div className="yt-media-meta">
                  <span className="yt-channel-name">{info.channel}</span>
                  <strong>{info.title}</strong>
                  {info.description && <p className="yt-media-desc">{info.description}</p>}
                  <div className="yt-stats-row">
                    <span>🕒 {formatDuration(info.duration)}</span>
                    {viewsLabel && <span>👁 {viewsLabel}</span>}
                    {likesLabel && <span>♡ {likesLabel}</span>}
                  </div>
                </div>
              </div>

              {/* 3 Tabs: Video / Audio / Subtitles */}
              <div className="yt-tabs-bar" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'video'}
                  className={activeTab === 'video' ? 'is-active' : ''}
                  onClick={() => setActiveTab('video')}
                >
                  Video <span>{info.video_formats.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'audio'}
                  className={activeTab === 'audio' ? 'is-active' : ''}
                  onClick={() => setActiveTab('audio')}
                >
                  Audio <span>{info.audio_formats.length}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'subtitles'}
                  className={activeTab === 'subtitles' ? 'is-active' : ''}
                  onClick={() => setActiveTab('subtitles')}
                >
                  Subtitles <span>{info.subtitles.length}</span>
                </button>
              </div>

              {/* Stacked Format Rows */}
              <div className="yt-format-list">
                {activeTab === 'video' &&
                  info.video_formats.map((vf, idx) => {
                    const key = `v-${vf.height}`
                    const isFirst = idx === 0
                    return (
                      <div key={key} className="yt-format-row">
                        <div className="yt-format-left">
                          <div className="yt-format-top">
                            <strong>{vf.height}p</strong>
                            <span className="yt-proc-pill">
                              {vf.has_audio ? 'Video + Audio' : 'Video only (Direct)'}
                            </span>
                          </div>
                          <small>
                            {vf.ext} · {vf.label}
                            {vf.size_mb ? ` · ${vf.size_mb} MB` : ''}
                          </small>
                        </div>
                        <button
                          type="button"
                          className={`yt-row-dl-btn${isFirst ? ' is-primary' : ''}`}
                          onClick={() => triggerDirectDownload(vf.direct_url, key, vf.ext)}
                          disabled={downloadingKey === key}
                        >
                          {downloadingKey === key ? 'Opening…' : '↓ Download'}
                        </button>
                      </div>
                    )
                  })}

                {activeTab === 'audio' &&
                  info.audio_formats.map((af, idx) => {
                    const key = `a-${af.id}`
                    return (
                      <div key={key} className="yt-format-row">
                        <div className="yt-format-left">
                          <div className="yt-format-top">
                            <strong>{af.label}</strong>
                          </div>
                          <small>
                            {af.ext}
                            {af.size_mb ? ` · ${af.size_mb} MB` : ''}
                          </small>
                        </div>
                        <button
                          type="button"
                          className={`yt-row-dl-btn${idx === 0 ? ' is-primary' : ''}`}
                          onClick={() => triggerDirectDownload(af.direct_url, key, af.ext)}
                          disabled={downloadingKey === key}
                        >
                          {downloadingKey === key ? 'Opening…' : '↓ Download'}
                        </button>
                      </div>
                    )
                  })}

                {activeTab === 'subtitles' &&
                  (info.subtitles.length > 0 ? (
                    info.subtitles.map((sub) => (
                      <div key={sub.lang} className="yt-format-row">
                        <div className="yt-format-left">
                          <div className="yt-format-top">
                            <strong>{sub.name}</strong>
                          </div>
                          <small>Language code: {sub.lang}</small>
                        </div>
                        {sub.direct_url ? (
                          <button
                            type="button"
                            className="yt-row-dl-btn"
                            onClick={() => triggerDirectDownload(sub.direct_url!, `sub-${sub.lang}`, 'vtt')}
                          >
                            ↓ Download
                          </button>
                        ) : (
                          <span className="yt-proc-pill">Available</span>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="yt-empty-tab">No creator-uploaded subtitles found for this video.</div>
                  ))}
              </div>

              <button
                type="button"
                className="yt-another-btn"
                onClick={() => {
                  setUrl('')
                  setInfo(null)
                  setErrorMsg('')
                }}
              >
                🔗 Download another video
              </button>
            </div>
          )}

          {!info && !errorMsg && (
            <div className="yt-hint-foot">
              Powered by <code>yt-dlp</code> + <code>ffmpeg</code> on your VPS ·{' '}
              <button type="button" onClick={() => setShowEndpoint((s) => !s)}>
                Endpoint: {apiBase || 'Not set'}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
