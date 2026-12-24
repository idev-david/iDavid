import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = (props: IconProps) => ({
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
  ...props,
})

export function BrandCrest(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 3L3 7.5L12 12L21 7.5L12 3Z" fill="currentColor" opacity="0.95" />
      <path d="M5.5 10.6V15.4C5.5 17.5 8.4 19.2 12 19.2C15.6 19.2 18.5 17.5 18.5 15.4V10.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 8.5V14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}

export function OverviewIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="3.5" width="7" height="5" rx="1.8" />
      <rect x="13.5" y="11.5" width="7" height="9" rx="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
    </svg>
  )
}

export function CoursesIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 5.5A2 2 0 0 1 6.5 3.5H19.5V18.5H6.5A2 2 0 0 0 4.5 20.5V5.5Z" />
      <path d="M6.5 18.5H19.5V20.5H6.5" />
      <path d="M9 8.5H15.5" />
      <path d="M9 12H13.5" />
    </svg>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5H20.5" />
      <path d="M8 3.2V6.4" />
      <path d="M16 3.2V6.4" />
      <path d="M8.5 14H11" />
      <path d="M13 14H15.5" />
    </svg>
  )
}

export function AttendanceIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5L19 6.5V12C19 16.3 15.9 19.6 12 20.8C8.1 19.6 5 16.3 5 12V6.5L12 3.5Z" />
      <path d="M8.8 12.2L11 14.4L15.4 9.8" />
    </svg>
  )
}

export function SparklesIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5L13.9 8.6L19 10.5L13.9 12.4L12 17.5L10.1 12.4L5 10.5L10.1 8.6L12 3.5Z" />
      <path d="M18.2 15.8L19 17.8L21 18.6L19 19.4L18.2 21.4L17.4 19.4L15.4 18.6L17.4 17.8L18.2 15.8Z" strokeWidth="1.5" />
    </svg>
  )
}

export function AssignmentsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 4.5H15" />
      <rect x="5" y="4.5" width="14" height="16" rx="2.4" />
      <path d="M8.8 10.5L10.2 11.9L13 9.1" />
      <path d="M14.5 11H15.8" />
      <path d="M8.8 15.5H15.2" />
    </svg>
  )
}

export function InboxIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="14" rx="2.4" />
      <path d="M4.2 6.8L12 12.6L19.8 6.8" />
    </svg>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16L20.2 20.2" />
    </svg>
  )
}

export function BellIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M18 15.5V10.5A6 6 0 0 0 6 10.5V15.5L4.5 17.5H19.5L18 15.5Z" />
      <path d="M10 19.5A2.2 2.2 0 0 0 14 19.5" />
    </svg>
  )
}

export function SunIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8V4.8M12 19.2V21.2M4.8 12H2.8M21.2 12H19.2M5.5 5.5L6.9 6.9M17.1 17.1L18.5 18.5M18.5 5.5L17.1 6.9M6.9 17.1L5.5 18.5" />
    </svg>
  )
}

export function MoonIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19.8 14.5A8 8 0 0 1 9.5 4.2A8 8 0 1 0 19.8 14.5Z" />
    </svg>
  )
}

export function PrinterIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 8.5V3.5H17V8.5" />
      <rect x="3.5" y="8.5" width="17" height="8" rx="2" />
      <rect x="7" y="13.5" width="10" height="7" rx="1" fill="none" />
      <path d="M16.5 11.2H16.6" strokeWidth="2.4" />
    </svg>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9.5 6.5L15 12L9.5 17.5" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12.5L9.5 17L19 7.5" />
    </svg>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.5V12.2L15.2 14" />
    </svg>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7.5 16.5L16.5 7.5" />
      <path d="M9 7.5H16.5V15" />
    </svg>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7H20" />
      <path d="M4 12H20" />
      <path d="M4 17H20" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 6.5L17.5 17.5" />
      <path d="M17.5 6.5L6.5 17.5" />
    </svg>
  )
}

export function SlidersIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6.5H14M18 6.5H20" />
      <circle cx="16" cy="6.5" r="2" />
      <path d="M4 12H7M11 12H20" />
      <circle cx="9" cy="12" r="2" />
      <path d="M4 17.5H12M16 17.5H20" />
      <circle cx="14" cy="17.5" r="2" />
    </svg>
  )
}

export function SendIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20.5 3.5L10 14" />
      <path d="M20.5 3.5L14 20.5L10 14L3.5 10L20.5 3.5Z" />
    </svg>
  )
}

export function FilterIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6H20L14 13V18.5L10 20V13L4 6Z" />
    </svg>
  )
}

export function AwardIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5L8 20.5L12 18.2L16 20.5L15 13.5" />
    </svg>
  )
}
