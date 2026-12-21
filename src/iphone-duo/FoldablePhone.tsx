import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion, type MotionValue } from 'motion/react'
import './foldable-phone.css'
import { FOLD_DURATION } from './fold-choreography'

type FoldContext = {
  progress: MotionValue<number>
  orientation: MotionValue<number>
  setValue: (value: number) => void
  toggle: (instant?: boolean) => void
  goTo: (target: number, instant?: boolean) => void
  setOrientation: (value: number) => void
  goOrientation: (target: number, instant?: boolean) => void
  toggleOrientation: (instant?: boolean) => void
}
const Context = createContext<FoldContext | undefined>(undefined)

export function useFoldablePhone() {
  const context = useContext(Context)
  if (!context) throw new Error('Foldable phone parts must be inside FoldablePhone.')
  return context
}

export type FoldablePhoneProps = Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  duration?: number
}

export function FoldablePhone({ value, defaultValue = 0, onValueChange, duration = FOLD_DURATION, children, className = '', ...props }: FoldablePhoneProps) {
  const progress = useMotionValue(value ?? defaultValue)
  const orientation = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const destination = useRef(value ?? defaultValue)
  const orientationDest = useRef(0)
  const lastReported = useRef(value ?? defaultValue)
  const animation = useRef<ReturnType<typeof animate> | undefined>(undefined)
  const orientationAnim = useRef<ReturnType<typeof animate> | undefined>(undefined)
  useEffect(() => {
    if (value === undefined || Math.abs(value - lastReported.current) < 0.000001) return
    animation.current?.stop()
    destination.current = Math.max(0, Math.min(1, value))
    progress.set(destination.current)
  }, [value, progress])
  useEffect(() => {
    if (!reducedMotion) return
    animation.current?.stop()
    orientationAnim.current?.stop()
    progress.set(destination.current)
    orientation.set(orientationDest.current)
  }, [reducedMotion, progress, orientation])
  useEffect(() => () => { animation.current?.stop(); orientationAnim.current?.stop() }, [])
  useMotionValueEvent(progress, 'change', latest => { lastReported.current = latest; onValueChange?.(latest) })
  function setValue(next: number) {
    animation.current?.stop()
    destination.current = Math.max(0, Math.min(1, next))
    progress.set(destination.current)
  }
  function goTo(target: number, instant = false) {
    const clamped = Math.max(0, Math.min(1, target))
    animation.current?.stop()
    destination.current = clamped
    if (instant || reducedMotion) { progress.set(clamped); return }
    const dist = Math.abs(clamped - progress.get())
    if (dist < 0.001) { progress.set(clamped); return }
    animation.current = animate(progress, clamped, { duration: duration * Math.max(0.25, dist), ease: 'linear' })
  }
  function toggle(instant = false) {
    const moving = animation.current?.state === 'running'
    const current = moving ? destination.current : progress.get()
    goTo(current >= 0.5 ? 0 : 1, instant)
  }
  function setOrientation(next: number) {
    orientationAnim.current?.stop()
    orientationDest.current = Math.max(0, Math.min(1, next))
    orientation.set(orientationDest.current)
  }
  function goOrientation(target: number, instant = false) {
    const clamped = Math.max(0, Math.min(1, target))
    orientationAnim.current?.stop()
    orientationDest.current = clamped
    if (instant || reducedMotion) { orientation.set(clamped); return }
    const dist = Math.abs(clamped - orientation.get())
    if (dist < 0.001) { orientation.set(clamped); return }
    orientationAnim.current = animate(orientation, clamped, { duration: 0.72 * Math.max(0.35, dist), ease: [0.22, 1, 0.36, 1] })
  }
  function toggleOrientation(instant = false) {
    const moving = orientationAnim.current?.state === 'running'
    const current = moving ? orientationDest.current : orientation.get()
    goOrientation(current >= 0.5 ? 0 : 1, instant)
  }
  return <Context.Provider value={{ progress, orientation, setValue, toggle, goTo, setOrientation, goOrientation, toggleOrientation }}><div {...props} className={`duo-root ${className}`}>{children}</div></Context.Provider>
}

export function FoldToggle({ children, onClick, ...props }: ComponentProps<'button'>) {
  const { progress, toggle } = useFoldablePhone()
  const [open, setOpen] = useState(progress.get() >= 0.5)
  useMotionValueEvent(progress, 'change', value => setOpen(value >= 0.5))
  return <button type="button" {...props} aria-pressed={open} onClick={event => { onClick?.(event); if (!event.defaultPrevented) toggle(event.detail === 0) }}>{children ?? (open ? 'Fold' : 'Unfold')}</button>
}

export function FoldScrubber({ className = '', ...props }: Omit<ComponentProps<'input'>, 'type' | 'min' | 'max' | 'value' | 'onChange' | 'defaultValue'>) {
  const { progress, setValue } = useFoldablePhone()
  const [value, updateValue] = useState(progress.get())
  useMotionValueEvent(progress, 'change', updateValue)
  return <input {...props} className={`duo-scrubber ${className}`} type="range" min={0} max={1} step={0.005} value={value} aria-label={props['aria-label'] ?? 'Fold angle'} aria-valuetext={`${Math.round(value * 180)} degrees open`} onChange={event => setValue(event.currentTarget.valueAsNumber)} />
}

export function PhoneBackground({ children, className = '', ...props }: ComponentProps<'div'> & { children?: ReactNode }) {
  return <div {...props} className={`duo-background ${className}`} aria-hidden="true">{children}</div>
}

export function AppleCredit({ className = '', ...props }: ComponentProps<'a'>) {
  return <a {...props} className={`duo-credit ${className}`} href="https://www.apple.com/iphone-duo/" target="_blank" rel="noopener noreferrer">Model by Apple ↗</a>
}
