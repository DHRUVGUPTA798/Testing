import { Link } from 'react-router-dom'

// Brand mark: a house outline with a warm "nest" dot, plus the wordmark.
// `light` switches to white text for use on the dark footer.
export default function Logo({ light = false }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5" aria-label="NestFind home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-700">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M7 15.5 16 8l9 7.5V24a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"
            fill="none"
            stroke="#fdf8f1"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="18" r="2.4" fill="#e07a4f" />
        </svg>
      </span>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? 'text-paper' : 'text-brand-900'}`}>
        Nest<span className="text-accent-500">Find</span>
      </span>
    </Link>
  )
}
