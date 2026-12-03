import SearchBar from './SearchBar'
import PropertyImage from '../property/PropertyImage'
import { CheckIcon } from '../ui/Icons'

const points = ['Clear rent & deposit upfront', 'Chat with owners in the app', 'Rooms, flats & houses']

export default function Hero({ onSearch, resetKey }) {
  return (
    <section className="relative overflow-hidden bg-sand/60">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-28 pt-12 sm:px-6 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8 lg:pb-32 lg:pt-14">
        <div>
          <p className="mb-4 inline-flex items-center rounded-full border border-brand-200 bg-white px-3.5 py-1 text-sm font-medium text-brand-700">
            Rent directly from owners
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.5rem]">
            Find a home that <span className="text-accent-600">feels like yours.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Search rooms, flats and houses across India. See the real rent and deposit, ask the owner your questions,
            and book a visit, all in one place.
          </p>
          <ul className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {points.map((p) => (
              <li key={p} className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-700 text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative preview card (hidden on small screens to keep mobile focused) */}
        <div className="relative mx-auto hidden w-full max-w-md lg:block" aria-hidden="true">
          <div className="aspect-[5/4] overflow-hidden rounded-[2rem] border-8 border-white shadow-lift">
            <PropertyImage type="house" seed="hero" alt="Illustrated house" />
          </div>
          <div className="absolute -bottom-5 -left-8 rounded-2xl border border-line bg-white px-5 py-4 shadow-lift">
            <p className="text-xs font-medium text-muted">Sample listing</p>
            <p className="font-display text-xl font-semibold text-brand-900">₹22,000 / month</p>
            <p className="text-sm text-muted">2 BHK · HSR Layout</p>
          </div>
        </div>
      </div>

      {/* The search card overlaps the bottom edge of the hero. */}
      <div className="relative z-10 mx-auto -mt-20 max-w-5xl px-4 sm:px-6 lg:-mt-24 lg:px-8">
        <SearchBar key={resetKey} onSearch={onSearch} />
      </div>
    </section>
  )
}
