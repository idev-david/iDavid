import { useEffect, useState } from 'react'
import './youtubedownloader.css'

interface VideoInfo {
  id: string
  title: string
  channel: string
  duration: number
  thumbnail: string | null
  qualities: number[]
}

function formatDuration(seconds: number) {
  if (!seconds || seconds <= 0) return '0:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${m}:${String(s).padStart(2, '0')}`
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
  const [downloading, setDownloading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [info, setInfo] = useState<VideoInfo | null>(null)
  const [formatType, setFormatType] = useState<'mp4' | 'mp3'>('mp4')
  const [quality, setQuality] = useState<number>(1080)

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
      if (Array.isArray(data.qualities) && data.qualities.length > 0) {
        setQuality(data.qualities.includes(1080) ? 1080 : data.qualities[0])
      }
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

  const handleDownload = () => {
    if (!info || !url.trim()) return
    setDownloading(true)
    const clean = apiBase.replace(/\/+$/, '')
    const params = new URLSearchParams({
      url: url.trim(),
      format_type: formatType,
      quality: String(quality),
    })
    const downloadUrl = `${clean}/api/download?${params.toString()}`
    const a = document.createElement('a')
    a.href = downloadUrl
    a.download = `${info.title}.${formatType}`
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.setTimeout(() => setDownloading(false), 1800)
  }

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
            Extract 1080p/4K MP4 video or 192kbps MP3 audio directly through your own VPS worker—no third-party ads or
            watermarks.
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
                  placeholder="https://yt-api.yourdomain.com"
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
            <button type="submit" disabled={loading}>
              {loading ? 'Fetching…' : 'Fetch Video'}
            </button>
          </form>

          {errorMsg && <div className="yt-error-box">{errorMsg}</div>}

          {info && (
            <div className="yt-result-card">
              <div className="yt-media-preview">
                {info.thumbnail && <img src={info.thumbnail} alt={info.title} />}
                <div className="yt-media-meta">
                  <strong>{info.title}</strong>
                  <span>
                    {info.channel} · {formatDuration(info.duration)}
                  </span>
                </div>
              </div>

              <div className="yt-controls-row">
                <div className="yt-format-switch" role="group" aria-label="Format">
                  <button
                    type="button"
                    className={formatType === 'mp4' ? 'is-active' : ''}
                    onClick={() => setFormatType('mp4')}
                  >
                    MP4 Video
                  </button>
                  <button
                    type="button"
                    className={formatType === 'mp3' ? 'is-active' : ''}
                    onClick={() => setFormatType('mp3')}
                  >
                    MP3 Audio
                  </button>
                </div>

                {formatType === 'mp4' && (
                  <select
                    className="yt-quality-select"
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                  >
                    {info.qualities.map((q) => (
                      <option key={q} value={q}>
                        {q}p HD
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <button type="button" className="yt-download-btn" onClick={handleDownload} disabled={downloading}>
                {downloading
                  ? 'Starting VPS Stream…'
                  : formatType === 'mp3'
                    ? 'Download MP3 (192kbps)'
                    : `Download MP4 (${quality}p)`}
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
