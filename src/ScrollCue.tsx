import { useEffect, useState } from 'react'

export function ScrollCue({
  sectionId,
  targetId,
  label,
  tone = 'auto',
  hideWhenVisible,
}: {
  sectionId: string
  targetId: string
  label: string
  tone?: 'auto' | 'light'
  hideWhenVisible?: string
}) {
  const [sectionVisible, setSectionVisible] = useState(sectionId === 'top')
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const section = document.getElementById(sectionId)
    if (!section || typeof IntersectionObserver === 'undefined') {
      setSectionVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      entries => {
        setSectionVisible(entries[0]?.isIntersecting ?? false)
      },
      { threshold: 0.35 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [sectionId])

  useEffect(() => {
    if (!hideWhenVisible || typeof IntersectionObserver === 'undefined') {
      setBlocked(false)
      return
    }
    const blocker = document.querySelector(hideWhenVisible)
    if (!blocker) return
    const observer = new IntersectionObserver(
      entries => {
        setBlocked(entries[0]?.isIntersecting ?? false)
      },
      { threshold: 0.15 },
    )
    observer.observe(blocker)
    return () => observer.disconnect()
  }, [hideWhenVisible])

  const visible = sectionVisible && !blocked

  return (
    <div className={`scroll-cue-wrap${visible ? ' is-visible' : ''}${tone === 'light' ? ' is-light' : ''}`}>
      <a
        className="hero-scroll-cue"
        href={`#${targetId}`}
        aria-label={label}
        tabIndex={visible ? 0 : -1}
        onClick={event => {
          event.preventDefault()
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.5 9.5 12 15l5.5-5.5" />
        </svg>
      </a>
    </div>
  )
}
