import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

interface ProjectInquiryModalProps {
  open: boolean
  onClose: () => void
}

const PROJECT_TYPES = [
  'Web App / SaaS',
  'Mobile App (iOS / Android)',
  'AI / Automation',
  '3D / Interactive Web',
  'Other',
]

export function ProjectInquiryModal({ open, onClose }: ProjectInquiryModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0])
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSending(true)
    setErrorMsg('')
    setFallbackMailto(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          message: message.trim(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (data.fallbackMailto) setFallbackMailto(data.fallbackMailto)
        throw new Error(data.error || 'Could not send inquiry.')
      }
      setSent(true)
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSending(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="inquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="inquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inquiry-head">
              <div>
                <p className="inquiry-eyebrow">
                  Direct to <span className="inquiry-email-highlight">HELLO@IDAVID.DEV</span>
                </p>
                <h3 id="inquiry-title">Let’s build your project</h3>
              </div>
              <button type="button" className="inquiry-close" onClick={onClose} aria-label="Close modal">
                ×
              </button>
            </div>

            {sent ? (
              <div className="inquiry-success">
                <div className="inquiry-success-icon" aria-hidden="true">✓</div>
                <h4>Inquiry sent</h4>
                <p>Thanks for reaching out, your message has been delivered to hello@idavid.dev. I’ll reply soon.</p>
                <button
                  type="button"
                  className="built-btn built-btn-primary"
                  onClick={() => {
                    setSent(false)
                    onClose()
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="inquiry-row">
                  <label className="inquiry-field">
                    <span>Your Name</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                    />
                  </label>
                  <label className="inquiry-field">
                    <span>Your Email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="inquiry-field">
                  <span>Project Type</span>
                  <select value={projectType} onChange={(e) => setProjectType(e.target.value)}>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="inquiry-field">
                  <span>Tell me about your project</span>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What are we building, timeline, and key goals..."
                  />
                </label>

                {errorMsg && (
                  <div className="inquiry-error">
                    <span>{errorMsg}</span>
                    {fallbackMailto && (
                      <a href={fallbackMailto} className="inquiry-fallback-link">
                        Open in Mail app instead ↗
                      </a>
                    )}
                  </div>
                )}

                <button type="submit" className="built-btn built-btn-primary inquiry-submit" disabled={sending}>
                  {sending ? 'Sending to hello@idavid.dev…' : 'Send Inquiry ↗'}
                </button>

                <div className="inquiry-alt-contacts">
                  <span className="inquiry-alt-label">Or reach me directly</span>
                  <div className="inquiry-alt-grid">
                    <a
                      className="inquiry-alt-pill is-whatsapp"
                      href="https://wa.me/2349162825597"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <svg className="inquiry-alt-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#22c55e"
                          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.7-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5.2.6.8 2 .9 2.1.1.2.1.3 0 .5-.1.2-.2.3-.3.5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.9-.1 1.5Z"
                        />
                      </svg>
                      WhatsApp <span>↗</span>
                    </a>
                    <a className="inquiry-alt-pill is-mail" href="mailto:hello@idavid.dev">
                      <svg className="inquiry-alt-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="none"
                          stroke="#8b5cf6"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm18 2-10 6L2 8"
                        />
                      </svg>
                      Mail <span>↗</span>
                    </a>
                    <a
                      className="inquiry-alt-pill is-telegram"
                      href="https://t.me/iamdaviid"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <svg className="inquiry-alt-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#0ea5e9"
                          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.6 6.8-1.6 7.5c-.1.5-.4.7-.9.4l-2.5-1.8-1.2 1.2c-.1.1-.3.3-.6.3l.2-2.6 4.7-4.2c.2-.2 0-.3-.3-.1l-5.8 3.6-2.5-.8c-.5-.2-.6-.5.1-.8l9.8-3.8c.4-.2.8.1.6.1Z"
                        />
                      </svg>
                      Telegram <span>↗</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
