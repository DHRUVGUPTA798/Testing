import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'

const YEAR = new Date().getFullYear()

const columns = [
  {
    heading: 'For tenants',
    links: [
      { to: '/properties', label: 'Browse homes' },
      { to: '/register', label: 'Create account' },
      { to: '/login', label: 'Log in' },
    ],
  },
  {
    heading: 'For owners',
    links: [
      { to: '/register?role=owner', label: 'List your property' },
      { to: '/login', label: 'Owner log in' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-brand-200">
            Rooms, flats and houses for rent across India. Tenants and owners connect directly, with clear prices and no
            broker in between.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{col.heading}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-brand-200 transition-colors hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-brand-200 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {YEAR} NestFind. All rights reserved.</p>
          <p>Property listings currently shown are sample data for demonstration.</p>
        </div>
      </div>
    </footer>
  )
}
