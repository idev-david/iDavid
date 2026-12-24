import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './app.css'

const SoundwaveApp = lazy(() => import('./projects/SoundwaveApp'))
const StakewellApp = lazy(() => import('./projects/StakewellApp'))
const CampingPlanApp = lazy(() => import('./projects/CampingPlanApp'))
const ClassBridgeApp = lazy(() => import('./projects/ClassBridgeApp'))
const DiceRollerApp = lazy(() => import('./projects/DiceRollerApp'))

const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : ''
const isSoundwave = pathname === '/soundwave'
const isStakewell = pathname === '/stakewell'
const isCampingPlan = pathname === '/campingplan'
const isClassBridge = pathname === '/schoolportal'
const isDiceRoller = pathname === '/dice'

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
    ) : (
      <App />
    )}
  </StrictMode>,
)
