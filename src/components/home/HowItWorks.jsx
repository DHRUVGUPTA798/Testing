import { useState } from 'react'
import { SearchIcon, CalendarIcon, ChatIcon, KeyIcon, CheckIcon } from '../ui/Icons'

const flows = {
  tenant: {
    label: 'I\u2019m looking for a home',
    steps: [
      { icon: SearchIcon, title: 'Search & filter', text: 'Pick a city, property type and budget. Compare rent, deposit and amenities side by side.' },
      { icon: ChatIcon, title: 'Ask the owner', text: 'Message the owner inside NestFind to clear doubts. No need to share your phone number first.' },
      { icon: CalendarIcon, title: 'Book a visit', text: 'Request a date and time. The owner approves, and you see the status in your dashboard.' },
    ],
  },
  owner: {
    label: 'I\u2019m renting out a property',
    steps: [
      { icon: KeyIcon, title: 'Create your listing', text: 'Add photos, rent, deposit and amenities in a few minutes. Edit or pause it anytime.' },
      { icon: ChatIcon, title: 'Reply to tenants', text: 'Answer questions from interested tenants in one inbox, organised by property.' },
      { icon: CheckIcon, title: 'Approve visits', text: 'Accept or decline visit requests, then mark the property as rented when it is done.' },
    ],
  },
}

export default function HowItWorks() {
  const [role, setRole] = useState('tenant')
  const flow = flows[role]

  return (
    <section id="how-it-works" className="scroll-mt-20 bg-sand/60 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-700">How it works</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-semibold text-brand-900 sm:text-4xl">
            Three simple steps, whichever side you&rsquo;re on
          </h2>
        </div>

        {/* Toggle: buttons that act like tabs. aria-pressed tells screen readers which is active. */}
        <div className="mx-auto mt-8 flex w-fit flex-wrap justify-center gap-1 rounded-xl border border-line bg-white p-1">
          {Object.entries(flows).map(([key, f]) => (
            <button
              key={key}
              type="button"
              aria-pressed={role === key}
              onClick={() => setRole(key)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                role === key ? 'bg-brand-700 text-white' : 'text-muted hover:text-brand-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {flow.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-line bg-white p-7 shadow-card">
              <span className="absolute right-6 top-5 font-display text-5xl font-semibold text-brand-100" aria-hidden="true">
                {i + 1}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
