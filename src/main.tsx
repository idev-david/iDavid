import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './app.css'

const SoundwaveApp = lazy(() => import('./projects/SoundwaveApp'))
const StakewellApp = lazy(() => import('./projects/StakewellApp'))
const CampingPlanApp = lazy(() => import('./projects/CampingPlanApp'))
const ClassBridgeApp = lazy(() => import('./projects/ClassBridgeApp'))
const DiceRollerApp = lazy(() => import('./projects/DiceRollerApp'))
const InvoiceApp = lazy(() => import('./projects/InvoiceApp'))
const QRStudioApp = lazy(() => import('./projects/QRStudioApp'))
const DashApp = lazy(() => import('./projects/DashApp'))
const GooeyTextApp = lazy(() => import('./projects/GooeyTextApp'))
const EventsGuideApp = lazy(() => import('./projects/EventsGuideApp'))
const VideoConverterApp = lazy(() => import('./projects/VideoConverterApp'))
const YoutubeDownloaderApp = lazy(() => import('./projects/YoutubeDownloaderApp'))
const DoodleQrApp = lazy(() => import('./projects/DoodleQrApp'))

const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : ''
const isSoundwave = pathname === '/soundwave'
const isStakewell = pathname === '/stakewell'
const isCampingPlan = pathname === '/campingplan'
const isClassBridge = pathname === '/schoolportal'
const isDiceRoller = pathname === '/dice'
const isInvoice = pathname === '/invoiceGenerator'
const isQrStudio = pathname === '/qr'
const isDash = pathname === '/dash'
const isGooeyText = pathname === '/gooey-text'
const isEventsGuide = pathname === '/eventguide'
const isVideoConverter = pathname === '/videoconverter'
const isYoutubeDownloader = pathname === '/youtube'
const isDoodleQr = pathname === '/doodleqr'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
createRoot(root).render(
  <StrictMode>
    {isSoundwave ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#0b0b0e' }} />}>
        <SoundwaveApp />
      </Suspense>
    ) : isStakewell ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#ffffff' }} />}>
        <StakewellApp />
      </Suspense>
    ) : isCampingPlan ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#f6f5f0' }} />}>
        <CampingPlanApp />
      </Suspense>
    ) : isClassBridge ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#f6f6f3' }} />}>
        <ClassBridgeApp />
      </Suspense>
    ) : isDiceRoller ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#d40000' }} />}>
        <DiceRollerApp />
      </Suspense>
    ) : isInvoice ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#f1f3f6' }} />}>
        <InvoiceApp />
      </Suspense>
    ) : isQrStudio ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#f5f5f3' }} />}>
        <QRStudioApp />
      </Suspense>
    ) : isDash ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#1f1538' }} />}>
        <DashApp />
      </Suspense>
    ) : isGooeyText ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#040406' }} />}>
        <GooeyTextApp />
      </Suspense>
    ) : isEventsGuide ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#f6f6f3' }} />}>
        <EventsGuideApp />
      </Suspense>
    ) : isVideoConverter ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#0d051c' }} />}>
        <VideoConverterApp />
      </Suspense>
    ) : isYoutubeDownloader ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#07070b' }} />}>
        <YoutubeDownloaderApp />
      </Suspense>
    ) : isDoodleQr ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#faf9fd' }} />}>
        <DoodleQrApp />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
