import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  AI_PROMPTS,
  ATTENDANCE_40D,
  CHECK_IN_LOG,
  INITIAL_ASSIGNMENTS,
  MONTHLY_ATTENDANCE,
  PORTAL_MESSAGES,
  PORTAL_NOTIFICATIONS,
  ROLE_META,
  SCHOOL_BRAND,
  SECONDARY_CLASS_GROUPS,
  STUDENT_PROFILE,
  TIMETABLE,
  buildLocalTerm,
  mergeApiTerm,
  type ApiTermResponse,
  type AssignmentItem,
  type AssignmentStatus,
  type PortalMessage,
  type PortalRole,
  type PortalTab,
  type SubjectCategory,
  type SubjectResult,
  type TermDataset,
  type TimetablePeriod,
} from './classbridge/data'
import {
  ArrowUpRightIcon,
  AssignmentsIcon,
  AttendanceIcon,
  AwardIcon,
  BellIcon,
  BrandCrest,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CoursesIcon,
  InboxIcon,
  MenuIcon,
  MoonIcon,
  OverviewIcon,
  PrinterIcon,
  SearchIcon,
  SendIcon,
  SlidersIcon,
  SparklesIcon,
  SunIcon,
} from './classbridge/Icons'
import {
  CircularProgressRing,
  MiniBarStrip,
  MiniSparkline,
  MonthlyAttendanceChart,
  PerformanceAreaChart,
} from './classbridge/Charts'
import './classbridge.css'

type ChatEntry = {
  id: string
  from: 'ai' | 'user'
  text: string
  time: string
}

type CommandAction = {
  id: string
  group: 'Navigation' | 'Courses' | 'Teachers' | 'Quick Actions'
  title: string
  subtitle: string
  run: () => void
}

const NAV_GROUPS: Array<{
  label: string
  items: Array<{ id: PortalTab; label: string; icon: typeof OverviewIcon }>
}> = [
  {
    label: 'Academics',
    items: [
      { id: 'overview', label: 'Overview', icon: OverviewIcon },
      { id: 'courses', label: 'Subjects & Results', icon: CoursesIcon },
      { id: 'timetable', label: 'Timetable', icon: CalendarIcon },
      { id: 'attendance', label: 'Attendance', icon: AttendanceIcon },
    ],
  },
  {
    label: 'Learning & School',
    items: [
      { id: 'ai', label: 'AI Study Coach', icon: SparklesIcon },
      { id: 'assignments', label: 'Assignments', icon: AssignmentsIcon },
      { id: 'messages', label: 'Messages & Notices', icon: InboxIcon },
    ],
  },
]

const TAB_TITLES: Record<PortalTab, string> = {
  overview: 'Overview',
  courses: 'Subjects & Results',
  timetable: 'Timetable',
  attendance: 'Attendance',
  ai: 'AI Study Coach',
  assignments: 'Assignments',
  messages: 'Messages & Notices',
}

function gradeBadgeClass(grade: string): string {
  if (grade.startsWith('A')) return 'is-a'
  if (grade === 'B2') return 'is-b'
  return 'is-c'
}

export default function ClassBridgeApp() {
  const [role, setRole] = useState<PortalRole>('student')
  const [tab, setTab] = useState<PortalTab>('overview')
  const [term, setTerm] = useState<'term2' | 'term1'>('term2')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('cb-portal-theme')
      if (saved === 'dark' || saved === 'light') return saved
    }
    return 'light'
  })
  const [boost, setBoost] = useState<number>(8)
  const [data, setData] = useState<TermDataset>(() => buildLocalTerm('term2', 8))
  const [chartMode, setChartMode] = useState<'trend' | 'subject'>('trend')

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [cmdQuery, setCmdQuery] = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState(PORTAL_NOTIFICATIONS)

  const [courseFilter, setCourseFilter] = useState<'All' | SubjectCategory | 'Focus'>('All')
  const [courseQuery, setCourseQuery] = useState('')
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>('LIT201')

  const [selectedPeriod, setSelectedPeriod] = useState<TimetablePeriod & { dayLabel: string }>(() => ({
    ...TIMETABLE[0].periods[1],
    dayLabel: 'Monday · Mar 16',
  }))

  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS)
  const [assignmentFilter, setAssignmentFilter] = useState<'all' | AssignmentStatus>('all')

  const [messages, setMessages] = useState<PortalMessage[]>(PORTAL_MESSAGES)
  const [activeMessageId, setActiveMessageId] = useState<string>(PORTAL_MESSAGES[0].id)
  const [replyDraft, setReplyDraft] = useState('')
  const [replyFeedback, setReplyFeedback] = useState<string | null>(null)

  const [chatInput, setChatInput] = useState('')
  const [chatHistory, setChatHistory] = useState<ChatEntry[]>([
    {
      id: 'welcome',
      from: 'ai',
      time: '09:02 AM',
      text: 'I analyzed your Week 9 continuous assessments. Raising History and Literature in English by +8% lifts your cumulative average from 81.9% to 84.1% and projects a jump from #4 to #2 in SS2B Arts.',
    },
  ])

  const [toast, setToast] = useState<string | null>(null)
  const cmdInputRef = useRef<HTMLInputElement | null>(null)
  const notifRef = useRef<HTMLDivElement | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
  }

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    document.title = 'Oakridge Portal · Oakridge Academy'
    return () => {
      document.title = 'David - software engineer'
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('cb-portal-theme', theme)
  }, [theme])

  useEffect(() => {
    const local = buildLocalTerm(term, boost)
    setData(local)
    let active = true
    fetch(`/api/classbridge?term=${term}&boost=${boost}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('offline'))))
      .then((api: ApiTermResponse) => {
        if (active && api.subjects?.length) {
          setData(mergeApiTerm(local, api, boost))
        }
      })
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [term, boost])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
        setNotifOpen(false)
      } else if (e.key === 'Escape') {
        setCmdOpen(false)
        setNotifOpen(false)
        setSidebarOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (cmdOpen) {
      window.setTimeout(() => cmdInputRef.current?.focus(), 40)
    } else {
      setCmdQuery('')
    }
  }, [cmdOpen])

  useEffect(() => {
    if (!notifOpen) return
    const onOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false)
      }
    }
    window.addEventListener('mousedown', onOutside)
    return () => window.removeEventListener('mousedown', onOutside)
  }, [notifOpen])

  const roleMeta = ROLE_META[role]

  const attendanceStats = useMemo(() => {
    const present = ATTENDANCE_40D.filter((d) => d.status === 'P').length
    const late = ATTENDANCE_40D.filter((d) => d.status === 'L').length
    const excused = ATTENDANCE_40D.filter((d) => d.status === 'E').length
    const absent = ATTENDANCE_40D.filter((d) => d.status === 'A').length
    const rate = (((present + excused + late * 0.6) / ATTENDANCE_40D.length) * 100).toFixed(1)
    return { present, late, excused, absent, rate: Number(rate) }
  }, [])

  const unreadMessagesCount = useMemo(
    () => messages.filter((m) => m.unread).length,
    [messages],
  )
  const unreadNotifsCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications],
  )

  const filteredCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase()
    return data.subjects.filter((s) => {
      if (courseFilter === 'Focus') {
        if (!data.focusSubjects.includes(s.name)) return false
      } else if (courseFilter !== 'All' && s.category !== courseFilter) {
        return false
      }
      if (!q) return true
      return (
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.teacher.toLowerCase().includes(q)
      )
    })
  }, [data, courseFilter, courseQuery])

  const selectedSubject: SubjectResult = useMemo(() => {
    return (
      data.subjects.find((s) => s.code === selectedSubjectCode) ??
      data.subjects[0]
    )
  }, [data.subjects, selectedSubjectCode])

  const filteredAssignments = useMemo(() => {
    if (assignmentFilter === 'all') return assignments
    return assignments.filter((a) => a.status === assignmentFilter)
  }, [assignments, assignmentFilter])

  const activeMessage = useMemo(
    () => messages.find((m) => m.id === activeMessageId) ?? messages[0],
    [messages, activeMessageId],
  )

  const commandActions = useMemo<CommandAction[]>(() => {
    const navItems: CommandAction[] = NAV_GROUPS.flatMap((g) =>
      g.items.map((item) => ({
        id: `nav-${item.id}`,
        group: 'Navigation',
        title: item.label,
        subtitle: `Open ${item.label} workspace`,
        run: () => {
          setTab(item.id)
          setCmdOpen(false)
        },
      })),
    )

    const courseItems: CommandAction[] = data.subjects.map((sub) => ({
      id: `sub-${sub.code}`,
      group: 'Courses',
      title: sub.name,
      subtitle: `${sub.total}% · ${sub.grade} · ${sub.teacher}`,
      run: () => {
        setSelectedSubjectCode(sub.code)
        setTab('courses')
        setCmdOpen(false)
      },
    }))

    const teachers = Array.from(new Set(data.subjects.map((s) => s.teacher)))
    const facultyItems: CommandAction[] = teachers.map((teacher) => {
      const sub = data.subjects.find((s) => s.teacher === teacher)
      return {
        id: `fac-${teacher}`,
        group: 'Teachers',
        title: teacher,
        subtitle: `${sub?.name ?? 'Subject teacher'} · ${sub?.teacherEmail ?? 'oakridge.edu'}`,
        run: () => {
          setTab('messages')
          setCmdOpen(false)
          showToast(`Opened inbox to contact ${teacher}`)
        },
      }
    })

    const quickItems: CommandAction[] = [
      {
        id: 'act-theme',
        group: 'Quick Actions',
        title: `Switch to ${theme === 'light' ? 'Obsidian Dark' : 'Alabaster Light'} Mode`,
        subtitle: 'Appearance & contrast preference',
        run: () => {
          setTheme((t) => (t === 'light' ? 'dark' : 'light'))
          setCmdOpen(false)
        },
      },
      {
        id: 'act-term',
        group: 'Quick Actions',
        title: `Switch to ${term === 'term2' ? '1st Term' : '2nd Term'} Records`,
        subtitle: 'Reload transcript and weekly trajectory',
        run: () => {
          setTerm((t) => (t === 'term2' ? 'term1' : 'term2'))
          setCmdOpen(false)
        },
      },
      {
        id: 'act-role-parent',
        group: 'Quick Actions',
        title: 'Switch to Parent / Guardian View',
        subtitle: 'Inspect guardian perspective & tuition standing',
        run: () => {
          setRole('parent')
          setCmdOpen(false)
        },
      },
      {
        id: 'act-role-faculty',
        group: 'Quick Actions',
        title: 'Switch to Teacher View',
        subtitle: 'Review class updates and student results',
        run: () => {
          setRole('faculty')
          setCmdOpen(false)
        },
      },
      {
        id: 'act-print',
        group: 'Quick Actions',
        title: 'Print Official Term Report Card',
        subtitle: 'Format transcript for print or PDF',
        run: () => {
          setCmdOpen(false)
          window.setTimeout(() => window.print(), 120)
        },
      },
    ]

    return [...navItems, ...courseItems, ...facultyItems, ...quickItems]
  }, [data.subjects, term, theme])

  const filteredCommands = useMemo(() => {
    const q = cmdQuery.trim().toLowerCase()
    if (!q) return commandActions.slice(0, 12)
    return commandActions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    )
  }, [cmdQuery, commandActions])

  const toggleAssignmentDone = (id: string) => {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a
        if (a.status === 'graded') return a
        const nextStatus: AssignmentStatus = a.status === 'submitted' ? 'due_soon' : 'submitted'
        return {
          ...a,
          status: nextStatus,
          progress: nextStatus === 'submitted' ? 100 : 72,
          dueLabel: nextStatus === 'submitted' ? 'Submitted today' : 'Due this week',
        }
      }),
    )
  }

  const handleOpenMessage = (msgId: string) => {
    setActiveMessageId(msgId)
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, unread: false } : m)),
    )
    setReplyFeedback(null)
  }

  const handleSendReply = () => {
    if (!replyDraft.trim()) return
    setReplyFeedback(`Reply queued to ${activeMessage.sender}.`)
    setReplyDraft('')
    showToast(`Message sent to ${activeMessage.sender}`)
  }

  const handleAskCoach = (promptText?: string) => {
    const q = (promptText ?? chatInput).trim()
    if (!q) return
    const nowLabel = 'Just now'
    const lower = q.toLowerCase()
    let answer = `With your ${data.shortLabel} average at ${data.average}%, dedicating 70% of revision to ${data.focusSubjects.join(' & ')} yields the fastest class position improvement, adding +${boost}% and projecting ${data.simulatedAverage}% (position #${data.projectedRank} of ${data.classSize}).`

    if (lower.includes('weakest') || lower.includes('focus')) {
      const lowest = [...data.subjects].sort((a, b) => a.total - b.total)[0]
      answer = `${lowest.name} (${lowest.total}%, ${lowest.grade}) is currently your highest-leverage opportunity. Focus on ${lowest.modules.join(', ')}. ${lowest.teacher} recommends: "${lowest.remark}"`
    } else if (lower.includes('weekend')) {
      answer = `Weekend blueprint: Sat 09:30 AM (50m ${data.focusSubjects[0]} timed set), Sat 11:00 AM (45m ${data.focusSubjects[1]} lab diagram recap), Sun 04:00 PM (30m mixed quiz covering Economics & Government). Total load: 2h 05m.`
    } else if (lower.includes('term 1') || lower.includes('compare') || lower.includes('summarize')) {
      answer = `Term 2 shows strong upward momentum: cumulative average rose from 77.6% (Term 1, #6) to 81.9% (Term 2, #4), a +4.3 point climb. Christian Religious Studies leads at 95% (#1 in cohort) while Visual Arts reached 89% (#2).`
    } else if (lower.includes('#2') || lower.includes('rank') || lower.includes('move')) {
      answer = `To climb from #4 to #2, you need roughly +2.1 average points overall (+15 combined subject marks). Raising History (68% → 77%) and Literature in English (71% → 78%) closes that gap completely without altering your top-performing subjects.`
    }

    setChatHistory((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: 'user', text: q, time: nowLabel },
      { id: `a-${Date.now() + 1}`, from: 'ai', text: answer, time: nowLabel },
    ])
    setChatInput('')
  }

  const navigateTo = (target: PortalTab) => {
    setTab(target)
    setSidebarOpen(false)
    setNotifOpen(false)
  }

  const dueCount = assignments.filter((a) => a.status === 'due_soon' || a.status === 'in_progress').length
  const termProgressPct = Math.round((SCHOOL_BRAND.currentWeek / SCHOOL_BRAND.totalWeeks) * 100)

  return (
    <div className={`cb-portal${theme === 'dark' ? ' is-dark' : ''}`}>
      {/* Mobile Sidebar Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="cb-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="cb-layout">
        {/* Sidebar */}
        <aside className={`cb-sidebar${sidebarOpen ? ' is-open' : ''}`} aria-label="Portal Navigation">
          <div className="cb-sidebar-top">
            <div className="cb-brand-row">
              <div className="cb-brand-mark-wrap">
                <div className="cb-brand-mark">
                  <BrandCrest width={18} height={18} />
                </div>
                <div className="cb-brand-copy">
                  <span className="cb-brand-name">{SCHOOL_BRAND.name}</span>
                  <span className="cb-brand-sub">{SCHOOL_BRAND.school}</span>
                </div>
              </div>
              <button
                type="button"
                className="cb-icon-btn cb-mobile-only"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close navigation"
              >
                <CloseIcon width={16} height={16} />
              </button>
            </div>

            {/* Session Pill */}
            <div className="cb-session-pill">
              <span className="cb-pulse-dot" />
              <span>{SCHOOL_BRAND.division} · {SCHOOL_BRAND.session}</span>
            </div>

            {/* Segmented Role Switcher */}
            <div className="cb-role-switcher" role="tablist" aria-label="Portal perspective">
              {(['student', 'parent', 'faculty'] as PortalRole[]).map((r) => {
                const active = role === r
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`cb-role-btn${active ? ' is-active' : ''}`}
                    onClick={() => setRole(r)}
                  >
                    {active && (
                      <motion.span
                        layoutId="cb-role-pill"
                        className="cb-role-indicator"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      />
                    )}
                    <span className="cb-role-label">{ROLE_META[r].label}</span>
                  </button>
                )
              })}
            </div>

            {/* Navigation Groups */}
            <nav className="cb-nav">
              {NAV_GROUPS.map((group) => (
                <div className="cb-nav-group" key={group.label}>
                  <div className="cb-nav-heading">{group.label}</div>
                  {group.items.map((item) => {
                    const Icon = item.icon
                    const isActive = tab === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`cb-nav-item${isActive ? ' is-active' : ''}`}
                        onClick={() => navigateTo(item.id)}
                      >
                        <Icon width={16} height={16} />
                        <span>{item.label}</span>
                        {item.id === 'messages' && unreadMessagesCount > 0 && (
                          <span className="cb-nav-badge">{unreadMessagesCount}</span>
                        )}
                        {item.id === 'assignments' && dueCount > 0 && (
                          <span className="cb-nav-badge is-subtle">{dueCount}</span>
                        )}
                      </button>
                    )
                  })}
                </div>
              ))}
            </nav>
          </div>

          <div className="cb-sidebar-bottom">
            <div className="cb-profile-card">
              <div className="cb-avatar">{roleMeta.initials}</div>
              <div className="cb-profile-copy">
                <strong>{roleMeta.personName}</strong>
                <span>{roleMeta.personSub}</span>
              </div>
            </div>
            <div className="cb-sidebar-foot">
              <a href="/" className="cb-back-link">
                <span>← Back to iDavid</span>
              </a>
              <span className="cb-ver-tag">v3.2</span>
            </div>
          </div>
        </aside>

        {/* Main Column */}
        <div className="cb-main-col">
          {/* Glassmorphic Topbar */}
          <header className="cb-topbar">
            <div className="cb-topbar-left">
              <button
                type="button"
                className="cb-icon-btn cb-mobile-only"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation"
              >
                <MenuIcon width={18} height={18} />
              </button>
              <div className="cb-breadcrumbs">
                <span className="cb-crumb-root">{SCHOOL_BRAND.school}</span>
                <ChevronRightIcon width={13} height={13} className="cb-crumb-sep" />
                <span className="cb-crumb-current">{TAB_TITLES[tab]}</span>
              </div>
            </div>

            <div className="cb-topbar-center">
              <button
                type="button"
                className="cb-cmd-trigger"
                onClick={() => setCmdOpen(true)}
                aria-label="Open command search"
              >
                <SearchIcon width={14} height={14} />
                <span>Search subjects, teachers, tools…</span>
                <kbd>⌘K</kbd>
              </button>
            </div>

            <div className="cb-topbar-right">
              <div className="cb-term-switch" role="group" aria-label="Academic term">
                {(['term1', 'term2'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={term === t ? 'is-active' : ''}
                    onClick={() => setTerm(t)}
                  >
                    <span className="cb-term-full">{t === 'term1' ? 'Term 1' : 'Term 2'}</span>
                    <span className="cb-term-short">{t === 'term1' ? 'T1' : 'T2'}</span>
                  </button>
                ))}
              </div>

              <div className="cb-notif-wrap" ref={notifRef}>
                <button
                  type="button"
                  className="cb-icon-btn"
                  onClick={() => setNotifOpen((o) => !o)}
                  aria-label="Notifications"
                  aria-expanded={notifOpen}
                >
                  <BellIcon width={16} height={16} />
                  {unreadNotifsCount > 0 && <span className="cb-notif-dot" />}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      className="cb-notif-popover"
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                    >
                      <div className="cb-notif-head">
                        <strong>Notifications</strong>
                        <button
                          type="button"
                          onClick={() =>
                            setNotifications((prev) =>
                              prev.map((n) => ({ ...n, unread: false })),
                            )
                          }
                        >
                          Mark all read
                        </button>
                      </div>
                      <div className="cb-notif-list">
                        {notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            className={`cb-notif-item${n.unread ? ' is-unread' : ''}`}
                            onClick={() => {
                              setNotifications((prev) =>
                                prev.map((x) =>
                                  x.id === n.id ? { ...x, unread: false } : x,
                                ),
                              )
                              navigateTo(n.targetTab)
                            }}
                          >
                            <span className={`cb-notif-tone is-${n.tone}`} />
                            <div className="cb-notif-copy">
                              <strong>{n.title}</strong>
                              <p>{n.detail}</p>
                            </div>
                            <span className="cb-notif-time">{n.time}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="cb-icon-btn"
                onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <MoonIcon width={16} height={16} /> : <SunIcon width={16} height={16} />}
              </button>

              <button
                type="button"
                className="cb-btn-print"
                onClick={() => window.print()}
              >
                <PrinterIcon width={14} height={14} />
                <span>Print</span>
              </button>
            </div>
          </header>

          {/* Content Container */}
          <main className="cb-content">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${tab}-${role}-${term}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* ==================== OVERVIEW ==================== */}
                {tab === 'overview' && (
                  <div className="cb-page">
                    <section className="cb-hero-bar">
                      <div className="cb-hero-copy">
                        <div className="cb-standing-badge">
                          <AwardIcon width={13} height={13} />
                          <span>{roleMeta.badge}</span>
                          <span className="cb-sep-dot" />
                          <span>Class position #{data.rank} of {data.classSize}</span>
                        </div>
                        <h1 className="cb-page-title">
                          {roleMeta.greetingTitle}{' '}
                          <em className="cb-serif-accent">{roleMeta.greetingAccent}</em>
                        </h1>
                        <p className="cb-page-sub">{roleMeta.subtitle}</p>
                        <div className="cb-class-context" aria-label="Secondary school class groups">
                          <span className="cb-class-context-label">Class group</span>
                          <strong>{STUDENT_PROFILE.classGroup}</strong>
                          <span className="cb-class-context-stream">{STUDENT_PROFILE.stream} stream</span>
                          <span className="cb-class-context-map">
                            {SECONDARY_CLASS_GROUPS.find((year) => year.year === 'SS2')?.groups.map((group, index) => (
                              <span key={group}>{group} · {SECONDARY_CLASS_GROUPS.find((year) => year.year === 'SS2')?.streams[index]}</span>
                            ))}
                          </span>
                        </div>
                      </div>

                      <div className="cb-term-progress-card">
                        <div className="cb-tp-head">
                          <span>{data.termLabel}</span>
                          <strong>{termProgressPct}%</strong>
                        </div>
                        <div className="cb-tp-track">
                          <div className="cb-tp-fill" style={{ width: `${termProgressPct}%` }} />
                        </div>
                        <div className="cb-tp-foot">
                          <span>Week {SCHOOL_BRAND.currentWeek} of {SCHOOL_BRAND.totalWeeks}</span>
                          <span>Mocks in 3 wks</span>
                        </div>
                      </div>
                    </section>

                    {/* Row 1: KPI Bento Grid */}
                    <section className="cb-kpi-grid" aria-label="Key academic metrics">
                      <article className="cb-card cb-kpi-card">
                        <div className="cb-kpi-top">
                          <span className="cb-kpi-label">Term Grade Average</span>
                          <span className="cb-delta-pill is-pos">
                            {term === 'term2' ? '+0.24' : '+0.08'}
                          </span>
                        </div>
                        <div className="cb-kpi-body">
                          <div>
                            <div className="cb-kpi-value">{data.gpa.toFixed(2)}</div>
                            <div className="cb-kpi-meta">Across {data.subjects.length} subjects</div>
                          </div>
                          <MiniSparkline
                            values={data.trajectory.map((t) => t.student)}
                            color="#2D4EF5"
                            id="cb-gpa-spark"
                          />
                        </div>
                      </article>

                      <article className="cb-card cb-kpi-card">
                        <div className="cb-kpi-top">
                          <span className="cb-kpi-label">Term Average</span>
                          <span className="cb-delta-pill is-pos">
                            +{(data.average - data.classMedian).toFixed(1)} vs class average
                          </span>
                        </div>
                        <div className="cb-kpi-body">
                          <div>
                            <div className="cb-kpi-value">{data.average}%</div>
                            <div className="cb-kpi-meta">Class average {data.classMedian}%</div>
                          </div>
                          <MiniBarStrip subjects={data.subjects} />
                        </div>
                      </article>

                      <article className="cb-card cb-kpi-card">
                        <div className="cb-kpi-top">
                          <span className="cb-kpi-label">Attendance Rate</span>
                          <span className="cb-delta-pill is-emerald">14d streak</span>
                        </div>
                        <div className="cb-kpi-body">
                          <div>
                            <div className="cb-kpi-value">{attendanceStats.rate}%</div>
                            <div className="cb-kpi-meta">{attendanceStats.present} present · {attendanceStats.late} late</div>
                          </div>
                          <CircularProgressRing
                            percent={attendanceStats.rate}
                            size={48}
                            stroke={4.5}
                            color="#0E9F6E"
                            label={`${Math.round(attendanceStats.rate)}`}
                          />
                        </div>
                      </article>

                      <article className="cb-card cb-kpi-card">
                        <div className="cb-kpi-top">
                          <span className="cb-kpi-label">{roleMeta.fourthKpiLabel}</span>
                          <span className="cb-delta-pill is-amber">This week</span>
                        </div>
                        <div className="cb-kpi-body is-stack">
                          <div className="cb-kpi-value">{role === 'student' ? `${dueCount} Due` : roleMeta.fourthKpiValue}</div>
                          <div className="cb-urgency-bar" aria-hidden="true">
                            <span className="is-high" style={{ width: '40%' }} />
                            <span className="is-med" style={{ width: '28%' }} />
                            <span className="is-low" style={{ width: '32%' }} />
                          </div>
                          <div className="cb-kpi-meta">{roleMeta.fourthKpiSub}</div>
                        </div>
                      </article>
                    </section>

                    {/* Row 2: Trajectory Chart + Today Schedule */}
                    <section className="cb-row-primary">
                      <article className="cb-card cb-chart-card">
                        <div className="cb-card-head">
                          <div>
                            <h2 className="cb-card-title">Academic Trajectory</h2>
                            <p className="cb-card-sub">Weekly rolling average vs SS2B Arts class median</p>
                          </div>
                          <div className="cb-segmented">
                            <button
                              type="button"
                              className={chartMode === 'trend' ? 'is-active' : ''}
                              onClick={() => setChartMode('trend')}
                            >
                              Weekly Trend
                            </button>
                            <button
                              type="button"
                              className={chartMode === 'subject' ? 'is-active' : ''}
                              onClick={() => setChartMode('subject')}
                            >
                              By Subject
                            </button>
                          </div>
                        </div>

                        <PerformanceAreaChart
                          trajectory={data.trajectory}
                          subjects={data.subjects}
                          mode={chartMode}
                        />
                      </article>

                      <article className="cb-card cb-schedule-card">
                        <div className="cb-card-head">
                          <div>
                            <h2 className="cb-card-title">Today’s Schedule</h2>
                            <p className="cb-card-sub">Monday · Mar 16 · 5 periods</p>
                          </div>
                          <button
                            type="button"
                            className="cb-link-btn"
                            onClick={() => navigateTo('timetable')}
                          >
                            Full week <ArrowUpRightIcon width={13} height={13} />
                          </button>
                        </div>

                        <div className="cb-timeline">
                          {TIMETABLE[0].periods.map((period) => (
                            <div
                              key={period.id}
                              className={`cb-tl-item${period.status === 'live' ? ' is-live' : ''}${period.status === 'completed' ? ' is-done' : ''}`}
                              onClick={() => {
                                setSelectedPeriod({ ...period, dayLabel: 'Monday · Mar 16' })
                                navigateTo('timetable')
                              }}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  setSelectedPeriod({ ...period, dayLabel: 'Monday · Mar 16' })
                                  navigateTo('timetable')
                                }
                              }}
                            >
                              <div className="cb-tl-time">{period.start}</div>
                              <div className="cb-tl-rail">
                                <span
                                  className="cb-tl-node"
                                  style={{ background: period.status === 'completed' ? 'var(--cb-muted)' : period.color }}
                                />
                              </div>
                              <div className="cb-tl-content">
                                <div className="cb-tl-title-row">
                                  <strong>{period.subject}</strong>
                                  {period.status === 'live' && <span className="cb-live-pill">Next</span>}
                                  {period.status === 'completed' && <span className="cb-done-pill">Done</span>}
                                </div>
                                <div className="cb-tl-meta">
                                  {period.room} · {period.teacher} · {period.category}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </article>
                    </section>

                    {/* Row 3: Mastery Matrix + AI Advisor + Deadlines/Notices */}
                    <section className="cb-row-secondary">
                      <article className="cb-card">
                        <div className="cb-card-head">
                          <div>
                            <h2 className="cb-card-title">Subject Mastery Matrix</h2>
                            <p className="cb-card-sub">Weighted CA (40%) + Exam (60%)</p>
                          </div>
                          <button
                            type="button"
                            className="cb-link-btn"
                            onClick={() => navigateTo('courses')}
                          >
                            Transcript <ArrowUpRightIcon width={13} height={13} />
                          </button>
                        </div>

                        <div className="cb-mastery-list">
                          {data.subjects.map((sub) => (
                            <button
                              key={sub.code}
                              type="button"
                              className="cb-mastery-row"
                              onClick={() => {
                                setSelectedSubjectCode(sub.code)
                                navigateTo('courses')
                              }}
                            >
                              <div className="cb-mastery-name">
                                <span className="cb-dot" style={{ background: sub.color }} />
                                <div>
                                  <strong>{sub.name}</strong>
                                  <span>Class position #{sub.subjectRank}</span>
                                </div>
                              </div>
                              <div className="cb-mastery-bar-wrap">
                                <div className="cb-mastery-track">
                                  <span
                                    className="cb-mastery-ca"
                                    style={{ width: `${sub.ca1 + sub.ca2}%` }}
                                    title={`CA: ${sub.ca1 + sub.ca2}/40`}
                                  />
                                  <span
                                    className="cb-mastery-exam"
                                    style={{ width: `${sub.exam}%`, background: sub.color }}
                                    title={`Exam: ${sub.exam}/60`}
                                  />
                                </div>
                              </div>
                              <div className="cb-mastery-score">
                                <strong>{sub.total}</strong>
                                <span className={`cb-grade-badge ${gradeBadgeClass(sub.grade)}`}>
                                  {sub.grade}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </article>

                      {/* AI Spotlight Card */}
                      <article className="cb-card cb-ai-spotlight">
                        <div className="cb-ai-spotlight-head">
                          <span className="cb-ai-chip">
                            <SparklesIcon width={13} height={13} />
                            AI Study Advisor
                          </span>
                          <span className="cb-mono-tag">LIVE SIM</span>
                        </div>

                        <h3 className="cb-ai-title">
                          Focus on <span className="cb-serif-accent">{data.focusSubjects[0]}</span> &amp;{' '}
                          <span className="cb-serif-accent">{data.focusSubjects[1]}</span>
                        </h3>
                        <p className="cb-ai-desc">
                          Targeted revision on your two lowest-scoring subjects can raise your overall average this term.
                        </p>

                        <div className="cb-sim-panel">
                          <div className="cb-sim-row">
                            <span>What-If Score Boost</span>
                            <strong className="cb-mono">+{boost}%</strong>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={20}
                            value={boost}
                            onChange={(e) => setBoost(Number(e.target.value))}
                            className="cb-slider"
                            aria-label="Simulate percentage boost on focus subjects"
                          />
                          <div className="cb-sim-outcomes">
                            <div>
                              <span>Projected Avg</span>
                              <strong>{data.simulatedAverage}%</strong>
                            </div>
                            <div>
                              <span>Projected Rank</span>
                              <strong>#{data.rank} → #{data.projectedRank}</strong>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="cb-ai-cta"
                          onClick={() => navigateTo('ai')}
                        >
                          Open AI Study Coach
                          <ArrowUpRightIcon width={14} height={14} />
                        </button>
                      </article>

                      {/* Deadlines & Notices */}
                      <article className="cb-card">
                        <div className="cb-card-head">
                          <div>
                            <h2 className="cb-card-title">Deadlines &amp; Notices</h2>
                            <p className="cb-card-sub">Toggle tasks completed</p>
                          </div>
                          <button
                            type="button"
                            className="cb-link-btn"
                            onClick={() => navigateTo('assignments')}
                          >
                            All <ArrowUpRightIcon width={13} height={13} />
                          </button>
                        </div>

                        <div className="cb-task-list">
                          {assignments.slice(0, 3).map((item) => {
                            const done = item.status === 'submitted' || item.status === 'graded'
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`cb-task-row${done ? ' is-done' : ''}`}
                                onClick={() => toggleAssignmentDone(item.id)}
                              >
                                <span className={`cb-checkbox${done ? ' is-checked' : ''}`}>
                                  {done && <CheckIcon width={11} height={11} />}
                                </span>
                                <div className="cb-task-copy">
                                  <strong>{item.title}</strong>
                                  <span>{item.subject} · {item.dueLabel}</span>
                                </div>
                              </button>
                            )
                          })}
                        </div>

                        <div className="cb-mini-notices">
                          <div className="cb-mini-notice-head">Pinned Campus Notices</div>
                          {messages.filter((m) => m.pinned).slice(0, 2).map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              className="cb-notice-row"
                              onClick={() => {
                                handleOpenMessage(m.id)
                                navigateTo('messages')
                              }}
                            >
                              <span className="cb-notice-dot" style={{ background: m.avatarColor }} />
                              <div className="cb-notice-copy">
                                <strong>{m.subject}</strong>
                                <span>{m.sender} · {m.time}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </article>
                    </section>
                  </div>
                )}

                {/* ==================== COURSES & GRADES ==================== */}
                {tab === 'courses' && (
                  <div className="cb-page">
                    <div className="cb-page-header-row">
                      <div>
                        <h1 className="cb-page-title">
                          Academic <em className="cb-serif-accent">Transcript</em>
                        </h1>
                        <p className="cb-page-sub">{data.termLabel} · Verified by Examinations Office · Click any subject to inspect rubric breakdown.</p>
                      </div>
                      <button type="button" className="cb-btn-primary" onClick={() => window.print()}>
                        <PrinterIcon width={14} height={14} />
                        Print Official Report
                      </button>
                    </div>

                    <section className="cb-summary-strip">
                      <div className="cb-strip-stat">
                        <span>Cumulative Average</span>
                        <strong>{data.average}%</strong>
                      </div>
                      <div className="cb-strip-stat">
                        <span>Grade Average</span>
                        <strong>{data.average}%</strong>
                      </div>
                      <div className="cb-strip-stat">
                        <span>Class Position</span>
                        <strong>#{data.rank} <small>of {data.classSize}</small></strong>
                      </div>
                      <div className="cb-strip-stat">
                        <span>Subjects</span>
                        <strong>{data.subjects.length}</strong>
                      </div>
                    </section>

                    <div className="cb-filter-bar">
                      <div className="cb-pill-group">
                        {(['All', 'Arts', 'Core', 'Focus'] as const).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            className={`cb-filter-pill${courseFilter === cat ? ' is-active' : ''}`}
                            onClick={() => setCourseFilter(cat)}
                          >
                            {cat === 'Focus' ? 'AI Focus' : cat}
                          </button>
                        ))}
                      </div>
                      <div className="cb-inline-search">
                        <SearchIcon width={14} height={14} />
                        <input
                          type="text"
                          value={courseQuery}
                          onChange={(e) => setCourseQuery(e.target.value)}
                          placeholder="Filter subject or teacher…"
                          aria-label="Filter subjects"
                        />
                      </div>
                    </div>

                    <section className="cb-courses-layout">
                      <div className="cb-card cb-table-card">
                        <div className="cb-table-scroll">
                          <table className="cb-table">
                            <thead>
                              <tr>
                                <th>Subject</th>
                                <th>CA1 <small>(20)</small></th>
                                <th>CA2 <small>(20)</small></th>
                                <th>Exam <small>(60)</small></th>
                                <th>Total</th>
                                <th>Median</th>
                                <th>Grade</th>
                                <th>Δ</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredCourses.map((sub) => {
                                const active = sub.code === selectedSubject.code
                                return (
                                  <tr
                                    key={sub.code}
                                    className={active ? 'is-selected' : ''}
                                    onClick={() => setSelectedSubjectCode(sub.code)}
                                  >
                                    <td>
                                      <div className="cb-table-subj">
                                        <span className="cb-dot" style={{ background: sub.color }} />
                                        <div>
                                          <strong>{sub.name}</strong>
                                          <span>{sub.teacher}</span>
                                        </div>
                                      </div>
                                    </td>
                                    <td className="cb-num">{sub.ca1}</td>
                                    <td className="cb-num">{sub.ca2}</td>
                                    <td className="cb-num">{sub.exam}</td>
                                    <td className="cb-num"><strong>{sub.total}</strong></td>
                                    <td className="cb-num cb-muted-txt">{sub.classAvg}</td>
                                    <td>
                                      <span className={`cb-grade-badge ${gradeBadgeClass(sub.grade)}`}>
                                        {sub.grade}
                                      </span>
                                    </td>
                                    <td className="cb-num">
                                      <span className={sub.delta >= 0 ? 'cb-pos-txt' : 'cb-neg-txt'}>
                                        {sub.delta >= 0 ? `+${sub.delta}` : sub.delta}
                                      </span>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Subject Inspector */}
                      <aside className="cb-card cb-inspector">
                        <div className="cb-inspector-head">
                          <span className="cb-subj-pill" style={{ color: selectedSubject.color, borderColor: `${selectedSubject.color}33`, background: `${selectedSubject.color}12` }}>
                            {selectedSubject.category} Subject
                          </span>
                          <span className={`cb-grade-badge ${gradeBadgeClass(selectedSubject.grade)}`}>
                            {selectedSubject.grade}
                          </span>
                        </div>

                        <h2 className="cb-inspector-title">{selectedSubject.name}</h2>
                        <p className="cb-inspector-sub">
                          {selectedSubject.teacher} · {selectedSubject.room}
                        </p>

                        <div className="cb-inspector-metrics">
                          <div>
                            <span>Score</span>
                            <strong>{selectedSubject.total}%</strong>
                          </div>
                          <div>
                            <span>Class Rank</span>
                            <strong>#{selectedSubject.subjectRank}</strong>
                          </div>
                          <div>
                            <span>vs Median</span>
                            <strong className={selectedSubject.total >= selectedSubject.classAvg ? 'cb-pos-txt' : 'cb-neg-txt'}>
                              {selectedSubject.total >= selectedSubject.classAvg ? '+' : ''}
                              {(selectedSubject.total - selectedSubject.classAvg).toFixed(1)}
                            </strong>
                          </div>
                        </div>

                        <div className="cb-breakdown-bars">
                          {[
                            { label: 'CA1 Assessment', val: selectedSubject.ca1, max: 20 },
                            { label: 'CA2 Practical / Quiz', val: selectedSubject.ca2, max: 20 },
                            { label: 'Terminal Examination', val: selectedSubject.exam, max: 60 },
                          ].map((b) => (
                            <div key={b.label} className="cb-bbar-row">
                              <div className="cb-bbar-top">
                                <span>{b.label}</span>
                                <strong className="cb-mono">{b.val} / {b.max}</strong>
                              </div>
                              <div className="cb-bbar-track">
                                <div
                                  className="cb-bbar-fill"
                                  style={{ width: `${(b.val / b.max) * 100}%`, background: selectedSubject.color }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="cb-remark-box">
                          <span className="cb-remark-lbl">Teacher’s Comment</span>
                          <p>“{selectedSubject.remark}”</p>
                        </div>

                        <div className="cb-modules-box">
                          <span className="cb-remark-lbl">Core Term Modules</span>
                          <div className="cb-module-chips">
                            {selectedSubject.modules.map((m) => (
                              <span key={m}>{m}</span>
                            ))}
                          </div>
                        </div>
                      </aside>
                    </section>
                  </div>
                )}

                {/* ==================== TIMETABLE ==================== */}
                {tab === 'timetable' && (
                  <div className="cb-page">
                    <div className="cb-page-header-row">
                      <div>
                        <h1 className="cb-page-title">
                          Weekly <em className="cb-serif-accent">Timetable</em>
                        </h1>
                        <p className="cb-page-sub">{STUDENT_PROFILE.classGroup} {STUDENT_PROFILE.stream} · Week 9 Schedule · Click any period block to view room and prep notes.</p>
                      </div>
                      <span className="cb-standing-badge">
                        <ClockIcon width={13} height={13} />
                        Next: Literature in English · 09:00 AM · Language Room
                      </span>
                    </div>

                    <div className="cb-tt-detail-bar">
                      <span className="cb-dot-lg" style={{ background: selectedPeriod.color }} />
                      <div className="cb-tt-detail-copy">
                        <strong>{selectedPeriod.subject}</strong>
                        <span>{selectedPeriod.dayLabel} · {selectedPeriod.time} · {selectedPeriod.room} · {selectedPeriod.teacher}</span>
                      </div>
                      <div className="cb-tt-detail-note">{selectedPeriod.notes ?? 'Standard academic session.'}</div>
                    </div>

                    <section className="cb-timetable-grid">
                      {TIMETABLE.map((col) => (
                        <div className={`cb-day-column${col.isToday ? ' is-today' : ''}`} key={col.day}>
                          <div className="cb-day-header">
                            <div>
                              <strong>{col.day}</strong>
                              <span>{col.dateLabel}</span>
                            </div>
                            {col.isToday && <span className="cb-today-tag">Today</span>}
                          </div>

                          <div className="cb-day-slots">
                            {col.periods.slice(0, 2).map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                className={`cb-period-card${selectedPeriod.id === p.id ? ' is-selected' : ''}${p.status === 'live' ? ' is-live' : ''}`}
                                style={{ borderLeftColor: p.color }}
                                onClick={() => setSelectedPeriod({ ...p, dayLabel: `${col.day} · ${col.dateLabel}` })}
                              >
                                <div className="cb-period-top">
                                  <span className="cb-mono">{p.start}</span>
                                  <span className="cb-period-cat">{p.category}</span>
                                </div>
                                <strong>{p.subject}</strong>
                                <span className="cb-period-meta">{p.room} · {p.teacher}</span>
                              </button>
                            ))}

                            <div className="cb-break-band">09:50 – 10:30 · Break</div>

                            {col.periods.slice(2, 4).map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                className={`cb-period-card${selectedPeriod.id === p.id ? ' is-selected' : ''}`}
                                style={{ borderLeftColor: p.color }}
                                onClick={() => setSelectedPeriod({ ...p, dayLabel: `${col.day} · ${col.dateLabel}` })}
                              >
                                <div className="cb-period-top">
                                  <span className="cb-mono">{p.start}</span>
                                  <span className="cb-period-cat">{p.category}</span>
                                </div>
                                <strong>{p.subject}</strong>
                                <span className="cb-period-meta">{p.room} · {p.teacher}</span>
                              </button>
                            ))}

                            <div className="cb-break-band">12:20 – 13:20 · Lunch</div>

                            {col.periods.slice(4).map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                className={`cb-period-card${selectedPeriod.id === p.id ? ' is-selected' : ''}`}
                                style={{ borderLeftColor: p.color }}
                                onClick={() => setSelectedPeriod({ ...p, dayLabel: `${col.day} · ${col.dateLabel}` })}
                              >
                                <div className="cb-period-top">
                                  <span className="cb-mono">{p.start}</span>
                                  <span className="cb-period-cat">{p.category}</span>
                                </div>
                                <strong>{p.subject}</strong>
                                <span className="cb-period-meta">{p.room} · {p.teacher}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </section>
                  </div>
                )}

                {/* ==================== ATTENDANCE ==================== */}
                {tab === 'attendance' && (
                  <div className="cb-page">
                    <div className="cb-page-header-row">
                      <div>
                        <h1 className="cb-page-title">
                          Attendance <em className="cb-serif-accent">Ledger</em>
                        </h1>
                        <p className="cb-page-sub">School attendance register · 40-day record for this term.</p>
                      </div>
                      <span className="cb-standing-badge is-emerald-badge">
                        <CheckIcon width={13} height={13} />
                        14-Day Punctual Streak
                      </span>
                    </div>

                    <section className="cb-att-top-grid">
                      <article className="cb-card cb-att-ring-card">
                        <CircularProgressRing
                          percent={attendanceStats.rate}
                          size={104}
                          stroke={8}
                          color="#0E9F6E"
                          label={`${attendanceStats.rate}%`}
                          sublabel="TERM"
                        />
                        <div className="cb-att-counts">
                          <div><i className="is-p" /> Present <strong>{attendanceStats.present}</strong></div>
                          <div><i className="is-l" /> Late <strong>{attendanceStats.late}</strong></div>
                          <div><i className="is-e" /> Excused <strong>{attendanceStats.excused}</strong></div>
                          <div><i className="is-a" /> Absent <strong>{attendanceStats.absent}</strong></div>
                        </div>
                      </article>

                      <article className="cb-card cb-streak-card">
                        <span className="cb-kpi-label">Punctuality Streak</span>
                        <div className="cb-streak-num">14 <small>school days</small></div>
                        <p>Consistent arrival between 07:38 AM and 07:52 AM, 12 minutes ahead of morning assembly.</p>
                        <div className="cb-streak-foot">Target threshold: ≥ 92% term attendance</div>
                      </article>

                      <article className="cb-card">
                        <div className="cb-card-head">
                          <div>
                            <h2 className="cb-card-title">Monthly Reliability</h2>
                            <p className="cb-card-sub">Dec 2025 – Mar 2026</p>
                          </div>
                        </div>
                        <MonthlyAttendanceChart data={MONTHLY_ATTENDANCE} />
                      </article>
                    </section>

                    <article className="cb-card">
                      <div className="cb-card-head">
                        <div>
                          <h2 className="cb-card-title">40-Day Attendance Record</h2>
                          <p className="cb-card-sub">Hover any day tile for check-in timestamp and verification note</p>
                        </div>
                        <div className="cb-heat-legend">
                          <span><i className="is-p" /> Present</span>
                          <span><i className="is-l" /> Late</span>
                          <span><i className="is-e" /> Excused</span>
                          <span><i className="is-a" /> Absent</span>
                        </div>
                      </div>

                      <div className="cb-heat-grid">
                        {ATTENDANCE_40D.map((day) => (
                          <div
                            key={day.dayNumber}
                            className={`cb-heat-tile is-${day.status.toLowerCase()}`}
                            title={`${day.weekday}, ${day.dateLabel} · ${day.note}${day.checkIn ? ` (${day.checkIn})` : ''}`}
                          >
                            <span className="cb-heat-date">{day.dateLabel.replace('Feb ', 'F').replace('Mar ', 'M')}</span>
                            <strong>{day.status}</strong>
                          </div>
                        ))}
                      </div>
                    </article>

                    <article className="cb-card cb-table-card">
                      <div className="cb-card-head" style={{ padding: '20px 22px 10px' }}>
                        <div>
                          <h2 className="cb-card-title">Recent School Check-ins</h2>
                          <p className="cb-card-sub">Verified NFC &amp; manual office entries</p>
                        </div>
                      </div>
                      <div className="cb-table-scroll">
                        <table className="cb-table">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Entry Gate</th>
                              <th>Method</th>
                              <th>Time</th>
                              <th>Verified By</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {CHECK_IN_LOG.map((row) => (
                              <tr key={row.id}>
                                <td><strong>{row.date}</strong></td>
                                <td>{row.gate}</td>
                                <td className="cb-muted-txt">{row.method}</td>
                                <td className="cb-mono">{row.time}</td>
                                <td className="cb-muted-txt">{row.verifiedBy}</td>
                                <td>
                                  <span className={`cb-status-pill is-${row.status.toLowerCase().replace(' ', '-')}`}>
                                    {row.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </article>
                  </div>
                )}

                {/* ==================== AI STUDY COACH ==================== */}
                {tab === 'ai' && (
                  <div className="cb-page">
                    <div className="cb-page-header-row">
                      <div>
                        <h1 className="cb-page-title">
                          AI Study <em className="cb-serif-accent">Coach</em>
                        </h1>
                        <p className="cb-page-sub">Explore how revision can improve your subject marks and class position.</p>
                      </div>
                      <span className="cb-standing-badge">
                        <SlidersIcon width={13} height={13} />
                        Focus: {data.focusSubjects.join(' · ')}
                      </span>
                    </div>

                    <section className="cb-ai-workspace">
                      <div className="cb-ai-left-col">
                        <article className="cb-card cb-simulator-card">
                          <div className="cb-sim-hero">
                            <CircularProgressRing
                              percent={data.simulatedAverage}
                              size={112}
                              stroke={8}
                              color="#2D4EF5"
                              label={`${data.simulatedAverage}%`}
                              sublabel="PROJECTED"
                            />
                            <div className="cb-sim-hero-copy">
                              <span className="cb-kpi-label">Class Position Projection</span>
                              <h2>
                                Rank #{data.rank} <span className="cb-arrow">→</span> <em>#{data.projectedRank}</em>
                              </h2>
                              <p>
                                Boosting <strong>{data.focusSubjects[0]}</strong> and{' '}
                                <strong>{data.focusSubjects[1]}</strong> by <strong>+{boost}%</strong> lifts your average from{' '}
                                {data.average}% to {data.simulatedAverage}%.
                              </p>
                            </div>
                          </div>

                          <div className="cb-sim-control">
                            <div className="cb-sim-row">
                              <span>Target improvement slider</span>
                              <strong className="cb-mono">+{boost} pts per focus subject</strong>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={20}
                              value={boost}
                              onChange={(e) => setBoost(Number(e.target.value))}
                              className="cb-slider is-light-track"
                              aria-label="Target improvement slider"
                            />
                            <div className="cb-sim-scale">
                              <span>0%</span>
                              <span>+5%</span>
                              <span>+10%</span>
                              <span>+15%</span>
                              <span>+20%</span>
                            </div>
                          </div>
                        </article>

                        <article className="cb-card">
                          <div className="cb-card-head">
                            <div>
                              <h2 className="cb-card-title">Weekly Revision Cadence</h2>
                              <p className="cb-card-sub">Optimized 3-session schedule generated from current grades</p>
                            </div>
                          </div>
                          <div className="cb-cadence-list">
                            {data.studyPlan.map((step, idx) => (
                              <div className="cb-cadence-card" key={step.day}>
                                <span className="cb-cadence-idx">0{idx + 1}</span>
                                <div className="cb-cadence-body">
                                  <div className="cb-cadence-top">
                                    <strong>{step.subject}</strong>
                                    <span className="cb-delta-pill is-pos">{step.impact}</span>
                                  </div>
                                  <p>{step.goal}</p>
                                  <div className="cb-cadence-meta">{step.day} · {step.duration}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </article>
                      </div>

                      <article className="cb-card cb-chat-card">
                        <div className="cb-chat-head">
                          <div className="cb-chat-avatar">
                            <SparklesIcon width={16} height={16} />
                          </div>
                          <div>
                            <strong>Oakridge Study Coach</strong>
                            <span>Synced to {data.termLabel} transcript</span>
                          </div>
                        </div>

                        <div className="cb-chat-stream">
                          {chatHistory.map((msg) => (
                            <div
                              key={msg.id}
                              className={`cb-bubble-row${msg.from === 'user' ? ' is-user' : ''}`}
                            >
                              <div className="cb-bubble">
                                <p>{msg.text}</p>
                                <span>{msg.time}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="cb-prompt-chips">
                          {AI_PROMPTS.map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => handleAskCoach(p)}
                            >
                              {p}
                            </button>
                          ))}
                        </div>

                        <form
                          className="cb-chat-input-row"
                          onSubmit={(e) => {
                            e.preventDefault()
                            handleAskCoach()
                          }}
                        >
                          <input
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder="Ask about your rank, weakest subject, or mock strategy…"
                            aria-label="Message AI Study Coach"
                          />
                          <button type="submit" className="cb-send-btn" aria-label="Send message">
                            <SendIcon width={15} height={15} />
                          </button>
                        </form>
                      </article>
                    </section>
                  </div>
                )}

                {/* ==================== ASSIGNMENTS ==================== */}
                {tab === 'assignments' && (
                  <div className="cb-page">
                    <div className="cb-page-header-row">
                      <div>
                        <h1 className="cb-page-title">
                          Subject <em className="cb-serif-accent">Assignments</em>
                        </h1>
                        <p className="cb-page-sub">Track homework, projects, due dates, and marked work for each subject.</p>
                      </div>
                      <div className="cb-pill-group">
                        {([
                          ['all', 'All'],
                          ['due_soon', 'Due Soon'],
                          ['in_progress', 'In Progress'],
                          ['submitted', 'Submitted'],
                          ['graded', 'Graded'],
                        ] as const).map(([val, label]) => (
                          <button
                            key={val}
                            type="button"
                            className={`cb-filter-pill${assignmentFilter === val ? ' is-active' : ''}`}
                            onClick={() => setAssignmentFilter(val)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <section className="cb-assignments-grid">
                      {filteredAssignments.map((item) => {
                        const isDone = item.status === 'submitted' || item.status === 'graded'
                        return (
                          <article className="cb-card cb-assign-card" key={item.id}>
                            <div className="cb-assign-top">
                              <span
                                className="cb-subj-pill"
                                style={{
                                  color: item.color,
                                  background: `${item.color}14`,
                                  borderColor: `${item.color}30`,
                                }}
                              >
                                {item.subject}
                              </span>
                              <span className={`cb-status-pill is-${item.status}`}>
                                {item.status === 'due_soon'
                                  ? 'Due Soon'
                                  : item.status === 'in_progress'
                                    ? 'In Progress'
                                    : item.status === 'submitted'
                                      ? 'Submitted'
                                      : `Graded ${item.score ?? ''}`}
                              </span>
                            </div>

                            <h3>{item.title}</h3>
                            <p>{item.description}</p>

                            <div className="cb-assign-progress">
                              <div>
                                <span>Completion</span>
                                <strong className="cb-mono">{item.progress}%</strong>
                              </div>
                              <div className="cb-bbar-track">
                                <div
                                  className="cb-bbar-fill"
                                  style={{ width: `${item.progress}%`, background: item.color }}
                                />
                              </div>
                            </div>

                            <div className="cb-assign-foot">
                              <div>
                                <strong>{item.dueLabel}</strong>
                                <span>{item.weight} · {item.teacher}</span>
                              </div>
                              {item.status !== 'graded' && (
                                <button
                                  type="button"
                                  className={`cb-toggle-done-btn${isDone ? ' is-done' : ''}`}
                                  onClick={() => toggleAssignmentDone(item.id)}
                                >
                                  {isDone ? 'Submitted' : 'Mark Done'}
                                </button>
                              )}
                            </div>
                          </article>
                        )
                      })}
                    </section>
                  </div>
                )}

                {/* ==================== MESSAGES & NOTICES ==================== */}
                {tab === 'messages' && (
                  <div className="cb-page">
                    <div className="cb-page-header-row">
                      <div>
                        <h1 className="cb-page-title">
                          Messages &amp; <em className="cb-serif-accent">Notices</em>
                        </h1>
                        <p className="cb-page-sub">Messages from teachers, the principal, and the school office.</p>
                      </div>
                      <span className="cb-standing-badge">{unreadMessagesCount} unread</span>
                    </div>

                    <section className="cb-card cb-inbox-shell">
                      <div className="cb-thread-list" role="listbox" aria-label="Message threads">
                        {messages.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            className={`cb-thread-item${activeMessage.id === m.id ? ' is-active' : ''}${m.unread ? ' is-unread' : ''}`}
                            onClick={() => handleOpenMessage(m.id)}
                          >
                            <div className="cb-msg-avatar" style={{ background: m.avatarColor }}>
                              {m.initials}
                            </div>
                            <div className="cb-thread-copy">
                              <div className="cb-thread-top">
                                <strong>{m.sender}</strong>
                                <span>{m.time}</span>
                              </div>
                              <div className="cb-thread-subj">{m.subject}</div>
                              <div className="cb-thread-preview">{m.preview}</div>
                              <div className="cb-thread-tags">
                                <span>{m.category}</span>
                                {m.pinned && <span className="is-pin">Pinned</span>}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="cb-thread-detail">
                        <div className="cb-detail-header">
                          <div className="cb-detail-sender">
                            <div className="cb-msg-avatar is-lg" style={{ background: activeMessage.avatarColor }}>
                              {activeMessage.initials}
                            </div>
                            <div>
                              <strong>{activeMessage.sender}</strong>
                              <span>{activeMessage.role}</span>
                            </div>
                          </div>
                          <span className="cb-detail-time">{activeMessage.time}</span>
                        </div>

                        <h2 className="cb-detail-title">{activeMessage.subject}</h2>

                        <div className="cb-detail-body">
                          {activeMessage.body.map((para, i) => (
                            <p key={i}>{para}</p>
                          ))}
                        </div>

                        <div className="cb-reply-box">
                          <div className="cb-reply-quick-row">
                            <button
                              type="button"
                              className="cb-filter-pill"
                              onClick={() => {
                                setReplyDraft('Thank you for the update. Noted and confirmed.')
                              }}
                            >
                              Quick Ack: Noted
                            </button>
                            <button
                              type="button"
                              className="cb-filter-pill"
                              onClick={() => {
                                setReplyDraft('Could we schedule a brief 10-minute check-in after advisory?')
                              }}
                            >
                              Request Check-in
                            </button>
                          </div>
                          <textarea
                            rows={3}
                            value={replyDraft}
                            onChange={(e) => setReplyDraft(e.target.value)}
                            placeholder={`Reply to ${activeMessage.sender}…`}
                          />
                          <div className="cb-reply-actions">
                            {replyFeedback ? (
                              <span className="cb-pos-txt">{replyFeedback}</span>
                            ) : (
                              <span className="cb-muted-txt">From: {roleMeta.personName} ({STUDENT_PROFILE.id})</span>
                            )}
                            <button type="button" className="cb-btn-primary" onClick={handleSendReply}>
                              <SendIcon width={13} height={13} />
                              Send Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Command Palette (⌘K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            className="cb-cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              className="cb-cmd-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Command Palette"
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cb-cmd-input-wrap">
                <SearchIcon width={16} height={16} />
                <input
                  ref={cmdInputRef}
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Jump to a page, subject, teacher, or action…"
                />
                <kbd>ESC</kbd>
              </div>
              <div className="cb-cmd-list">
                {filteredCommands.length === 0 ? (
                  <div className="cb-cmd-empty">No matching actions for “{cmdQuery}”.</div>
                ) : (
                  filteredCommands.map((cmd) => (
                    <button
                      key={cmd.id}
                      type="button"
                      className="cb-cmd-item"
                      onClick={cmd.run}
                    >
                      <div className="cb-cmd-item-copy">
                        <strong>{cmd.title}</strong>
                        <span>{cmd.subtitle}</span>
                      </div>
                      <span className="cb-cmd-group">{cmd.group}</span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="cb-toast"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <CheckIcon width={14} height={14} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
