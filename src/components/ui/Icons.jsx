// Small inline SVG icon set (no icon library needed).
// Every icon accepts a className, so size/color are controlled with Tailwind
// (e.g. className="h-5 w-5 text-brand-700"). `currentColor` follows the text color.

function Icon({ children, className = 'h-5 w-5', fill = 'none' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const SearchIcon = (p) => (
  <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Icon>
)
export const MapPinIcon = (p) => (
  <Icon {...p}><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></Icon>
)
export const BedIcon = (p) => (
  <Icon {...p}><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" /><circle cx="7" cy="11" r="1.5" /></Icon>
)
export const BathIcon = (p) => (
  <Icon {...p}><path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2" /></Icon>
)
export const HeartIcon = ({ filled, ...p }) => (
  <Icon {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
  </Icon>
)
export const MenuIcon = (p) => (<Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>)
export const CloseIcon = (p) => (<Icon {...p}><path d="m6 6 12 12M18 6 6 18" /></Icon>)
export const ArrowRightIcon = (p) => (<Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>)
export const CheckIcon = (p) => (<Icon {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon>)
export const ShieldIcon = (p) => (
  <Icon {...p}><path d="M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9.5 4.1-1.9 7-5.3 7-9.5V6l-7-3Z" /><path d="m9 12 2.2 2.2L15 10.5" /></Icon>
)
export const ChatIcon = (p) => (
  <Icon {...p}><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 9.5h8M8 12.5h5" /></Icon>
)
export const CalendarIcon = (p) => (
  <Icon {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></Icon>
)
export const WalletIcon = (p) => (
  <Icon {...p}><path d="M4 7a2 2 0 0 1 2-2h12v3" /><rect x="4" y="8" width="16" height="11" rx="2" /><circle cx="16" cy="13.5" r="1.2" /></Icon>
)
export const KeyIcon = (p) => (
  <Icon {...p}><circle cx="8" cy="14" r="4" /><path d="m11 11 8-8M16 6l2.5 2.5M14 8l2 2" /></Icon>
)
export const FilterIcon = (p) => (
  <Icon {...p}><path d="M4 6h16M7 12h10M10 18h4" /></Icon>
)
