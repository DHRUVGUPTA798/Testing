import { Link } from 'react-router-dom'

// One Button component for the whole app, so every button looks consistent.
// - `variant` picks the look, `size` picks the padding/text size.
// - Pass `to="/somewhere"` and it renders a router <Link> (for navigation);
//   otherwise it renders a real <button> (for actions like "Search").
// `...rest` forwards any other props (onClick, type, disabled, aria-*).

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors ' +
  'disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-900',
  accent: 'bg-accent-600 text-white hover:bg-accent-700 active:bg-accent-700',
  secondary: 'border border-line bg-white text-brand-800 hover:bg-sand',
  ghost: 'text-brand-800 hover:bg-brand-50',
  light: 'bg-white text-brand-800 hover:bg-brand-50',
  outlineLight: 'border border-white/40 text-white hover:bg-white/10',
}

const sizes = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-[0.95rem]',
  lg: 'px-6 py-3.5 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
