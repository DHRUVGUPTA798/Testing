import { ShieldIcon, ChatIcon, WalletIcon, CheckIcon } from '../ui/Icons'

// Honest, product-based promises (no invented user counts or fake reviews).
const benefits = [
  { icon: WalletIcon, title: 'Transparent pricing', text: 'Monthly rent and security deposit are shown on every listing, so there are no surprises later.' },
  { icon: ChatIcon, title: 'Talk before you share your number', text: 'Message owners inside NestFind. Only the tenant and the owner of that property can read the conversation.' },
  { icon: ShieldIcon, title: 'Built with safety in mind', text: 'Passwords are stored securely, and every action is checked against your role on the server.' },
  { icon: CheckIcon, title: 'Direct from the owner', text: 'Owners list their own property. You deal with the person who actually decides the rent.' },
]

export default function Benefits() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-700">Why NestFind</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">
            Renting should feel clear and trustworthy
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Most rental searches are scattered across chat groups and outdated posts. NestFind brings the details, the
            conversation and the visit booking into one place.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {benefits.map((b) => (
            <li key={b.title} className="rounded-2xl border border-line bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <b.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
