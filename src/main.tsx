import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './app.css'

const SoundwaveApp = lazy(() => import('./projects/SoundwaveApp'))
const StakewellApp = lazy(() => import('./projects/StakewellApp'))

const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : ''
const isSoundwave = pathname === '/soundwave'
const isStakewell = pathname === '/stakewell'

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')
createRoot(root).render(
  <StrictMode>
    {isSoundwave ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#0b0b0e' }} />}>
        <SoundwaveApp />
      </Suspense>
    ) : isStakewell ? (
      <Suspense fallback={<div style={{ minHeight: '100dvh', background: '#070a0f' }} />}>
        <StakewellApp />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
