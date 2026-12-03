import { useEffect, useState } from 'react'
import PropertyCard from '../property/PropertyCard'
import PropertyCardSkeleton from '../property/PropertyCardSkeleton'
import Button from '../ui/Button'
import { ArrowRightIcon, SearchIcon } from '../ui/Icons'
import { searchProperties } from '../../services/propertyService'
import { BUDGET_RANGES, PROPERTY_TYPES } from '../../data/properties'

const FEATURED_COUNT = 6

// Builds a readable summary like "Pune · Flat · ₹6,000 – ₹12,000"
function describeFilters(f) {
  const parts = []
  if (f.city) parts.push(f.city)
  if (f.propertyType) parts.push(PROPERTY_TYPES.find((t) => t.value === f.propertyType)?.label)
  if (f.budget !== 'any') parts.push(BUDGET_RANGES.find((b) => b.value === f.budget)?.label)
  return parts.join(' · ')
}

const isFiltered = (f) => Boolean(f.city || f.propertyType || f.budget !== 'any')

export default function ListingsSection({ filters, onClear }) {
  // We store the last response TOGETHER with the filters it was fetched for.
  // If it doesn't match the current filters, a new request is in flight => "loading".
  const [loaded, setLoaded] = useState({ filters: null, attempt: -1, data: [], failed: false })
  const [attempt, setAttempt] = useState(0) // bump to retry after an error

  const filtered = isFiltered(filters)
  const isCurrent = loaded.filters === filters && loaded.attempt === attempt
  const status = !isCurrent ? 'loading' : loaded.failed ? 'error' : 'success' // 'loading' | 'success' | 'error'
  const results = loaded.data

  // REACT CONCEPT — useEffect: runs code AFTER render, and again whenever the
  // values in the [dependency array] change. Here: whenever filters change, reload.
  useEffect(() => {
    let ignore = false // if filters change mid-request, ignore the stale response

    searchProperties(filters)
      .then((data) => {
        if (!ignore) setLoaded({ filters, attempt, data, failed: false })
      })
      .catch(() => {
        if (!ignore) setLoaded({ filters, attempt, data: [], failed: true })
      })

    return () => {
      ignore = true // cleanup runs before the next effect
    }
  }, [filters, attempt])

  const shown = filtered ? results : results.slice(0, FEATURED_COUNT)

  return (
    <section id="listings" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-700">
              {filtered ? 'Search results' : 'Featured homes'}
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl font-semibold text-brand-900 sm:text-4xl" aria-live="polite">
              {filtered
                ? status === 'success'
                  ? `${results.length} ${results.length === 1 ? 'home matches' : 'homes match'} your search`
                  : 'Searching…'
                : 'Explore homes across India'}
            </h2>
            <p className="mt-2 text-muted">
              {filtered ? describeFilters(filters) : 'Sample listings for demonstration. Real listings arrive with owner accounts.'}
            </p>
          </div>
          {filtered && (
            <Button variant="secondary" size="sm" onClick={onClear} className="self-start sm:self-auto">
              Clear filters
            </Button>
          )}
        </div>

        <div className="mt-10" aria-busy={status === 'loading'}>
          {status === 'loading' && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }, (_, i) => <PropertyCardSkeleton key={i} />)}
            </div>
          )}

          {status === 'error' && (
            <div role="alert" className="rounded-2xl border border-line bg-white p-10 text-center">
              <p className="font-display text-xl font-semibold text-brand-900">We couldn't load homes right now</p>
              <p className="mt-2 text-muted">Please check your connection and try again.</p>
              <Button className="mt-5" onClick={() => setAttempt((a) => a + 1)}>Try again</Button>
            </div>
          )}

          {status === 'success' && shown.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center sm:p-14">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-700">
                <SearchIcon className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-xl font-semibold text-brand-900">No homes match those filters</p>
              <p className="mx-auto mt-2 max-w-md text-muted">
                Try a different city or a wider budget, or clear the filters to see all sample homes.
              </p>
              <Button className="mt-6" onClick={onClear}>Clear filters</Button>
            </div>
          )}

          {status === 'success' && shown.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => <PropertyCard key={p._id} property={p} />)}
            </div>
          )}
        </div>

        {status === 'success' && shown.length > 0 && (
          <div className="mt-10 text-center">
            <Button to="/properties" variant="secondary" size="lg">
              Browse all homes <ArrowRightIcon className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

