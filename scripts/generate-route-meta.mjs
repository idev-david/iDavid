import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'dist')
const PUBLIC_DIR = path.join(ROOT, 'public')
const SITE_ORIGIN = 'https://idavid.dev'

const ROUTES = [
  {
    route: '/soundwave',
    title: 'Soundwave — Music Streaming & Audio Player | iDavid',
    ogTitle: 'Soundwave — Music Streaming & Audio Player',
    description:
      'Responsive music streaming web app with playlist management, live search, queue controls, and an interactive audio player built with React and TypeScript.',
    image: '/work/landscape/soundwave.jpg',
    themeColor: '#0b0b0e',
  },
  {
    route: '/stakewell',
    title: 'Stakewell — Crypto & Portfolio Trading Dashboard | iDavid',
    ogTitle: 'Stakewell — Crypto & Portfolio Trading Dashboard',
    description:
      'Multi-view crypto market intelligence and portfolio dashboard with interactive charts, wallet breakdown, and real-time asset tracking.',
    image: '/work/landscape/stakewell.jpg',
    themeColor: '#ffffff',
  },
  {
    route: '/campingplan',
    title: 'CampingPlan — Interactive Trail & Campsite Explorer | iDavid',
    ogTitle: 'CampingPlan — Interactive Trail & Campsite Explorer',
    description:
      'Interactive outdoor trip planner with custom map exploration, campground details, weather previews, and amenity filtering.',
    image: '/work/landscape/campingplan.jpg',
    themeColor: '#f6f5f0',
  },
  {
    route: '/schoolportal',
    title: 'ClassBridge — Student & Academic Management Portal | iDavid',
    ogTitle: 'ClassBridge — Student & Academic Management Portal',
    description:
      'Full-featured academic portal with course analytics, attendance heatmaps, grade simulator, messaging inbox, and AI study workspace.',
    image: '/work/landscape/classbridge.jpg',
    themeColor: '#f6f6f3',
  },
  {
    route: '/dice',
    title: '3D Dice Simulator — Interactive Physics Roller | iDavid',
    ogTitle: '3D Dice Simulator — Interactive Physics Roller',
    description:
      'Interactive 3D dice roller with WebGL physics, custom themes, roll history drawer, and synthesized Web Audio sound effects.',
    image: '/work/landscape/dice-simulator.jpg',
    themeColor: '#d40000',
  },
  {
    route: '/invoiceGenerator',
    title: 'Invoice Generator — Client Billing & PDF Studio | iDavid',
    ogTitle: 'Invoice Generator — Client Billing & PDF Studio',
    description:
      'Clean client invoicing studio with live line-item calculations, tax/discount presets, saved drafts, and instant print-ready PDF export.',
    image: '/work/invoice-generator.jpg',
    themeColor: '#f1f3f6',
  },
  {
    route: '/qr',
    title: 'QR Studio — Custom QR Code Designer & Exporter | iDavid',
    ogTitle: 'QR Studio — Custom QR Code Designer & Exporter',
    description:
      'Custom QR code generator supporting URLs, Wi-Fi, vCards, custom colors, corner styles, and crisp PNG/SVG downloads.',
    image: '/work/qr-studio.jpg',
    themeColor: '#f5f5f3',
  },
  {
    route: '/dash',
    title: 'Dash 3D — OutRun-Inspired Highway Racer | iDavid',
    ogTitle: 'Dash 3D — OutRun-Inspired Highway Racer',
    description:
      'Lightweight 3D OutRun-inspired highway racer featuring a sculpted 3D sports coupe, procedural tarmac, 3-lane traffic, nitro boost, and Web Audio synth.',
    image: '/work/dash-3d.jpg',
    themeColor: '#1f1538',
  },
  {
    route: '/gooey-text',
    title: 'Gooey Text — Interactive SVG Morphing Typography | iDavid',
    ogTitle: 'Gooey Text — Interactive SVG Morphing Typography',
    description:
      'Interactive SVG gooey-filter typography experiment with smooth liquid letterform transitions and live keyboard input.',
    image: '/work/gooey-text.jpg',
    themeColor: '#040406',
  },
  {
    route: '/eventguide',
    title: 'EventsGuide — Event Discovery & Ticketing Platform | iDavid',
    ogTitle: 'EventsGuide — Event Discovery & Ticketing Platform',
    description:
      'Event discovery and community platform featuring curated city feeds, category filtering, event detail views, and organizer tools.',
    image: '/work/events-guide.jpg',
    themeColor: '#f6f6f3',
  },
  {
    route: '/videoconverter',
    title: 'LocalMux: MKV to MP4 — In-Browser FFmpeg Video Converter | iDavid',
    ogTitle: 'LocalMux: MKV to MP4 — In-Browser Video Converter',
    description:
      'Privacy-first client-side video converter powered by FFmpeg WebAssembly. Remuxes MKV, WebM, MOV, and AVI to MP4 losslessly on-device.',
    image: '/work/landscape/video-converter.jpg',
    themeColor: '#0d051c',
  },
  {
    route: '/youtube',
    title: 'YouTube Downloader — Video & Audio Extractor | iDavid',
    ogTitle: 'YouTube Downloader — Video & Audio Extractor',
    description:
      'Full-stack YouTube video and audio extractor backed by Python FastAPI, yt-dlp, and FFmpeg on a dedicated VPS, streaming 1080p/4K MP4 and MP3.',
    image: '/work/landscape/youtube-downloader.jpg',
    themeColor: '#07070b',
  },
  {
    route: '/doodleqr',
    title: 'DoodleQR — Make a Scannable Doodle QR Code | iDavid',
    ogTitle: 'DoodleQR — Scannable Doodle QR Code Generator',
    description:
      'Turn any link and a short message or freehand drawing into a scan-verified doodle QR code in your browser.',
    image: '/work/qr-studio.jpg',
    themeColor: '#faf9fd',
  },
]

function escapeHtmlAttr(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function replaceMetaTag(html, attrName, attrValue, newContent) {
  const escaped = escapeHtmlAttr(newContent)
  const re = new RegExp(
    `(<meta\\s+${attrName}="${attrValue}"\\s+content=")([^"]*)("[^>]*>)`,
    'i',
  )
  if (!re.test(html)) {
    throw new Error(`Could not find meta tag ${attrName}="${attrValue}" in dist/index.html`)
  }
  return html.replace(re, `$1${escaped}$3`)
}

const baseHtmlPath = path.join(DIST_DIR, 'index.html')
if (!fs.existsSync(baseHtmlPath)) {
  throw new Error('dist/index.html not found. Run vite build first.')
}
const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8')

for (const item of ROUTES) {
  const relImg = item.image.replace(/^\/+/, '')
  const publicImgPath = path.join(PUBLIC_DIR, relImg)
  if (!fs.existsSync(publicImgPath)) {
    throw new Error(`Missing OG image in public/: ${publicImgPath}`)
  }

  const canonicalUrl = `${SITE_ORIGIN}${item.route}`
  const imageUrl = `${SITE_ORIGIN}${item.image}`
  const imageType = item.image.endsWith('.png') ? 'image/png' : 'image/jpeg'

  let html = baseHtml
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtmlAttr(item.title)}</title>`)
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
  )
  html = replaceMetaTag(html, 'name', 'theme-color', item.themeColor)
  html = replaceMetaTag(html, 'name', 'description', item.description)

  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl)
  html = replaceMetaTag(html, 'property', 'og:title', item.ogTitle)
  html = replaceMetaTag(html, 'property', 'og:description', item.description)
  html = replaceMetaTag(html, 'property', 'og:image', imageUrl)
  html = replaceMetaTag(html, 'property', 'og:image:secure_url', imageUrl)
  html = replaceMetaTag(html, 'property', 'og:image:type', imageType)
  html = replaceMetaTag(html, 'property', 'og:image:alt', item.ogTitle)

  html = replaceMetaTag(html, 'name', 'twitter:title', item.ogTitle)
  html = replaceMetaTag(html, 'name', 'twitter:description', item.description)
  html = replaceMetaTag(html, 'name', 'twitter:image', imageUrl)
  html = replaceMetaTag(html, 'name', 'twitter:image:alt', item.ogTitle)

  const outDir = path.join(DIST_DIR, item.route.replace(/^\/+/, ''))
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8')
}

console.log(`Generated route-specific metadata HTML for ${ROUTES.length} routes.`)
