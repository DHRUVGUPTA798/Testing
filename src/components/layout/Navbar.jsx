import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { MenuIcon, CloseIcon } from '../ui/Icons'

// Links are defined once in an array, then rendered for both desktop and mobile.
// To add a page to the menu later, you add one line here.
const links = [
  { to: '/properties', label: 'Browse homes', router: true },
  { to: '/#how-it-works', label: 'How it works' },
  { to: '/register?role=owner', label: 'List your property', router: true },
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-[0.95rem] font-medium transition-colors ${
    isActive ? 'text-brand-700' : 'text-muted hover:text-brand-800'
  }`

export default function Navbar() {
  // `open` controls the mobile menu. useState returns [value, setterFunction].
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
        <Logo />

        {/* Desktop links (hidden below the `md` breakpoint) */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              {l.router ? (
                <NavLink to={l.to} className={linkClass}>{l.label}</NavLink>
              ) : (
                <a href={l.to} className="rounded-lg px-3 py-2 text-[0.95rem] font-medium text-muted transition-colors hover:text-brand-800">
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Button to="/login" variant="ghost" size="sm">Log in</Button>
          <Button to="/register" size="sm">Sign up</Button>
        </div>

        {/* Mobile menu button (hidden from `md` up) */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid h-10 w-10 place-items-center rounded-lg text-brand-800 hover:bg-brand-50 md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper px-4 pb-5 pt-3 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.label}>
                {l.router ? (
                  <NavLink to={l.to} onClick={close} className="block rounded-lg px-3 py-3 font-medium text-ink hover:bg-brand-50">
                    {l.label}
                  </NavLink>
                ) : (
                  <a href={l.to} onClick={close} className="block rounded-lg px-3 py-3 font-medium text-ink hover:bg-brand-50">
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Button to="/login" variant="secondary" onClick={close}>Log in</Button>
            <Button to="/register" onClick={close}>Sign up</Button>
          </div>
        </div>
      )}
    </header>
  )
}
