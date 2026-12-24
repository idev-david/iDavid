export type PortalRole = 'student' | 'parent' | 'faculty'

export type PortalTab =
  | 'overview'
  | 'courses'
  | 'timetable'
  | 'attendance'
  | 'ai'
  | 'assignments'
  | 'messages'

export type SubjectCategory = 'Arts' | 'Core'

export interface SubjectResult {
  code: string
  name: string
  shortName: string
  ca1: number
  ca2: number
  exam: number
  total: number
  grade: string
  gpa: number
  classAvg: number
  subjectRank: number
  delta: number
  category: SubjectCategory
  color: string
  teacher: string
  teacherEmail: string
  room: string
  credits: number
  remark: string
  modules: string[]
}

export interface StudyStep {
  day: string
  subject: string
  goal: string
  duration: string
  impact: string
}

export interface TrajectoryPoint {
  week: string
  label: string
  student: number
  median: number
  event?: string
}

export interface TermDataset {
  term: 'term2' | 'term1'
  termLabel: string
  shortLabel: string
  rank: number
  classSize: number
  subjects: SubjectResult[]
  average: number
  gpa: number
  classMedian: number
  focusSubjects: string[]
  simulatedAverage: number
  projectedRank: number
  studyPlan: StudyStep[]
  trajectory: TrajectoryPoint[]
}

export interface TimetablePeriod {
  id: string
  time: string
  start: string
  end: string
  subject: string
  code: string
  room: string
  teacher: string
  color: string
  category: string
  status?: 'completed' | 'live' | 'upcoming'
  notes?: string
}

export interface TimetableDay {
  day: string
  short: string
  dateLabel: string
  isToday?: boolean
  periods: TimetablePeriod[]
}

export type AttendanceStatus = 'P' | 'L' | 'E' | 'A'

export interface AttendanceDay {
  dayNumber: number
  dateLabel: string
  weekday: string
  status: AttendanceStatus
  checkIn?: string
  note?: string
}

export interface MonthlyAttendance {
  month: string
  present: number
  late: number
  excused: number
  absent: number
}

export interface CheckInRecord {
  id: string
  date: string
  gate: string
  method: string
  time: string
  status: 'On Time' | 'Late' | 'Excused' | 'Absent'
  verifiedBy: string
}

export type AssignmentStatus = 'due_soon' | 'in_progress' | 'submitted' | 'graded'

export interface AssignmentItem {
  id: string
  title: string
  subject: string
  code: string
  color: string
  dueLabel: string
  dueDate: string
  weight: string
  status: AssignmentStatus
  progress: number
  teacher: string
  description: string
  score?: string
}

export interface PortalMessage {
  id: string
  sender: string
  role: string
  initials: string
  avatarColor: string
  subject: string
  preview: string
  body: string[]
  time: string
  category: 'Academic' | 'Notice' | 'Counseling' | 'Exam Office' | 'Club'
  unread: boolean
  pinned?: boolean
}

export interface NotificationItem {
  id: string
  title: string
  detail: string
  time: string
  unread: boolean
  tone: 'indigo' | 'emerald' | 'amber' | 'rose'
  targetTab: PortalTab
}

export interface ApiTermResponse {
  term?: 'term2' | 'term1'
  termLabel?: string
  rank?: number
  classSize?: number
  subjects?: Array<{
    code: string
    name: string
    ca1: number
    ca2: number
    exam: number
    total: number
    grade: string
    gpa: number
    teacher: string
    remark: string
  }>
  average?: number
  gpa?: number
  focusSubjects?: string[]
  simulatedAverage?: number
  studyPlan?: Array<{ day: string; subject: string; goal: string }>
}

export const SCHOOL_BRAND = {
  name: 'Oakridge Portal',
  school: 'Oakridge Academy',
  division: 'Secondary School',
  session: '2025/2026',
  currentWeek: 9,
  totalWeeks: 14,
}

// A class is the year plus its parallel group. In senior school the groups
// also identify the student's subject stream.
export const SECONDARY_CLASS_GROUPS = [
  { year: 'JSS1', groups: ['A', 'B', 'C'], streams: ['General', 'General', 'General'] },
  { year: 'JSS2', groups: ['A', 'B', 'C'], streams: ['General', 'General', 'General'] },
  { year: 'JSS3', groups: ['A', 'B', 'C'], streams: ['General', 'General', 'General'] },
  { year: 'SS1', groups: ['A', 'B', 'C'], streams: ['Science', 'Arts', 'Commercial'] },
  { year: 'SS2', groups: ['A', 'B', 'C'], streams: ['Science', 'Arts', 'Commercial'] },
  { year: 'SS3', groups: ['A', 'B', 'C'], streams: ['Science', 'Arts', 'Commercial'] },
] as const

export const STUDENT_PROFILE = {
  name: 'Tobi Adeyemi',
  firstName: 'Tobi',
  initials: 'TA',
  id: 'CB-0418',
  classGroup: 'SS2B',
  stream: 'Arts',
  cohort: 'SS2B · Arts',
  advisor: 'Mr. Chidi Okafor',
  house: 'Sapphire House',
  standing: 'Merit List',
  email: 't.adeyemi@oakridge.edu',
}

export const ROLE_META: Record<
  PortalRole,
  {
    label: string
    personName: string
    personSub: string
    initials: string
    greetingTitle: string
    greetingAccent: string
    subtitle: string
    badge: string
    fourthKpiLabel: string
    fourthKpiValue: string
    fourthKpiSub: string
  }
> = {
  student: {
    label: 'Student',
    personName: 'Tobi Adeyemi',
    personSub: 'SS2B · Arts · #CB-0418',
    initials: 'TA',
    greetingTitle: 'Good morning,',
    greetingAccent: 'Tobi',
    subtitle: 'Week 9 of 14 · 2nd Term 2025/2026 · 3 sessions remaining today.',
    badge: 'Merit List · Top 9.5%',
    fourthKpiLabel: 'Active Deadlines',
    fourthKpiValue: '3 Due',
    fourthKpiSub: '2 high priority this week',
  },
  parent: {
    label: 'Parent',
    personName: 'Mrs. Folake Adeyemi',
    personSub: 'Guardian · Linked to Tobi',
    initials: 'FA',
    greetingTitle: 'Guardian view,',
    greetingAccent: 'Adeyemi family',
    subtitle: 'Monitoring Tobi Adeyemi · SS2B Arts · All tuition & consents up to date.',
    badge: 'Tuition Settled · Good Standing',
    fourthKpiLabel: 'Teacher Notes',
    fourthKpiValue: '2 New',
    fourthKpiSub: 'Last updated today, 08:15 AM',
  },
  faculty: {
    label: 'Teacher',
    personName: 'Mr. Chidi Okafor',
    personSub: 'Lead Advisor · SS2B Arts',
    initials: 'CO',
    greetingTitle: 'Advisor briefing,',
    greetingAccent: 'Mr. Okafor',
    subtitle: 'Class group SS2B Arts · 42 students enrolled · Reviewing Tobi Adeyemi dossier.',
    badge: '42 Students · Class Average 76.2%',
    fourthKpiLabel: 'Pending Reviews',
    fourthKpiValue: '6 Scripts',
    fourthKpiSub: 'CA2 Literature in English & Economics due Fri',
  },
}

const SUBJECT_META: Record<
  string,
  {
    shortName: string
    classAvg: number
    subjectRank: number
    deltaTerm2: number
    deltaTerm1: number
    category: SubjectCategory
    color: string
    teacherEmail: string
    room: string
    credits: number
    modules: string[]
  }
> = {
  ECO201: {
    shortName: 'Economics',
    classAvg: 75.4,
    subjectRank: 3,
    deltaTerm2: 5,
    deltaTerm1: 2,
    category: 'Core',
    color: '#2D4EF5',
    teacherEmail: 'c.okafor@oakridge.edu',
    room: 'Room 204',
    credits: 4,
    modules: ['Money and Banking', 'Demand and Supply', 'National Income'],
  },
  ENG201: {
    shortName: 'English',
    classAvg: 76.8,
    subjectRank: 6,
    deltaTerm2: 4,
    deltaTerm1: 1,
    category: 'Core',
    color: '#7C3AED',
    teacherEmail: 'a.bello@oakridge.edu',
    room: 'Room 108',
    credits: 4,
    modules: ['Rhetorical Essays', 'Summary Precision', 'Oral Comprehension'],
  },
  LIT201: {
    shortName: 'Literature in English',
    classAvg: 72.1,
    subjectRank: 12,
    deltaTerm2: 4,
    deltaTerm1: -2,
    category: 'Core',
    color: '#D97706',
    teacherEmail: 'k.mensah@oakridge.edu',
    room: 'Language Room',
    credits: 4,
    modules: ['Poetry Analysis', 'Literary Devices', 'Drama and Prose'],
  },
  GOV201: {
    shortName: 'Government',
    classAvg: 74.9,
    subjectRank: 5,
    deltaTerm2: 4,
    deltaTerm1: 3,
    category: 'Core',
    color: '#0891B2',
    teacherEmail: 'e.nwosu@oakridge.edu',
    room: 'Humanities Room',
    credits: 4,
    modules: ['Citizenship', 'The Constitution', 'Arms of Government'],
  },
  ART201: {
    shortName: 'Visual Arts',
    classAvg: 77.5,
    subjectRank: 2,
    deltaTerm2: 5,
    deltaTerm1: 4,
    category: 'Arts',
    color: '#0E9F6E',
    teacherEmail: 'r.adeyemi@oakridge.edu',
    room: 'Art Studio',
    credits: 3,
    modules: ['Drawing', 'Colour Theory', 'Design and Composition'],
  },
  CRS201: {
    shortName: 'CRS',
    classAvg: 81.2,
    subjectRank: 1,
    deltaTerm2: 4,
    deltaTerm1: 6,
    category: 'Core',
    color: '#4F46E5',
    teacherEmail: 'd.balogun@oakridge.edu',
    room: 'Humanities Room',
    credits: 3,
    modules: ['Old Testament Studies', 'New Testament Studies', 'Christian Ethics'],
  },
  HIS201: {
    shortName: 'History',
    classAvg: 69.8,
    subjectRank: 14,
    deltaTerm2: 4,
    deltaTerm1: -3,
    category: 'Core',
    color: '#E11D48',
    teacherEmail: 'c.okafor@oakridge.edu',
    room: 'Room 204',
    credits: 3,
    modules: ['Pre-colonial Societies', 'Colonial Era', 'Nationalism and Independence'],
  },
}

const RAW_TERM_DATA = {
  term2: {
    label: '2nd Term · 2025/2026',
    shortLabel: 'Term 2',
    rank: 4,
    classSize: 42,
    subjects: [
      { code: 'ECO201', name: 'Economics', ca1: 18, ca2: 17, exam: 52, teacher: 'Mr. Okafor', remark: 'Strong understanding of markets and national income.' },
      { code: 'ENG201', name: 'English Language', ca1: 16, ca2: 17, exam: 48, teacher: 'Mrs. Bello', remark: 'Clear essay architecture; sharpen concise summaries.' },
      { code: 'LIT201', name: 'Literature in English', ca1: 14, ca2: 15, exam: 42, teacher: 'Mr. Mensah', remark: 'Strong reading; revisit poetry analysis and literary devices.' },
      { code: 'GOV201', name: 'Government', ca1: 17, ca2: 16, exam: 49, teacher: 'Dr. Nwosu', remark: 'Consistent well-supported arguments and clear essay structure.' },
      { code: 'ART201', name: 'Visual Arts', ca1: 18, ca2: 18, exam: 53, teacher: 'Ms. Adeyemi', remark: 'Top 5 in cohort; exemplary composition and colour studies.' },
      { code: 'CRS201', name: 'Christian Religious Studies', ca1: 19, ca2: 20, exam: 56, teacher: 'Mr. Balogun', remark: 'Excellent understanding; created a strong visual storytelling project.' },
      { code: 'HIS201', name: 'History', ca1: 13, ca2: 14, exam: 41, teacher: 'Mr. Okafor', remark: 'Focus on historical source analysis before mocks.' },
    ],
    trajectory: [
      { week: 'W1', label: 'Week 1', student: 76.2, median: 72.0 },
      { week: 'W2', label: 'Week 2', student: 77.8, median: 72.6 },
      { week: 'W3', label: 'Week 3', student: 78.4, median: 73.1 },
      { week: 'W4', label: 'Week 4', student: 79.1, median: 73.9, event: 'CA1 Assessments' },
      { week: 'W5', label: 'Week 5', student: 80.5, median: 74.2 },
      { week: 'W6', label: 'Week 6', student: 79.9, median: 74.6 },
      { week: 'W7', label: 'Week 7', student: 81.4, median: 75.1, event: 'CA2 Practicals' },
      { week: 'W8', label: 'Week 8', student: 81.4, median: 75.1 },
      { week: 'W9', label: 'Week 9', student: 81.9, median: 75.4, event: 'Current Standing' },
    ],
  },
  term1: {
    label: '1st Term · 2025/2026',
    shortLabel: 'Term 1',
    rank: 6,
    classSize: 42,
    subjects: [
      { code: 'ECO201', name: 'Economics', ca1: 17, ca2: 16, exam: 49, teacher: 'Mr. Okafor', remark: 'Reliable understanding of demand and supply.' },
      { code: 'ENG201', name: 'English Language', ca1: 15, ca2: 16, exam: 46, teacher: 'Mrs. Bello', remark: 'Thoughtful comprehension and steady participation.' },
      { code: 'LIT201', name: 'Literature in English', ca1: 14, ca2: 13, exam: 40, teacher: 'Mr. Mensah', remark: 'Needs extra practice on text interpretation.' },
      { code: 'GOV201', name: 'Government', ca1: 16, ca2: 15, exam: 47, teacher: 'Dr. Nwosu', remark: 'Good grasp of stoichiometry and molar mass.' },
      { code: 'ART201', name: 'Visual Arts', ca1: 17, ca2: 17, exam: 50, teacher: 'Ms. Adeyemi', remark: 'Attentive in practical sessions and group labs.' },
      { code: 'CRS201', name: 'Christian Religious Studies', ca1: 18, ca2: 19, exam: 54, teacher: 'Mr. Balogun', remark: 'Strong algorithmic logic and debugging instinct.' },
      { code: 'HIS201', name: 'History', ca1: 12, ca2: 13, exam: 39, teacher: 'Mr. Okafor', remark: 'Increase timed drill frequency on historical timelines.' },
    ],
    trajectory: [
      { week: 'W1', label: 'Week 1', student: 72.1, median: 70.4 },
      { week: 'W2', label: 'Week 2', student: 73.0, median: 70.8 },
      { week: 'W3', label: 'Week 3', student: 74.2, median: 71.1 },
      { week: 'W4', label: 'Week 4', student: 75.5, median: 71.9, event: 'CA1 Assessments' },
      { week: 'W5', label: 'Week 5', student: 76.0, median: 72.2 },
      { week: 'W6', label: 'Week 6', student: 75.4, median: 72.5 },
      { week: 'W7', label: 'Week 7', student: 76.9, median: 73.0, event: 'Mid-Term Labs' },
      { week: 'W8', label: 'Week 8', student: 77.2, median: 73.1 },
      { week: 'W9', label: 'Week 9', student: 77.6, median: 73.4, event: 'End of Term' },
    ],
  },
}

export function gradeForScore(total: number): [string, number] {
  if (total >= 85) return ['A1', 4.0]
  if (total >= 75) return ['B2', 3.6]
  if (total >= 70) return ['B3', 3.2]
  if (total >= 65) return ['C4', 2.8]
  if (total >= 60) return ['C5', 2.4]
  return ['C6', 2.0]
}

export function estimateRank(avg: number, term: 'term2' | 'term1'): number {
  const base = term === 'term2' ? 4 : 6
  if (avg >= 86.5) return 1
  if (avg >= 84.0) return 2
  if (avg >= 82.8) return Math.min(base, 3)
  if (avg >= 81.5) return base
  if (avg >= 78.0) return 6
  return 8
}

export function buildLocalTerm(term: 'term2' | 'term1', boost: number): TermDataset {
  const raw = RAW_TERM_DATA[term]
  const subjects: SubjectResult[] = raw.subjects.map((s) => {
    const meta = SUBJECT_META[s.code]
    const total = s.ca1 + s.ca2 + s.exam
    const [grade, gpa] = gradeForScore(total)
    return {
      ...s,
      total,
      grade,
      gpa,
      shortName: meta.shortName,
      classAvg: meta.classAvg,
      subjectRank: term === 'term2' ? meta.subjectRank : meta.subjectRank + 1,
      delta: term === 'term2' ? meta.deltaTerm2 : meta.deltaTerm1,
      category: meta.category,
      color: meta.color,
      teacherEmail: meta.teacherEmail,
      room: meta.room,
      credits: meta.credits,
      modules: meta.modules,
    }
  })

  const average = Number(
    (subjects.reduce((acc, item) => acc + item.total, 0) / subjects.length).toFixed(1),
  )
  const gpa = Number(
    (subjects.reduce((acc, item) => acc + item.gpa, 0) / subjects.length).toFixed(2),
  )
  const classMedian = Number(
    (subjects.reduce((acc, item) => acc + item.classAvg, 0) / subjects.length).toFixed(1),
  )
  const focus = [...subjects].sort((a, b) => a.total - b.total).slice(0, 2)
  const gained = focus.reduce(
    (acc, item) => acc + Math.max(0, Math.min(96, item.total + boost) - item.total),
    0,
  )
  const simulatedAverage = Number(
    ((subjects.reduce((acc, item) => acc + item.total, 0) + gained) / subjects.length).toFixed(1),
  )

  return {
    term,
    termLabel: raw.label,
    shortLabel: raw.shortLabel,
    rank: raw.rank,
    classSize: raw.classSize,
    subjects,
    average,
    gpa,
    classMedian,
    focusSubjects: focus.map((f) => f.name),
    simulatedAverage,
    projectedRank: estimateRank(simulatedAverage, term),
    studyPlan: [
      {
        day: 'Mon & Wed · 4:00 PM',
        subject: focus[0].name,
        goal: `Raise ${focus[0].total}% → ${Math.min(96, focus[0].total + boost)}% through timed past-paper drills`,
        duration: '50 min',
        impact: `+${(Math.min(96, focus[0].total + boost) - focus[0].total) / 7 >= 1 ? ((Math.min(96, focus[0].total + boost) - focus[0].total) / 7).toFixed(1) : '0.8'}% avg`,
      },
      {
        day: 'Tue & Thu · 4:30 PM',
        subject: focus[1].name,
        goal: `Targeted concept clinic on ${focus[1].modules[0]} & worked examples`,
        duration: '45 min',
        impact: '+0.9% avg',
      },
      {
        day: 'Friday · 3:30 PM',
        subject: 'Mixed Timed Mock',
        goal: '40-minute cross-subject synthesis quiz with instant error log',
        duration: '40 min',
        impact: 'Retention lock',
      },
    ],
    trajectory: raw.trajectory,
  }
}

export function mergeApiTerm(local: TermDataset, api: ApiTermResponse, boost: number): TermDataset {
  if (!api.subjects?.length) return local
  const mergedSubjects: SubjectResult[] = api.subjects.map((item) => {
    const meta = SUBJECT_META[item.code]
    const existing = local.subjects.find((s) => s.code === item.code)
    if (!existing && !meta) {
      return {
        ...item,
        shortName: item.name.slice(0, 8),
        classAvg: 75,
        subjectRank: 5,
        delta: 2,
        category: 'Core' as SubjectCategory,
        color: '#2D4EF5',
        teacherEmail: 'faculty@oakridge.edu',
        room: 'Main Hall',
        credits: 3,
        modules: ['Core Curriculum'],
      }
    }
    return {
      ...(existing as SubjectResult),
      ...item,
    }
  })

  const average = api.average ?? local.average
  const simulatedAverage = api.simulatedAverage ?? local.simulatedAverage
  const focusSubjects = api.focusSubjects?.length ? api.focusSubjects : local.focusSubjects
  const studyPlan: StudyStep[] = api.studyPlan?.length
    ? api.studyPlan.map((step, idx) => ({
        ...step,
        duration: local.studyPlan[idx]?.duration ?? '45 min',
        impact: idx === 0 ? `+${(boost / 7).toFixed(1)}% avg` : local.studyPlan[idx]?.impact ?? 'Core gain',
      }))
    : local.studyPlan

  return {
    ...local,
    termLabel: api.termLabel ?? local.termLabel,
    rank: api.rank ?? local.rank,
    classSize: api.classSize ?? local.classSize,
    subjects: mergedSubjects,
    average,
    gpa: api.gpa ?? local.gpa,
    focusSubjects,
    simulatedAverage,
    projectedRank: estimateRank(simulatedAverage, local.term),
    studyPlan,
  }
}

export const TIMETABLE: TimetableDay[] = [
  {
    day: 'Monday',
    short: 'Mon',
    dateLabel: 'Mar 16',
    isToday: true,
    periods: [
      { id: 'm1', time: '08:00 – 08:50', start: '08:00', end: '08:50', subject: 'Economics', code: 'ECO201', room: 'Room 204', teacher: 'Mr. Okafor', color: '#2D4EF5', category: 'Core', status: 'completed', notes: 'Completed · Homework problem set #7 assigned.' },
      { id: 'm2', time: '09:00 – 09:50', start: '09:00', end: '09:50', subject: 'Literature in English', code: 'LIT201', room: 'Language Room', teacher: 'Mr. Mensah', color: '#D97706', category: 'Lab', status: 'live', notes: 'Next up · Bring lab coat and graph book for poetry analysis.' },
      { id: 'm3', time: '10:30 – 11:20', start: '10:30', end: '11:20', subject: 'English Language', code: 'ENG201', room: 'Room 108', teacher: 'Mrs. Bello', color: '#7C3AED', category: 'Core', status: 'upcoming', notes: 'Peer review of argumentative essay drafts.' },
      { id: 'm4', time: '11:30 – 12:20', start: '11:30', end: '12:20', subject: 'Christian Religious Studies', code: 'CRS201', room: 'Humanities Room', teacher: 'Mr. Balogun', color: '#4F46E5', category: 'Studio', status: 'upcoming', notes: 'guided source analysis in pairs.' },
      { id: 'm5', time: '13:20 – 14:15', start: '13:20', end: '14:15', subject: 'Guided Study', code: 'STD002', room: 'Library B', teacher: 'Mr. Okafor', color: '#0E9F6E', category: 'Seminar', status: 'upcoming', notes: 'Optional clinic for History historical source analysis.' },
    ],
  },
  {
    day: 'Tuesday',
    short: 'Tue',
    dateLabel: 'Mar 17',
    periods: [
      { id: 't1', time: '08:00 – 08:50', start: '08:00', end: '08:50', subject: 'Government', code: 'GOV201', room: 'Humanities Room', teacher: 'Dr. Nwosu', color: '#0891B2', category: 'Lab', notes: 'Debate structure and evidence.' },
      { id: 't2', time: '09:00 – 09:50', start: '09:00', end: '09:50', subject: 'History', code: 'HIS201', room: 'Room 204', teacher: 'Mr. Okafor', color: '#E11D48', category: 'Honors', notes: 'Implicit differentiation walkthrough.' },
      { id: 't3', time: '10:30 – 11:20', start: '10:30', end: '11:20', subject: 'Visual Arts', code: 'ART201', room: 'Art Studio', teacher: 'Ms. Adeyemi', color: '#0E9F6E', category: 'Lab', notes: 'Still life drawing and composition assessment prep.' },
      { id: 't4', time: '11:30 – 12:20', start: '11:30', end: '12:20', subject: 'Civic Education', code: 'CIV201', room: 'Hall B', teacher: 'Mr. Danjuma', color: '#64748B', category: 'Seminar', notes: 'Debate: digital citizenship & policy.' },
      { id: 't5', time: '13:20 – 14:15', start: '13:20', end: '14:15', subject: 'Literature in English Clinic', code: 'LIT201', room: 'Language Room', teacher: 'Mr. Mensah', color: '#D97706', category: 'Clinic', notes: 'Small-group optics problem solving.' },
    ],
  },
  {
    day: 'Wednesday',
    short: 'Wed',
    dateLabel: 'Mar 18',
    periods: [
      { id: 'w1', time: '08:00 – 08:50', start: '08:00', end: '08:50', subject: 'English Language', code: 'ENG201', room: 'Room 108', teacher: 'Mrs. Bello', color: '#7C3AED', category: 'Core', notes: 'Timed summary writing exercise.' },
      { id: 'w2', time: '09:00 – 09:50', start: '09:00', end: '09:50', subject: 'Economics', code: 'ECO201', room: 'Room 204', teacher: 'Mr. Okafor', color: '#2D4EF5', category: 'Core', notes: 'Demand and supply exercise.' },
      { id: 'w3', time: '10:30 – 11:20', start: '10:30', end: '11:20', subject: 'Literature in English Practical', code: 'LIT201', room: 'Language Room', teacher: 'Mr. Mensah', color: '#D97706', category: 'Lab', notes: 'Poetry recitation and analysis.' },
      { id: 'w4', time: '11:30 – 12:20', start: '11:30', end: '12:20', subject: 'Christian Religious Studies', code: 'CRS201', room: 'Humanities Room', teacher: 'Mr. Balogun', color: '#4F46E5', category: 'Studio', notes: 'Graph traversal live coding.' },
      { id: 'w5', time: '13:20 – 14:15', start: '13:20', end: '14:15', subject: 'STEM Society', code: 'CLB104', room: 'Innovation Hub', teacher: 'Mr. Balogun', color: '#0891B2', category: 'Club', notes: 'Robotics prototype milestone check.' },
    ],
  },
  {
    day: 'Thursday',
    short: 'Thu',
    dateLabel: 'Mar 19',
    periods: [
      { id: 'th1', time: '08:00 – 08:50', start: '08:00', end: '08:50', subject: 'Visual Arts', code: 'ART201', room: 'Art Studio', teacher: 'Ms. Adeyemi', color: '#0E9F6E', category: 'Lab', notes: 'Studio drawing and composition.' },
      { id: 'th2', time: '09:00 – 09:50', start: '09:00', end: '09:50', subject: 'Government', code: 'GOV201', room: 'Humanities Room', teacher: 'Dr. Nwosu', color: '#0891B2', category: 'Core', notes: 'Government systems and civic responsibilities.' },
      { id: 'th3', time: '10:30 – 11:20', start: '10:30', end: '11:20', subject: 'History', code: 'HIS201', room: 'Room 204', teacher: 'Mr. Okafor', color: '#E11D48', category: 'Honors', notes: 'Matrix determinants & inverses.' },
      { id: 'th4', time: '11:30 – 12:20', start: '11:30', end: '12:20', subject: 'Literature', code: 'LIT201', room: 'Room 110', teacher: 'Mrs. Bello', color: '#7C3AED', category: 'Core', notes: 'Act III character motivation analysis.' },
      { id: 'th5', time: '13:20 – 14:15', start: '13:20', end: '14:15', subject: 'Advisory Hour', code: 'ADV200', room: 'Room 204', teacher: 'Mr. Okafor', color: '#64748B', category: 'Seminar', notes: '1:1 term goal check-ins.' },
    ],
  },
  {
    day: 'Friday',
    short: 'Fri',
    dateLabel: 'Mar 20',
    periods: [
      { id: 'f1', time: '08:00 – 08:50', start: '08:00', end: '08:50', subject: 'Economics', code: 'ECO201', room: 'Room 204', teacher: 'Mr. Okafor', color: '#2D4EF5', category: 'Core', notes: 'Weekly review & problem clinic.' },
      { id: 'f2', time: '09:00 – 09:50', start: '09:00', end: '09:50', subject: 'English Language', code: 'ENG201', room: 'Room 108', teacher: 'Mrs. Bello', color: '#7C3AED', category: 'Core', notes: 'Seminar presentations.' },
      { id: 'f3', time: '10:30 – 11:20', start: '10:30', end: '11:20', subject: 'Art Studio', code: 'CRS201', room: 'Humanities Room', teacher: 'Mr. Balogun', color: '#4F46E5', category: 'Studio', notes: 'Mini-capstone sprint demo.' },
      { id: 'f4', time: '11:30 – 12:20', start: '11:30', end: '12:20', subject: 'Assembly & Ethics', code: 'ASM001', room: 'Auditorium', teacher: 'Principal', color: '#0E9F6E', category: 'Campus', notes: 'Honor roll citations & announcements.' },
      { id: 'f5', time: '13:20 – 14:15', start: '13:20', end: '14:15', subject: 'Athletics / Field', code: 'SPT002', room: 'Main Pitch', teacher: 'Coach Musa', color: '#D97706', category: 'Campus', notes: 'House track qualifiers.' },
    ],
  },
]

const ATTENDANCE_PATTERN: AttendanceStatus[] = [
  'P', 'P', 'P', 'P', 'P', 'P', 'L', 'P', 'P', 'P',
  'P', 'P', 'E', 'P', 'P', 'P', 'P', 'P', 'P', 'P',
  'A', 'P', 'P', 'P', 'L', 'P', 'P', 'P', 'P', 'P',
  'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P',
]

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

export const ATTENDANCE_40D: AttendanceDay[] = ATTENDANCE_PATTERN.map((status, i) => {
  const monthIdx = i < 20 ? 'Feb' : 'Mar'
  const dayNum = i < 20 ? 2 + i + Math.floor(i / 5) * 2 : (i - 20) + 1 + Math.floor((i - 20) / 5) * 2
  const dateLabel = `${monthIdx} ${Math.min(dayNum, 28)}`
  const weekday = WEEKDAYS[i % 5]
  const checkIn =
    status === 'P'
      ? `07:${40 + (i % 14)}`
      : status === 'L'
        ? `08:${11 + (i % 6)}`
        : undefined
  const note =
    status === 'P'
      ? 'Morning gate check-in verified'
      : status === 'L'
        ? 'Arrived during first bell (transit delay)'
        : status === 'E'
          ? 'Approved regional science olympiad travel'
          : 'Unexcused morning absence (follow-up closed)'
  return { dayNumber: i + 1, dateLabel, weekday, status, checkIn, note }
})

export const MONTHLY_ATTENDANCE: MonthlyAttendance[] = [
  { month: 'Dec', present: 17, late: 1, excused: 0, absent: 0 },
  { month: 'Jan', present: 19, late: 1, excused: 1, absent: 0 },
  { month: 'Feb', present: 17, late: 1, excused: 1, absent: 1 },
  { month: 'Mar', present: 18, late: 1, excused: 0, absent: 0 },
]

export const CHECK_IN_LOG: CheckInRecord[] = [
  { id: 'ck1', date: 'Mon, Mar 16', gate: 'North Campus Gate', method: 'NFC Student ID', time: '07:44 AM', status: 'On Time', verifiedBy: 'Auto-Kiosk 02' },
  { id: 'ck2', date: 'Fri, Mar 13', gate: 'North Campus Gate', method: 'NFC Student ID', time: '07:48 AM', status: 'On Time', verifiedBy: 'Auto-Kiosk 01' },
  { id: 'ck3', date: 'Thu, Mar 12', gate: 'Main Reception', method: 'Manual Badge', time: '07:51 AM', status: 'On Time', verifiedBy: 'Sec. Musa' },
  { id: 'ck4', date: 'Wed, Mar 11', gate: 'North Campus Gate', method: 'NFC Student ID', time: '07:39 AM', status: 'On Time', verifiedBy: 'Auto-Kiosk 02' },
  { id: 'ck5', date: 'Fri, Mar 06', gate: 'East Gate', method: 'NFC Student ID', time: '08:14 AM', status: 'Late', verifiedBy: 'Auto-Kiosk 03' },
  { id: 'ck6', date: 'Tue, Mar 03', gate: 'Admin Office', method: 'Parent Note', time: '—', status: 'Excused', verifiedBy: 'Ms. Danladi' },
]

export const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-1',
    title: 'Literature Poetry Analysis',
    subject: 'Literature in English',
    code: 'LIT201',
    color: '#D97706',
    dueLabel: 'Tomorrow · 11:59 PM',
    dueDate: 'Mar 17',
    weight: '10% CA',
    status: 'due_soon',
    progress: 72,
    teacher: 'Mr. Mensah',
    description: 'Submit prism angle measurements, error propagation table, and Snell’s law regression plot.',
  },
  {
    id: 'asg-2',
    title: 'Chain Rule & Implicit Curves Set #4',
    subject: 'History',
    code: 'HIS201',
    color: '#E11D48',
    dueLabel: 'Thu, Mar 19',
    dueDate: 'Mar 19',
    weight: '8% CA',
    status: 'in_progress',
    progress: 45,
    teacher: 'Mr. Okafor',
    description: 'Complete problems 1–18 showing intermediate differentiation steps and domain notes.',
  },
  {
    id: 'asg-3',
    title: 'Rhetorical Essay Final Draft',
    subject: 'English Language',
    code: 'ENG201',
    color: '#7C3AED',
    dueLabel: 'Fri, Mar 20',
    dueDate: 'Mar 20',
    weight: '12% CA',
    status: 'due_soon',
    progress: 85,
    teacher: 'Mrs. Bello',
    description: '900-word persuasive commentary with MLA citations and peer-feedback revisions.',
  },
  {
    id: 'asg-4',
    title: 'Binary Heap Visualizer (Python)',
    subject: 'Christian Religious Studies',
    code: 'CRS201',
    color: '#4F46E5',
    dueLabel: 'Submitted Mar 14',
    dueDate: 'Mar 14',
    weight: '15% Project',
    status: 'submitted',
    progress: 100,
    teacher: 'Mr. Balogun',
    description: 'Command-line heap inspector supporting push, pop, and complexity profiling.',
  },
  {
    id: 'asg-5',
    title: 'Government Constitution Notes',
    subject: 'Government',
    code: 'GOV201',
    color: '#0891B2',
    dueLabel: 'Graded Mar 11',
    dueDate: 'Mar 11',
    weight: '10% CA',
    status: 'graded',
    progress: 100,
    score: '18.5 / 20',
    teacher: 'Dr. Nwosu',
    description: 'Molarity equivalence calculations across three duplicate burette trials.',
  },
  {
    id: 'asg-6',
    title: 'Visual Arts Composition Study',
    subject: 'Visual Arts',
    code: 'ART201',
    color: '#0E9F6E',
    dueLabel: 'Graded Mar 09',
    dueDate: 'Mar 09',
    weight: '10% Lab',
    status: 'graded',
    progress: 100,
    score: '19 / 20',
    teacher: 'Ms. Adeyemi',
    description: 'High-contrast onion epidermis diagram with scale bar and organelle notes.',
  },
]

export const PORTAL_MESSAGES: PortalMessage[] = [
  {
    id: 'msg-1',
    sender: 'Dr. Helen Okonkwo',
    role: 'Principal · Oakridge Academy',
    initials: 'HO',
    avatarColor: '#2D4EF5',
    subject: 'Mid-Term Academic Commendation & Mock Schedule',
    preview: 'Congratulations to SS2B Arts on achieving strong class growth this term...',
    body: [
      'Dear Tobi and Parents,',
      'Congratulations to SS2B Arts on recording a +4.3% improvement in class average between Term 1 (77.6%) and the Week 9 checkpoint (81.9%). Tobi currently holds 4th place in class and remains on the Merit List.',
      'Mock examination timetables will be finalized this Friday. Subject revision clinics remain open every Tuesday and Thursday afternoon in the senior school study room.',
      'Warm regards,\nDr. Helen Okonkwo\nPrincipal, Oakridge Academy',
    ],
    time: '09:12 AM',
    category: 'Notice',
    unread: true,
    pinned: true,
  },
  {
    id: 'msg-2',
    sender: 'Mr. Kwame Mensah',
    role: 'Subject Teacher',
    initials: 'KM',
    avatarColor: '#D97706',
    subject: 'Literature Room Preparation — Poetry Recitation',
    preview: 'Please bring your graph notebook and protective eyewear ahead of Period 2...',
    body: [
      'Good morning Tobi,',
      'For Period 2 today in Language Room, we are running the thin-lens focal length calibration. Your CA2 practical technique scored highly, so I have paired you with Daniel to lead the error-margin analysis.',
      'If you want an extra 15 minutes reviewing poetry analysis before tomorrow’s assignment deadline, drop by during afternoon study hour.',
      'Best,\nMr. Mensah',
    ],
    time: '08:05 AM',
    category: 'Academic',
    unread: true,
    pinned: true,
  },
  {
    id: 'msg-3',
    sender: 'Ms. Grace Danladi',
    role: 'Academic Counselor',
    initials: 'GD',
    avatarColor: '#7C3AED',
    subject: 'Optional Arts and Humanities Challenge Shortlist Confirmation',
    preview: 'Your Christian Religious Studies and Visual Arts scores qualify you for the Regional Finals...',
    body: [
      'Hello Tobi,',
      'Based on your Term 2 standing in Christian Religious Studies (95%) and Visual Arts (89%), your teachers have nominated you for the Lagos Regional Arts and Humanities Challenge.',
      'Please confirm your interest with your parent or guardian by Wednesday afternoon so we can finalize your registration packet.',
      'Kind regards,\nMs. Danladi',
    ],
    time: 'Yesterday',
    category: 'Counseling',
    unread: false,
  },
  {
    id: 'msg-4',
    sender: 'Examinations Office',
    role: 'Registrar & Records',
    initials: 'EO',
    avatarColor: '#0E9F6E',
    subject: '2nd Term Continuous Assessment Ledger Verified',
    preview: 'All CA1 and CA2 marks for 7 registered subjects have been locked and published...',
    body: [
      'Notice of Publication:',
      'All Continuous Assessment scores (CA1 & CA2) for the 2025/2026 Second Term have been verified by Heads of Department and published to your portal transcript.',
      'If you spot any clerical discrepancy, submit a remark inquiry before March 24 at 3:00 PM.',
    ],
    time: 'Mar 14',
    category: 'Exam Office',
    unread: false,
  },
  {
    id: 'msg-5',
    sender: 'Mr. Dapo Balogun',
    role: 'STEM Society Lead',
    initials: 'DB',
    avatarColor: '#4F46E5',
    subject: 'Demo Day Slots Open for Coding Club Projects',
    preview: 'We have reserved six 5-minute showcase slots in the Innovation Hub...',
    body: [
      'Hi everyone,',
      'Following last week’s heap visualizer submission, we’d love for you to demo your Python algorithm walkthrough at Friday’s Innovation Hub showcase.',
      'Reply here if you’d like the 1:35 PM slot.',
      '— Mr. Balogun',
    ],
    time: 'Mar 12',
    category: 'Club',
    unread: false,
  },
]

export const PORTAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Literature in English assignment due tomorrow',
    detail: 'LIT201 · 10% CA weight · 72% draft complete',
    time: '24m ago',
    unread: true,
    tone: 'amber',
    targetTab: 'assignments',
  },
  {
    id: 'n2',
    title: 'Christian Religious Studies rank updated to #1',
    detail: 'CRS201 · 95/100 (A1) · Top mark in class',
    time: '2h ago',
    unread: true,
    tone: 'emerald',
    targetTab: 'courses',
  },
  {
    id: 'n3',
    title: 'Principal posted a new notice',
    detail: 'Mid-Term Academic Commendation & Mock Schedule',
    time: '3h ago',
    unread: false,
    tone: 'indigo',
    targetTab: 'messages',
  },
  {
    id: 'n4',
    title: '14-day punctual check-in streak',
    detail: 'Zero late arrivals since March 06',
    time: 'Today',
    unread: false,
    tone: 'rose',
    targetTab: 'attendance',
  },
]

export const AI_PROMPTS = [
  'How do I move from #4 to #2?',
  'Explain my weakest subject',
  'Build my weekend plan',
  'Summarize Term 2 vs Term 1',
]
