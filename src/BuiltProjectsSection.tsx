import { useState } from 'react'
import { motion } from 'motion/react'
import {
  getProjectBackdrop,
  isPhonePortraitProject,
  type CarouselProject,
} from './SelectedWorkCarousel'
import { ScrollCue } from './ScrollCue'
import { ToolLogo } from './ToolLogos'
import { ProjectInquiryModal } from './ProjectInquiryModal'

const LIVE_ROUTES: Record<string, string> = {
  soundwave: '/soundwave',
  stakewell: '/stakewell',
  campingplan: '/campingplan',
  classbridge: '/schoolportal',
  'dice-simulator': '/dice',
  careerflow: '/careerflow',
  'dash-3d': '/dash',
  'gooey-text': '/gooey-text',
  'invoice-generator': '/invoiceGenerator',
  'qr-studio': '/qr',
  'events-guide': '/eventguide',
  'video-converter': '/videoconverter',
  'youtube-downloader': '/youtube',
}

type BuiltFilter = 'all' | 'live' | 'mobile' | 'backend'

interface BuiltProjectsSectionProps {
  projects: CarouselProject[]
  onInspectProject: (project: CarouselProject) => void
  onOpenInquiry?: () => void
}

export function BuiltProjectsSection({ projects, onInspectProject, onOpenInquiry }: BuiltProjectsSectionProps) {
  const [filter, setFilter] = useState<BuiltFilter>('all')
  const [ctaHovered, setCtaHovered] = useState(false)
  const [localInquiryOpen, setLocalInquiryOpen] = useState(false)

  const filtered = projects.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'live') return Boolean(LIVE_ROUTES[p.id]) || p.id === 'mamba'
    if (filter === 'mobile') return isPhonePortraitProject(p.id) || p.stack.some((t) => ['React Native', 'Expo', 'Flutter'].includes(t))
    return p.stack.some((t) => ['Python', 'Node.js', 'Express', 'REST APIs', 'Webhooks', 'AI agent workflows'].includes(t))
  })

  return (
    <section className="built-section section-shell" id="built">
      <div className="section-heading built-heading">
        <div>
          <p className="eyebrow">Selected builds</p>
          <h2>
            Some projects I have built<span>.</span>
          </h2>
        </div>
        <div className="built-header-right">
          <p className="section-aside">
            Every project crafted end to end. Inspect the artwork, tools used, and live builds.
          </p>
          <div className="built-filter-bar" role="tablist" aria-label="Filter projects">
            {(
              [
                ['all', `All (${projects.length})`],
                ['live', 'Live Apps'],
                ['mobile', 'Mobile'],
                ['backend', 'Backend & AI'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={`built-filter-pill${filter === key ? ' is-active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="built-list">
        {filtered.map((project, idx) => {
          const landscapeImage = getProjectBackdrop(project.id)
          const internalRoute = LIVE_ROUTES[project.id]
          const isExternalLive = Boolean(
            project.url && !internalRoute && !project.url.startsWith('https://idavid.dev/'),
          )

          return (
            <article className="built-row" key={project.id} id={`built-${project.id}`}>
              {/* Left: Landscape Project Image */}
              <div className="built-media">
                <div className="built-media-frame">
                  <img src={landscapeImage} alt={`${project.title} preview`} loading="lazy" />
                </div>
                <span className="built-type-badge">{project.type}</span>
              </div>

              {/* Right: Title, Description, Tools & Buttons */}
              <div className="built-content">
                <div className="built-meta-line">
                  <span className="built-index">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="built-subtitle">{project.subtitle}</span>
                </div>

                <h3 className="built-title">{project.title}</h3>
                <p className="built-description">{project.description}</p>

                <div className="built-tools-block">
                  <span className="built-tools-label">Tools used</span>
                  <ul className="built-tools-list" aria-label={`Tools used to create ${project.title}`}>
                    {project.stack.map((tool) => (
                      <li className="built-tool-chip" key={tool}>
                        <span className="built-tool-icon" aria-hidden="true">
                          <ToolLogo tool={tool} />
                        </span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="built-actions">
                  {internalRoute ? (
                    <a className="built-btn built-btn-primary" href={internalRoute}>
                      Open Live App <span aria-hidden="true">↗</span>
                    </a>
                  ) : isExternalLive ? (
                    <a
                      className="built-btn built-btn-primary"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit Live Site <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="built-btn built-btn-primary"
                      onClick={() => onInspectProject(project)}
                    >
                      Preview Project <span aria-hidden="true">↗</span>
                    </button>
                  )}

                  {(internalRoute || isExternalLive) && (
                    <button
                      type="button"
                      className="built-btn built-btn-secondary"
                      onClick={() => onInspectProject(project)}
                    >
                      Details
                    </button>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <motion.div
        className={`built-closing-note${ctaHovered ? ' is-cta-hovered' : ''}`}
        initial={{ opacity: 0, y: 26, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const x = ((e.clientX - rect.left) / rect.width) * 100
          const y = ((e.clientY - rect.top) / rect.height) * 100
          e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`)
          e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`)
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.setProperty('--mx', '50%')
          e.currentTarget.style.setProperty('--my', '30%')
        }}
      >
        <div className="built-closing-border" aria-hidden="true" />
        <div className="built-closing-grid" aria-hidden="true" />
        <div className="built-closing-aurora" aria-hidden="true" />

        <div className="built-closing-inner">
          <p className="built-closing-eyebrow">Beyond this list</p>
          <h3>This isn’t the end of what I’ve built.</h3>
          <p>
            Most of my work is confidential under NDA, still evolving privately on GitHub, archived, or retired, yet
            every build sharpened how I engineer. Reach out and let’s create something remarkable for your project too.
          </p>
          <span className="built-closing-cta-spacer" aria-hidden="true" />
        </div>

        {/* LUMO-style Circular Portal Reveal on CTA hover */}
        <div className="built-closing-portal" aria-hidden="true">
          <div className="built-closing-portal-mesh" />
          <div className="built-closing-inner is-portal">
            <p className="built-closing-eyebrow">Great decision</p>
            <h3>YES, that’s the right choice to make.</h3>
            <p>
              Let’s turn your idea into something fast, refined, and built to stand out. Send a message and let’s make
              magic happen.
            </p>
            <span className="built-closing-cta-spacer" aria-hidden="true" />
          </div>
        </div>

        <button
          type="button"
          className="built-btn built-btn-primary built-closing-cta"
          onClick={() => (onOpenInquiry ? onOpenInquiry() : setLocalInquiryOpen(true))}
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          onFocus={() => setCtaHovered(true)}
          onBlur={() => setCtaHovered(false)}
        >
          Let’s build your project <span aria-hidden="true">↗</span>
        </button>
      </motion.div>

      {!onOpenInquiry && (
        <ProjectInquiryModal open={localInquiryOpen} onClose={() => setLocalInquiryOpen(false)} />
      )}

      <div className="section-scroll-cue">
        <ScrollCue sectionId="built" targetId="skills" label="Scroll down to expertise" />
      </div>
    </section>
  )
}
