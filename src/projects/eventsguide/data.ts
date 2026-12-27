export type LumaCategory =
  | 'Tech'
  | 'AI'
  | 'Design'
  | 'Games'
  | 'Books'
  | 'Food & Drink'
  | 'Running'
  | 'Arts & Culture'
  | 'Climate'
  | 'Fitness'
  | 'Wellness'
  | 'Crypto'
  | 'Family'

export interface LumaEvent {
  id: string
  title: string
  category: LumaCategory
  city: string
  venue: string
  dateLabel: string
  timeLabel: string
  isoStart: string
  isoEnd: string
  priceLabel: string
  isFree: boolean
  host: string
  hostRole: string
  attendees: number
  gradient: string
  posterTag: string
  description: string
}

export interface MajorEvent {
  id: string
  title: string
  dates: string
  city: string
  badgeBg: string
  badgeText: string
  short: string
}

export interface GlobalCommunity {
  id: string
  name: string
  description: string
  bg: string
  fg: string
  mark: string
  category: LumaCategory
}

export interface FloatingPoster {
  id: string
  title: string
  subtitle?: string
  bg: string
  fg: string
  accent?: string
  badge?: 'code' | 'cocktail' | 'burst' | 'run' | 'grill' | 'cards' | 'earth' | 'workshop' | 'pizza' | 'megaphone' | 'keys' | 'turkey' | 'beach' | 'yoga'
  posClass: string
  size: 'sm' | 'md' | 'lg'
  floatDuration: number
  floatDelay: number
  eventId: string
  portalImage?: string
}

export const LUMO_CATEGORIES: Array<{ name: LumaCategory; color: string }> = [
  { name: 'Family', color: '#a855f7' },
  { name: 'Books', color: '#eab308' },
  { name: 'Games', color: '#d97706' },
  { name: 'Tech', color: '#3b82f6' },
  { name: 'Food & Drink', color: '#f97316' },
  { name: 'AI', color: '#ec4899' },
  { name: 'Running', color: '#84cc16' },
  { name: 'Arts & Culture', color: '#eab308' },
  { name: 'Climate', color: '#10b981' },
  { name: 'Fitness', color: '#06b6d4' },
  { name: 'Wellness', color: '#14b8a6' },
  { name: 'Crypto', color: '#8b5cf6' },
]

export const MAJOR_EVENTS: MajorEvent[] = [
  { id: 'ces', title: 'CES', dates: '1/6 - 1/9', city: 'Las Vegas', badgeBg: '#1e293b', badgeText: '#ffffff', short: 'CES' },
  { id: 'nrf', title: 'NRF', dates: '1/10 - 1/12', city: 'New York', badgeBg: '#f4f4f5', badgeText: '#111827', short: 'NRF' },
  { id: 'jpm', title: 'J.P. Morgan Healt...', dates: '1/11 - 1/14', city: 'San Franc...', badgeBg: '#f3f4f6', badgeText: '#374151', short: 'JPM' },
  { id: 'ice', title: 'ICE Barcelona', dates: '1/18 - 1/20', city: 'Barcelona', badgeBg: '#581c87', badgeText: '#ffffff', short: 'ICE' },
]

export const GLOBAL_COMMUNITIES: GlobalCommunity[] = [
  {
    id: 'reading-rhythms',
    name: 'Reading Rhythms Global',
    description: 'Not a book club. A reading party. Read with friends to live ambient music.',
    bg: '#18181b',
    fg: '#ffffff',
    mark: 'RR',
    category: 'Books',
  },
  {
    id: 'build-club',
    name: 'Build Club',
    description: 'The most collaborative AI community in the world (50+ cities).',
    bg: '#fef3c7',
    fg: '#1d4ed8',
    mark: 'BC',
    category: 'AI',
  },
  {
    id: 'design-buddies',
    name: 'Design Buddies',
    description: 'Events for all creatives across SF/LA, online, and the world!',
    bg: '#fce7f3',
    fg: '#be185d',
    mark: 'DB',
    category: 'Arts & Culture',
  },
  {
    id: 'spacexs',
    name: 'X Builders Community',
    description: 'Hardware, robotics, and frontier engineering meetups in 250+ cities.',
    bg: '#f4f4f5',
    fg: '#111827',
    mark: '𝕏',
    category: 'Tech',
  },
  {
    id: 'coffee-club',
    name: 'Creative Coffee Club',
    description: 'Unique morning experiences for creatives and builders in major hubs.',
    bg: '#fef9c3',
    fg: '#ea580c',
    mark: '☕',
    category: 'Food & Drink',
  },
  {
    id: 'deepmind-dev',
    name: 'DeepMind Developers',
    description: 'Connect with Gemini & Google DeepMind builders at local hack nights.',
    bg: '#eff6ff',
    fg: '#2563eb',
    mark: '✦',
    category: 'AI',
  },
]

export const FLOATING_POSTERS: FloatingPoster[] = [
  { id: 'fp-1', title: 'BEACH PARTY', subtitle: 'SUMMER 25', bg: 'linear-gradient(180deg, #3b82f6 0%, #93c5fd 42%, #fbcfe8 68%, #f8fafc 100%)', fg: '#0f172a', badge: 'beach', posClass: 'fp-p1', size: 'md', floatDuration: 7.2, floatDelay: 0.1, eventId: 'rooftop-social', portalImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-2', title: 'Cocktail Hour', subtitle: 'JOIN US & HAVE FUN', bg: 'linear-gradient(180deg, #064e3b 0%, #022c22 100%)', fg: '#ecfdf5', accent: '#6ee7b7', badge: 'cocktail', posClass: 'fp-p2', size: 'md', floatDuration: 6.4, floatDelay: 0.6, eventId: 'rooftop-social', portalImage: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-3', title: 'NEURAL LABS', subtitle: 'AI SUMMIT', bg: 'linear-gradient(160deg, #020617 0%, #1e3a8a 60%, #3b82f6 100%)', fg: '#e0f2fe', badge: 'yoga', posClass: 'fp-p3', size: 'lg', floatDuration: 7.8, floatDelay: 0.3, eventId: 'paris-ai-hack', portalImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-4', title: 'BREATHE', subtitle: 'YOGA SESSION', bg: 'linear-gradient(180deg, #fef3c7 0%, #fdba74 52%, #9a3412 100%)', fg: '#fffbeb', badge: 'yoga', posClass: 'fp-p4', size: 'lg', floatDuration: 6.9, floatDelay: 1.1, eventId: 'sunday-run-club', portalImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-5', title: 'WORKSHOP', subtitle: 'BUILD TOGETHER', bg: '#c4b5fd', fg: '#1e1b4b', badge: 'workshop', posClass: 'fp-p5', size: 'lg', floatDuration: 7.4, floatDelay: 0.4, eventId: 'lagos-ai-summit', portalImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-6', title: 'make the earth happy', subtitle: 'CLIMATE', bg: 'linear-gradient(135deg, #14532d 0%, #16a34a 60%, #86efac 100%)', fg: '#ffffff', badge: 'earth', posClass: 'fp-p6', size: 'sm', floatDuration: 6.1, floatDelay: 0.9, eventId: 'climate-summit', portalImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-7', title: 'Happy THANKSGIVING', subtitle: 'DINNER', bg: '#fef9c3', fg: '#b91c1c', badge: 'turkey', posClass: 'fp-p7', size: 'lg', floatDuration: 7.6, floatDelay: 0.2, eventId: 'creative-brunch', portalImage: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-8', title: 'Poker NIGHT', subtitle: 'FRIDAY 8PM', bg: 'linear-gradient(135deg, #09090b 0%, #14532d 100%)', fg: '#fef2f2', accent: '#f87171', badge: 'cards', posClass: 'fp-p8', size: 'md', floatDuration: 6.7, floatDelay: 0.7, eventId: 'rooftop-social', portalImage: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-9', title: 'DINNER PARTY', subtitle: 'GOOD FRIENDS', bg: 'linear-gradient(135deg, #1c1917 0%, #44403c 100%)', fg: '#facc15', posClass: 'fp-p9', size: 'sm', floatDuration: 6.3, floatDelay: 1.2, eventId: 'creative-brunch', portalImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-10', title: "IT'S BBQ DAY", subtitle: 'COOKOUT', bg: 'linear-gradient(135deg, #fff1f2 0%, #fecdd3 100%)', fg: '#1e3a8a', accent: '#dc2626', badge: 'grill', posClass: 'fp-p10', size: 'sm', floatDuration: 7.1, floatDelay: 0.5, eventId: 'rooftop-social', portalImage: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-11', title: "LET'S RUN", subtitle: '5K CLUB', bg: 'linear-gradient(160deg, #bef264 0%, #2563eb 56%, #1e3a8a 100%)', fg: '#ffffff', badge: 'run', posClass: 'fp-p11', size: 'md', floatDuration: 6.8, floatDelay: 1.0, eventId: 'sunday-run-club', portalImage: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-12', title: 'PIZZA', subtitle: 'NIGHT', bg: 'linear-gradient(135deg, #fef08a 0%, #f97316 100%)', fg: '#ffffff', badge: 'pizza', posClass: 'fp-p12', size: 'lg', floatDuration: 7.5, floatDelay: 0.8, eventId: 'creative-brunch', portalImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-13', title: 'HACK', subtitle: 'BUILD REALITY', bg: 'linear-gradient(135deg, #0f172a 0%, #3b0764 55%, #ec4899 100%)', fg: '#f9a8d4', badge: 'keys', posClass: 'fp-p13', size: 'lg', floatDuration: 6.5, floatDelay: 0.4, eventId: 'lagos-ai-summit', portalImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-14', title: 'BOOK TALK', subtitle: 'AUTHOR', bg: 'linear-gradient(135deg, #fde047 0%, #fb7185 50%, #38bdf8 100%)', fg: '#18181b', badge: 'burst', posClass: 'fp-p14', size: 'md', floatDuration: 7.3, floatDelay: 1.3, eventId: 'reading-night', portalImage: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-15', title: 'Paris AI Hackathon', subtitle: '</>', bg: '#0000eb', fg: '#ffffff', badge: 'code', posClass: 'fp-p15', size: 'md', floatDuration: 6.6, floatDelay: 0.5, eventId: 'paris-ai-hack', portalImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=420&q=80' },
  { id: 'fp-16', title: 'PITCH YOUR IDEA', subtitle: 'DEMO NIGHT', bg: 'linear-gradient(135deg, #fef08a 0%, #c084fc 100%)', fg: '#4c1d95', badge: 'megaphone', posClass: 'fp-p16', size: 'lg', floatDuration: 7.0, floatDelay: 0.9, eventId: 'founders-demo', portalImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=420&q=80' },
]

export const INITIAL_LUMO_EVENTS: LumaEvent[] = [
  {
    id: 'paris-ai-hack',
    title: 'Paris AI & Agents Hackathon',
    category: 'AI',
    city: 'Paris',
    venue: 'Station F',
    dateLabel: 'Sat, Mar 28',
    timeLabel: '9:30 AM – 8:00 PM CET',
    isoStart: '20260328T083000Z',
    isoEnd: '20260328T190000Z',
    priceLabel: 'Free',
    isFree: true,
    host: 'Build Club',
    hostRole: 'Global AI Community',
    attendees: 310,
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #ec4899 100%)',
    posterTag: '</> AI Hackathon',
    description:
      'A weekend sprint bringing together 300+ AI engineers, designers, and founders to ship live multi-agent apps and tool-use prototypes.',
  },
  {
    id: 'lagos-ai-summit',
    title: 'Lagos Builders & Product Night',
    category: 'Tech',
    city: 'Lagos',
    venue: 'Landmark Centre, Victoria Island',
    dateLabel: 'Thu, Apr 2',
    timeLabel: '5:30 PM – 9:00 PM WAT',
    isoStart: '20260402T163000Z',
    isoEnd: '20260402T200000Z',
    priceLabel: 'Free',
    isFree: true,
    host: 'DeepMind Developers',
    hostRole: 'Local Builder Chapter',
    attendees: 245,
    gradient: 'linear-gradient(135deg, #0f172a 0%, #2563eb 55%, #38bdf8 100%)',
    posterTag: 'Tech · Live Demos',
    description:
      'Lightning product demos, engineering lightning talks, and open networking with full-stack & mobile builders across Lagos.',
  },
  {
    id: 'sunday-run-club',
    title: 'Morning 5K Run Club + Matcha',
    category: 'Running',
    city: 'London',
    venue: 'Regent’s Park Broad Walk',
    dateLabel: 'Sun, Mar 29',
    timeLabel: '8:30 AM – 10:30 AM GMT',
    isoStart: '20260329T083000Z',
    isoEnd: '20260329T103000Z',
    priceLabel: 'Free',
    isFree: true,
    host: 'Creative Coffee Club',
    hostRole: 'Run & Wellness',
    attendees: 142,
    gradient: 'linear-gradient(135deg, #14532d 0%, #16a34a 55%, #a3e635 100%)',
    posterTag: "LET'S RUN · 5K",
    description:
      'All-pace 5K community run through Regent’s Park followed by iced matcha, espresso, and casual founder/designer chats.',
  },
  {
    id: 'founders-demo',
    title: 'Pitch Your Idea: Indie Demo Night',
    category: 'Tech',
    city: 'San Francisco',
    venue: 'Dogpatch Loft',
    dateLabel: 'Wed, Apr 8',
    timeLabel: '6:00 PM – 9:00 PM PDT',
    isoStart: '20260409T010000Z',
    isoEnd: '20260409T040000Z',
    priceLabel: '$15',
    isFree: false,
    host: 'Build Club',
    hostRole: 'Startup Showcase',
    attendees: 190,
    gradient: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #f59e0b 100%)',
    posterTag: 'PITCH IDEA',
    description:
      'Eight builders showcase live demos on the projector in 4 minutes flat. Zero slide decks, real shipping products only.',
  },
  {
    id: 'reading-night',
    title: 'Reading Rhythms: Candlelight Chapter',
    category: 'Books',
    city: 'New York',
    venue: 'Crosby Street Atelier',
    dateLabel: 'Fri, Apr 3',
    timeLabel: '7:00 PM – 9:30 PM EDT',
    isoStart: '20260403T230000Z',
    isoEnd: '20260404T013000Z',
    priceLabel: '$20',
    isFree: false,
    host: 'Reading Rhythms Global',
    hostRole: 'Reading Party',
    attendees: 118,
    gradient: 'linear-gradient(135deg, #27272a 0%, #52525b 55%, #facc15 100%)',
    posterTag: 'BOOK TALK',
    description:
      'Bring whatever book you are currently reading. 45 minutes of quiet reading to live ambient synth followed by 1-on-1 conversations.',
  },
  {
    id: 'creative-brunch',
    title: 'Sunday Design & Brunch Social',
    category: 'Food & Drink',
    city: 'Berlin',
    venue: 'Mitte Courtyard',
    dateLabel: 'Sun, Apr 12',
    timeLabel: '11:30 AM – 2:30 PM CET',
    isoStart: '20260412T093000Z',
    isoEnd: '20260412T123000Z',
    priceLabel: '€22',
    isFree: false,
    host: 'Design Buddies',
    hostRole: 'Creative Meetup',
    attendees: 76,
    gradient: 'linear-gradient(135deg, #881337 0%, #e11d48 55%, #fb7185 100%)',
    posterTag: 'Brunch',
    description:
      'Family-style pastries, specialty coffee, and relaxed table conversations for product designers, illustrators, and frontend engineers.',
  },
  {
    id: 'rooftop-social',
    title: 'Golden Hour Rooftop Listening Party',
    category: 'Arts & Culture',
    city: 'Lagos',
    venue: 'Ikoyi Terrace',
    dateLabel: 'Sat, Apr 4',
    timeLabel: '5:30 PM – 10:30 PM WAT',
    isoStart: '20260404T163000Z',
    isoEnd: '20260404T213000Z',
    priceLabel: 'Free',
    isFree: true,
    host: 'Creative Coffee Club',
    hostRole: 'Culture & Music',
    attendees: 160,
    gradient: 'linear-gradient(135deg, #431407 0%, #ea580c 55%, #f59e0b 100%)',
    posterTag: 'Rooftop Set',
    description:
      'Vinyl sets, warm lighting, and community conversations celebrating independent music and visual artists.',
  },
  {
    id: 'climate-summit',
    title: 'Clean Grid & Climate Tech Forum',
    category: 'Climate',
    city: 'London',
    venue: 'King’s Cross Hub',
    dateLabel: 'Tue, Apr 14',
    timeLabel: '6:00 PM – 8:30 PM GMT',
    isoStart: '20260414T180000Z',
    isoEnd: '20260414T203000Z',
    priceLabel: 'Free',
    isFree: true,
    host: 'X Builders Community',
    hostRole: 'Climate & Energy',
    attendees: 95,
    gradient: 'linear-gradient(135deg, #064e3b 0%, #0d9488 55%, #34d399 100%)',
    posterTag: 'Climate Tech',
    description:
      'Founders and energy engineers discussing grid telemetry, battery storage software, and hardware startups.',
  },
]
