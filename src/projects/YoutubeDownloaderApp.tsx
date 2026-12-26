import { useEffect, useRef, useState } from 'react'
import './youtubedownloader.css'

interface VideoFormatItem {
  height: number
  label: string
  ext: string
  size_mb: number | null
  needs_processing: boolean
}

interface AudioFormatItem {
  id: string
  format_type?: 'mp3' | 'm4a'
  label: string
  ext: string
  size_mb: number | null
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

interface ActiveJob {
  key: string
  label: string
  jobId: string
  status: 'preparing' | 'video' | 'audio' | 'merge' | 'done' | 'error'
  progress: number
  error?: string | null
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
  const pollRef = useRef<number | null>(null)

  const [apiBase, setApiBase] = useState<string>(() => {
    if (DEFAULT_API) return DEFAULT_API
    if (typeof window === 'undefined') return 'http://localhost:8010'
    return window.localStorage.getItem('idavid-yt-api-url') || 'http://localhost:8010'
  })
  const [showEndpoint, setShowEndpoint] = useState(false)
  const [vpsOnline, setVpsOnline] = useState<boolean | null>(null)

  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [info, setInfo] = useState<VideoInfo | null>(null)
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'subtitles'>('video')
  const [activeJob, setActiveJob] = useState<ActiveJob | null>(null)

  useEffect(() => {
    document.title = 'YouTube Downloader — Python + yt-dlp'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    return () => {
      if (pollRef.current) window.clearInterval(pollRef.current)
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

  const stopPolling = () => {
    if (pollRef.current) {
      window.clearInterval(pollRef.current)
      pollRef.current = null
    }
  }

  const handleFetchInfo = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleanUrl = url.trim()
    if (!cleanUrl) return
    stopPolling()
    setActiveJob(null)
    setLoading(true)
    setErrorMsg('')
    setActiveTab('video')

    const defaultVideoFormats: VideoFormatItem[] = [
      { height: 1080, label: 'FHD', ext: 'MP4', size_mb: null, needs_processing: true },
      { height: 720, label: 'HD', ext: 'MP4', size_mb: null, needs_processing: true },
      { height: 480, label: 'SD', ext: 'MP4', size_mb: null, needs_processing: true },
      { height: 360, label: 'SD', ext: 'MP4', size_mb: null, needs_processing: true },
      { height: 240, label: 'SD', ext: 'MP4', size_mb: null, needs_processing: true },
      { height: 144, label: 'SD', ext: 'MP4', size_mb: null, needs_processing: true },
    ]
    const defaultAudioFormats: AudioFormatItem[] = [
      { id: 'mp3-192', format_type: 'mp3', label: 'MP3 · 192 kbps', ext: 'MP3', size_mb: null },
      { id: 'm4a-best', format_type: 'm4a', label: 'M4A · 128 kbps AAC', ext: 'M4A', size_mb: null },
      { id: 'mp3-320', format_type: 'mp3', label: 'MP3 · 320 kbps HQ', ext: 'MP3', size_mb: null },
    ]

    // 1. Instant oEmbed preview (~200ms) so results appear right away
    let showedInstant = false
    const oembedPromise = fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(cleanUrl)}&format=json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((oe) => {
        if (!oe) return
        showedInstant = true
        setInfo((prev) =>
          prev ?? {
            id: 'preview',
            title: oe.title || 'YouTube Video',
            channel: oe.author_name || 'YouTube',
            duration: 0,
            thumbnail: oe.thumbnail_url || null,
            video_formats: defaultVideoFormats,
            audio_formats: defaultAudioFormats,
            subtitles: [],
          },
        )
        setLoading(false)
      })
      .catch(() => {})

    // 2. Full VPS metadata enrichment (sizes, views, likes, subtitles) in parallel
    try {
      const clean = apiBase.replace(/\/+$/, '')
      const [res] = await Promise.all([
        fetch(`${clean}/api/info`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: cleanUrl }),
        }),
        oembedPromise,
      ])
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (!showedInstant) {
          throw new Error(data.detail || 'Could not fetch video metadata from VPS.')
        }
        return
      }
      const serverFormats = Array.isArray(data.video_formats) ? (data.video_formats as VideoFormatItem[]) : []
      const mergedFormats =
        serverFormats.length > 1
          ? serverFormats
          : defaultVideoFormats.map((df) => {
              const match = serverFormats.find((sf) => sf.height === df.height)
              return match ? { ...df, ...match } : df
            })

      setInfo({
        ...(data as VideoInfo),
        video_formats: mergedFormats,
      })
      setVpsOnline(true)
    } catch (err) {
      if (!showedInstant) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Could not reach your VPS API. Check that FastAPI is running and CORS/HTTPS is configured.',
        )
      }
    } finally {
      setLoading(false)
    }
  }

  const startPreparedDownload = async (
    formatType: 'mp4' | 'mp3' | 'm4a',
    quality: number,
    key: string,
    label: string,
  ) => {
    if (!info || !url.trim()) return
    stopPolling()
    setErrorMsg('')
    const clean = apiBase.replace(/\/+$/, '')

    try {
      const res = await fetch(`${clean}/api/prepare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim(), format_type: formatType, quality }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.job_id) {
        throw new Error(data.detail || 'Could not start processing job.')
      }

      const jobId = data.job_id as string
      setActiveJob({
        key,
        label,
        jobId,
        status: 'preparing',
        progress: 0,
      })

      pollRef.current = window.setInterval(async () => {
        try {
          const jr = await fetch(`${clean}/api/job/${jobId}`)
          const jd = await jr.json()
          if (!jr.ok) {
            stopPolling()
            setActiveJob(null)
            return
          }

          setActiveJob((prev) =>
            prev
              ? {
                  ...prev,
                  status: jd.status,
                  progress: Math.max(prev.progress, jd.progress ?? 0),
                  error: jd.error,
                }
              : null,
          )

          if (jd.status === 'done') {
            stopPolling()
            const a = document.createElement('a')
            a.href = `${clean}/api/job/${jobId}/file`
            a.download = jd.filename || `${info.title}.${formatType}`
            document.body.appendChild(a)
            a.click()
            a.remove()
            window.setTimeout(() => setActiveJob(null), 2200)
          } else if (jd.status === 'error') {
            stopPolling()
            setErrorMsg(jd.error || 'Processing failed.')
          }
        } catch {
          // keep polling briefly on transient network hiccup
        }
      }, 900)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to start download.')
    }
  }

  const handleStopJob = async () => {
    if (!activeJob) return
    const clean = apiBase.replace(/\/+$/, '')
    const id = activeJob.jobId
    stopPolling()
    setActiveJob(null)
    await fetch(`${clean}/api/job/${id}/cancel`, { method: 'POST' }).catch(() => {})
  }

  const viewsLabel = formatCompactCount(info?.view_count)
  const likesLabel = formatCompactCount(info?.like_count)
  const isBusy = Boolean(activeJob && activeJob.status !== 'done' && activeJob.status !== 'error')

  const stageOrder = ['video', 'audio', 'merge', 'done'] as const
  const activeStageIdx = activeJob ? stageOrder.indexOf(activeJob.status as (typeof stageOrder)[number]) : -1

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
            Videos, Shorts, and Music links work. Paste a link below to merge HD video + audio and download directly.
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
                  stopPolling()
                  setActiveJob(null)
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

              <div className="yt-format-list">
                {activeTab === 'video' &&
                  info.video_formats.map((vf, idx) => {
                    const key = `v-${vf.height}`
                    const isThisJob = activeJob?.key === key
                    const isFirst = idx === 0
                    return (
                      <div key={key} className={`yt-format-card${isThisJob ? ' is-processing' : ''}`}>
                        <div className="yt-format-row">
                          <div className="yt-format-left">
                            <div className="yt-format-top">
                              <strong>{vf.height}p</strong>
                              {vf.needs_processing && <span className="yt-proc-pill">Needs processing</span>}
                            </div>
                            <small>
                              {vf.ext} · {vf.label}
                              {vf.size_mb ? ` · ${vf.size_mb} MB` : ''}
                            </small>
                          </div>

                          {isThisJob ? (
                            <span className="yt-pct-badge">
                              {activeJob.status === 'preparing' ? 'Starting…' : `${activeJob.progress}%`}
                            </span>
                          ) : (
                            <button
                              type="button"
                              className={`yt-row-dl-btn${isFirst ? ' is-primary' : ''}`}
                              onClick={() => startPreparedDownload('mp4', vf.height, key, `${vf.height}p`)}
                              disabled={isBusy}
                            >
                              ↓ Download
                            </button>
                          )}
                        </div>

                        {isThisJob && (
                          <div className="yt-proc-panel">
                            <div className="yt-proc-head">
                              <span>
                                {activeJob.status === 'preparing' ? (
                                  `Starting ${activeJob.label} processing…`
                                ) : (
                                  <>
                                    Processing {activeJob.label} <strong>{activeJob.progress}%</strong>
                                  </>
                                )}
                              </span>
                              <button type="button" className="yt-stop-btn" onClick={handleStopJob}>
                                ■ Stop
                              </button>
                            </div>
                            <div className="yt-proc-track">
                              <div
                                className={`yt-proc-fill${activeJob.status === 'preparing' ? ' is-preparing' : ''}`}
                                style={{
                                  width: activeJob.status === 'preparing' ? '36%' : `${activeJob.progress}%`,
                                }}
                              />
                            </div>
                            <div className="yt-proc-stages">
                              {stageOrder.map((st, sIdx) => (
                                <span
                                  key={st}
                                  className={
                                    sIdx < activeStageIdx
                                      ? 'is-done'
                                      : sIdx === activeStageIdx
                                        ? 'is-current'
                                        : ''
                                  }
                                >
                                  ● {st[0].toUpperCase() + st.slice(1)}
                                </span>
                              ))}
                            </div>
                            <p className="yt-proc-note">
                              This file is prepared before download. Keep this tab open.
                            </p>
                          </div>
                        )}
                      </div>
                    )
                  })}

                {activeTab === 'audio' &&
                  info.audio_formats.map((af, idx) => {
                    const key = `a-${af.id}`
                    const isThisJob = activeJob?.key === key
                    const fmt = af.format_type || 'mp3'
                    return (
                      <div key={key} className={`yt-format-card${isThisJob ? ' is-processing' : ''}`}>
                        <div className="yt-format-row">
                          <div className="yt-format-left">
                            <div className="yt-format-top">
                              <strong>{af.label}</strong>
                            </div>
                            <small>
                              {af.ext}
                              {af.size_mb ? ` · ${af.size_mb} MB` : ''}
                            </small>
                          </div>

                          {isThisJob ? (
                            <span className="yt-pct-badge">
                              {activeJob.status === 'preparing' ? 'Starting…' : `${activeJob.progress}%`}
                            </span>
                          ) : (
                            <button
                              type="button"
                              className={`yt-row-dl-btn${idx === 0 ? ' is-primary' : ''}`}
                              onClick={() => startPreparedDownload(fmt, 720, key, af.label)}
                              disabled={isBusy}
                            >
                              ↓ Download
                            </button>
                          )}
                        </div>

                        {isThisJob && (
                          <div className="yt-proc-panel">
                            <div className="yt-proc-head">
                              <span>
                                {activeJob.status === 'preparing' ? (
                                  `Starting ${activeJob.label} processing…`
                                ) : (
                                  <>
                                    Processing {activeJob.label} <strong>{activeJob.progress}%</strong>
                                  </>
                                )}
                              </span>
                              <button type="button" className="yt-stop-btn" onClick={handleStopJob}>
                                ■ Stop
                              </button>
                            </div>
                            <div className="yt-proc-track">
                              <div
                                className={`yt-proc-fill${activeJob.status === 'preparing' ? ' is-preparing' : ''}`}
                                style={{
                                  width: activeJob.status === 'preparing' ? '36%' : `${activeJob.progress}%`,
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}

                {activeTab === 'subtitles' &&
                  (info.subtitles.length > 0 ? (
                    info.subtitles.map((sub) => (
                      <div key={sub.lang} className="yt-format-card">
                        <div className="yt-format-row">
                          <div className="yt-format-left">
                            <div className="yt-format-top">
                              <strong>{sub.name}</strong>
                            </div>
                            <small>Language code: {sub.lang}</small>
                          </div>
                          {sub.direct_url ? (
                            <a
                              className="yt-row-dl-btn"
                              href={sub.direct_url}
                              download={`${info.title}.${sub.lang}.vtt`}
                            >
                              ↓ Download
                            </a>
                          ) : (
                            <span className="yt-proc-pill">Available</span>
                          )}
                        </div>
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
                  stopPolling()
                  setActiveJob(null)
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
              Powered by <code>yt-dlp</code> + <code>ffmpeg</code> ·{' '}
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
