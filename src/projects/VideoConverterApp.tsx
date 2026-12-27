import { useEffect, useRef, useState } from 'react'
import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'
import './videoconverter.css'

type OutputMode = 'remux-mp4' | 'transcode-mp4' | 'webm' | 'gif' | 'mp3'
type ConvertStatus = 'idle' | 'loading-engine' | 'converting' | 'done' | 'error'

const OUTPUT_MODES: Array<{ id: OutputMode; short: string; label: string; ext: string; mime: string }> = [
  { id: 'remux-mp4', short: 'MP4 · Remux', label: 'MP4 (Remux · Lossless)', ext: 'mp4', mime: 'video/mp4' },
  { id: 'transcode-mp4', short: 'MP4 · H.264', label: 'MP4 (H.264 + AAC)', ext: 'mp4', mime: 'video/mp4' },
  { id: 'webm', short: 'WebM', label: 'WebM (VP8)', ext: 'webm', mime: 'video/webm' },
  { id: 'gif', short: 'GIF · Clip', label: 'GIF (Max 10s)', ext: 'gif', mime: 'image/gif' },
  { id: 'mp3', short: 'MP3 Audio', label: 'MP3 (Audio Only)', ext: 'mp3', mime: 'audio/mpeg' },
]

const FAQS = [
  {
    q: 'How does local conversion work without uploading?',
    a: 'FFmpeg compiled to WebAssembly runs inside an isolated browser Web Worker on your machine. Your file is read via the local File API, processed on your CPU, and saved straight back to disk.',
  },
  {
    q: 'What is remuxing vs re-encoding?',
    a: 'Remuxing (-c copy) moves H.264/HEVC video and audio streams into an MP4 container without altering pixels, lossless and finished in seconds. Incompatible audio tracks automatically fall back to local AAC transcoding.',
  },
  {
    q: 'Is there a file size limit?',
    a: 'No upload limits or watermarks. Because processing runs in browser memory (WASM), files up to ~1.5 GB convert smoothly on modern devices.',
  },
]

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function VideoConverterApp() {
  const ffmpegRef = useRef<FFmpeg | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [mode, setMode] = useState<OutputMode>('remux-mp4')
  const [gifStart, setGifStart] = useState<number>(0)
  const [gifDuration, setGifDuration] = useState<number>(5)
  const [status, setStatus] = useState<ConvertStatus>('idle')
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [outputUrl, setOutputUrl] = useState<string | null>(null)
  const [outputName, setOutputName] = useState('')
  const [outputSize, setOutputSize] = useState(0)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    document.title = 'LocalMux - Local Video Converter'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    return () => {
      if (outputUrl) URL.revokeObjectURL(outputUrl)
    }
  }, [outputUrl])

  const loadFfmpeg = async () => {
    if (ffmpegRef.current && ffmpegRef.current.loaded) return ffmpegRef.current
    setStatus('loading-engine')
    setStatusText('Initializing local WASM worker (~30 MB, cached)…')

    const ffmpeg = new FFmpeg()
    ffmpeg.on('progress', ({ progress: p }) => {
      const pct = Math.max(0, Math.min(100, Math.round(p * 100)))
      setProgress(pct)
    })

    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm'
    await ffmpeg.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    })

    ffmpegRef.current = ffmpeg
    return ffmpeg
  }

  const handleSelectFile = (selected: File | null) => {
    if (!selected) return
    if (outputUrl) {
      URL.revokeObjectURL(outputUrl)
      setOutputUrl(null)
    }
    setFile(selected)
    setStatus('idle')
    setProgress(0)
    setErrorMsg('')
    setStatusText('')
  }

  const handleConvert = async () => {
    if (!file) return
    const started = performance.now()
    setErrorMsg('')
    setProgress(0)

    try {
      const ffmpeg = await loadFfmpeg()
      setStatus('converting')

      const ext = file.name.split('.').pop()?.toLowerCase() || 'mkv'
      const inputName = `input.${ext}`
      const selectedMode = OUTPUT_MODES.find((m) => m.id === mode) ?? OUTPUT_MODES[0]
      const outFile = `output.${selectedMode.ext}`
      const baseTitle = file.name.replace(/\.[^.]+$/, '') || 'converted'

      setStatusText('Inspecting local media streams…')
      await ffmpeg.writeFile(inputName, await fetchFile(file))

      let probeLog = ''
      const onLog = ({ message }: { message: string }) => {
        probeLog += `${message}\n`
      }
      ffmpeg.on('log', onLog)
      await ffmpeg.exec(['-i', inputName]).catch(() => 1)
      ffmpeg.off('log', onLog)

      const isHevc = /Video:\s*hevc/i.test(probeLog) || /x265|hevc|h\.?265/i.test(file.name)
      const hasAudio = /Audio:/i.test(probeLog)
      const audioCompat = /Audio:\s*(aac|mp3|alac)/i.test(probeLog)
      const tagArgs = isHevc ? ['-tag:v', 'hvc1'] : []
      const mapArgs = ['-map', '0:v:0', '-map', '0:a:0?', '-sn', '-dn']

      let code = 1
      if (mode === 'remux-mp4') {
        if (!hasAudio || audioCompat) {
          setStatusText('Remuxing streams losslessly into QuickTime-ready MP4…')
          code = await ffmpeg.exec([
            '-i', inputName,
            ...mapArgs,
            '-c:v', 'copy',
            '-c:a', 'copy',
            ...tagArgs,
            '-movflags', '+faststart',
            outFile,
          ])
        }
        if (code !== 0) {
          setStatusText('Converting audio to AAC (keeping original video)…')
          code = await ffmpeg.exec([
            '-i', inputName,
            ...mapArgs,
            '-c:v', 'copy',
            '-c:a', 'aac',
            '-b:a', '192k',
            ...tagArgs,
            '-movflags', '+faststart',
            outFile,
          ])
        }
        if (code !== 0) {
          setStatusText('Transcoding video to H.264 + AAC locally…')
          code = await ffmpeg.exec([
            '-i', inputName,
            ...mapArgs,
            '-c:v', 'libx264',
            '-preset', 'ultrafast',
            '-pix_fmt', 'yuv420p',
            '-c:a', 'aac',
            '-b:a', '192k',
            '-movflags', '+faststart',
            outFile,
          ])
        }
      } else if (mode === 'transcode-mp4') {
        setStatusText('Transcoding to H.264 + AAC locally…')
        code = await ffmpeg.exec([
          '-i', inputName,
          ...mapArgs,
          '-c:v', 'libx264',
          '-preset', 'ultrafast',
          '-pix_fmt', 'yuv420p',
          '-c:a', 'aac',
          '-b:a', '192k',
          '-movflags', '+faststart',
          outFile,
        ])
      } else if (mode === 'webm') {
        setStatusText('Encoding WebM locally…')
        code = await ffmpeg.exec(['-i', inputName, ...mapArgs, '-c:v', 'libvpx', '-b:v', '1M', '-c:a', 'libvorbis', outFile])
      } else if (mode === 'gif') {
        const startSec = Math.max(0, Number.isFinite(gifStart) ? gifStart : 0)
        const durSec = Math.max(1, Math.min(10, Number.isFinite(gifDuration) ? gifDuration : 5))
        setStatusText(`Rendering ${durSec}s GIF locally (480p · 12 fps)…`)
        code = await ffmpeg.exec([
          '-ss', String(startSec),
          '-t', String(durSec),
          '-i', inputName,
          '-vf', 'fps=12,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse',
          '-loop', '0',
          outFile,
        ])
      } else {
        setStatusText('Extracting MP3 audio locally…')
        code = await ffmpeg.exec(['-i', inputName, '-vn', '-c:a', 'libmp3lame', '-q:a', '2', outFile])
      }

      if (code !== 0) {
        throw new Error('FFmpeg could not process this file format in the browser.')
      }

      const data = await ffmpeg.readFile(outFile)
      const bytes = data instanceof Uint8Array ? new Uint8Array(data) : new TextEncoder().encode(String(data))
      const blob = new Blob([bytes.buffer], { type: selectedMode.mime })
      const url = URL.createObjectURL(blob)

      if (outputUrl) URL.revokeObjectURL(outputUrl)
      setOutputUrl(url)
      setOutputName(`${baseTitle}.${selectedMode.ext}`)
      setOutputSize(bytes.byteLength)
      setElapsedMs(Math.round(performance.now() - started))
      setProgress(100)
      setStatus('done')
      setStatusText('Complete · 100% local')

      await ffmpeg.deleteFile(inputName).catch(() => {})
      await ffmpeg.deleteFile(outFile).catch(() => {})
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Local conversion failed.')
    }
  }

  return (
    <div className="vc-app">
      <div className="vc-ambient-grid" aria-hidden="true" />
      <div className="vc-ambient-glow" aria-hidden="true" />

      {/* Minimal Top Bar */}
      <header className="vc-topbar">
        <a className="vc-back-pill" href="/">
          ← iDavid
        </a>

        <div className="vc-brand">
          <span className="vc-brand-mark" aria-hidden="true">◈</span>
          <strong>LOCALMUX</strong>
          <span className="vc-status-pill">
            <i />
            ON-DEVICE WASM
          </span>
        </div>
      </header>

      <main className="vc-shell">
        {/* Futuristic Minimalist Hero */}
        <section className="vc-hero">
          <span className="vc-eyebrow">ZERO-UPLOAD · WEBASSEMBLY ENGINE</span>
          <h1>Local Video Converter</h1>
          <p>
            Remux MKV, WebM, MOV, or AVI to MP4 directly inside your browser. Lossless stream copy when compatible, so your
            files never leave your device.
          </p>
        </section>

        {/* Glass Dropzone Workspace */}
        <section className="vc-glass-card">
          <div className="vc-tool-switch" role="tablist" aria-label="Converter mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode !== 'gif'}
              className={mode !== 'gif' ? 'is-active' : ''}
              onClick={() => {
                if (mode === 'gif') {
                  setMode('remux-mp4')
                  setStatus('idle')
                }
              }}
              disabled={status === 'loading-engine' || status === 'converting'}
            >
              Video Converter
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'gif'}
              className={mode === 'gif' ? 'is-active' : ''}
              onClick={() => {
                setMode('gif')
                setStatus('idle')
              }}
              disabled={status === 'loading-engine' || status === 'converting'}
            >
              Video to GIF <span className="vc-switch-tag">Max 10s</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/*,.mkv,.avi,.mov,.webm,.flv,.mp4"
            className="vc-sr-only"
            onChange={(e) => handleSelectFile(e.target.files?.[0] ?? null)}
          />

          <div
            className={`vc-dropzone${dragOver ? ' is-dragover' : ''}${file ? ' has-file' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragOver(false)
              handleSelectFile(e.dataTransfer.files?.[0] ?? null)
            }}
            onClick={() => {
              if (!file) fileInputRef.current?.click()
            }}
          >
            {!file ? (
              <div className="vc-drop-empty">
                <div className="vc-drop-orb" aria-hidden="true">
                  <span>↑</span>
                </div>
                <p className="vc-drop-title">
                  {mode === 'gif' ? 'Drop a video to turn into a GIF, or ' : 'Drop a video here, or '}
                  <button
                    type="button"
                    className="vc-browse-link"
                    onClick={(e) => {
                      e.stopPropagation()
                      fileInputRef.current?.click()
                    }}
                  >
                    browse
                  </button>
                </p>
                <div className="vc-format-pills">
                  {mode === 'gif' ? (
                    <>
                      <span>MP4</span>
                      <span>MKV</span>
                      <span>MOV</span>
                      <span>WEBM</span>
                      <span>→ GIF</span>
                    </>
                  ) : (
                    <>
                      <span>MKV</span>
                      <span>WEBM</span>
                      <span>MOV</span>
                      <span>AVI</span>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="vc-file-workspace" onClick={(e) => e.stopPropagation()}>
                <div className="vc-file-row">
                  <div className="vc-file-meta">
                    <span className="vc-file-icon" aria-hidden="true">▶</span>
                    <div>
                      <strong>{file.name}</strong>
                      <small>{formatBytes(file.size)} · Buffered locally</small>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="vc-change-btn"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={status === 'loading-engine' || status === 'converting'}
                  >
                    Replace
                  </button>
                </div>

                {mode !== 'gif' && (
                  <div className="vc-mode-pills" role="group" aria-label="Output format">
                    {OUTPUT_MODES.filter((m) => m.id !== 'gif').map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={`vc-mode-chip${mode === m.id ? ' is-active' : ''}`}
                        onClick={() => setMode(m.id)}
                        disabled={status === 'loading-engine' || status === 'converting'}
                      >
                        {m.short}
                      </button>
                    ))}
                  </div>
                )}

                {mode === 'gif' && (
                  <div className="vc-gif-controls">
                    <label>
                      <span>Start (sec)</span>
                      <input
                        type="number"
                        min={0}
                        step={1}
                        value={gifStart}
                        onChange={(e) => setGifStart(Math.max(0, Number(e.target.value) || 0))}
                        disabled={status === 'loading-engine' || status === 'converting'}
                      />
                    </label>
                    <label>
                      <span>Duration (max 10s): <strong>{gifDuration}s</strong></span>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        step={1}
                        value={gifDuration}
                        onChange={(e) => setGifDuration(Number(e.target.value))}
                        disabled={status === 'loading-engine' || status === 'converting'}
                      />
                    </label>
                  </div>
                )}

                {(status === 'loading-engine' || status === 'converting') && (
                  <div className="vc-progress-box">
                    <div className="vc-progress-head">
                      <span>{statusText}</span>
                      <strong>{progress}%</strong>
                    </div>
                    <div className="vc-progress-track">
                      <div className="vc-progress-fill" style={{ width: `${Math.max(6, progress)}%` }} />
                    </div>
                  </div>
                )}

                {status === 'error' && <div className="vc-error-box">{errorMsg}</div>}

                {status === 'done' && outputUrl && (
                  <div className="vc-result-box">
                    <div className="vc-result-meta">
                      <strong>✓ {outputName}</strong>
                      <small>
                        {formatBytes(outputSize)} · {(elapsedMs / 1000).toFixed(2)}s · Local
                      </small>
                    </div>
                    {mode === 'gif' ? (
                      <img className="vc-preview-player" src={outputUrl} alt="Converted GIF preview" />
                    ) : mode !== 'mp3' ? (
                      <video className="vc-preview-player" src={outputUrl} controls />
                    ) : (
                      <audio className="vc-preview-audio" src={outputUrl} controls />
                    )}
                    <div className="vc-result-actions">
                      <a className="vc-download-btn" href={outputUrl} download={outputName}>
                        Download {outputName}
                      </a>
                      <button type="button" className="vc-secondary-btn" onClick={handleConvert}>
                        Re-run
                      </button>
                    </div>
                  </div>
                )}

                {status !== 'done' && (
                  <button
                    type="button"
                    className="vc-convert-btn"
                    onClick={handleConvert}
                    disabled={status === 'loading-engine' || status === 'converting'}
                  >
                    {status === 'loading-engine'
                      ? 'Initializing WASM…'
                      : status === 'converting'
                        ? 'Processing Locally…'
                        : 'Convert Locally'}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="vc-privacy-foot">
            <span aria-hidden="true">🛡</span> Converted locally. Videos never leave your device
          </div>
        </section>

        {/* Minimal 3-Tile Specs */}
        <section className="vc-specs-grid">
          <div className="vc-spec-tile">
            <span>01</span>
            <strong>Lossless Remux</strong>
            <p>Copies H.264/HEVC streams without re-encoding pixels.</p>
          </div>
          <div className="vc-spec-tile">
            <span>02</span>
            <strong>Web Worker WASM</strong>
            <p>FFmpeg runs on your CPU in an isolated browser thread.</p>
          </div>
          <div className="vc-spec-tile">
            <span>03</span>
            <strong>Zero Upload</strong>
            <p>No servers, no queues, no watermarks, no telemetry.</p>
          </div>
        </section>

        {/* Minimal FAQ Accordion */}
        <section className="vc-faq-wrap">
          {FAQS.map((item, idx) => {
            const open = openFaq === idx
            return (
              <div key={item.q} className={`vc-faq-item${open ? ' is-open' : ''}`}>
                <button type="button" className="vc-faq-q" onClick={() => setOpenFaq(open ? null : idx)}>
                  <span>{item.q}</span>
                  <span className="vc-faq-plus">{open ? '−' : '+'}</span>
                </button>
                {open && <p className="vc-faq-a">{item.a}</p>}
              </div>
            )
          })}
        </section>
      </main>
    </div>
  )
}
