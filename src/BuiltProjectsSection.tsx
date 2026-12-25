import { useState } from 'react'
import {
  getProjectBackdrop,
  isPhonePortraitProject,
  type CarouselProject,
} from './SelectedWorkCarousel'
import { ScrollCue } from './ScrollCue'
import { ToolLogo } from './ToolLogos'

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
}

export function BuiltProjectsSection({ projects, onInspectProject }: BuiltProjectsSectionProps) {
  const [filter, setFilter] = useState<BuiltFilter>('all')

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
            Every project crafted end to end—inspect the artwork, tools used, and live builds.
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

      <div className="section-scroll-cue">
        <ScrollCue sectionId="built" targetId="skills" label="Scroll down to expertise" />
      </div>
    </section>
  )
}
