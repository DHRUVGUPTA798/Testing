import { useRef, useState } from 'react'
import Hero from '../components/home/Hero'
import ListingsSection from '../components/home/ListingsSection'
import HowItWorks from '../components/home/HowItWorks'
import Benefits from '../components/home/Benefits'
import CallToAction from '../components/home/CallToAction'
import { EMPTY_FILTERS } from '../services/propertyService'

// REACT CONCEPT — "lifting state up":
// The search form (in Hero) and the results (in ListingsSection) are siblings.
// Siblings can't talk directly, so the filters live in their common parent (Home).
// Hero calls handleSearch -> Home updates `filters` -> ListingsSection reloads.

export default function Home() {
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [resetKey, setResetKey] = useState(0)
  const listingsRef = useRef(null)

  const scrollToListings = () =>
    // setTimeout lets React finish updating before we scroll
    setTimeout(() => listingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)

  const handleSearch = (newFilters) => {
    setFilters(newFilters)
    scrollToListings()
  }

  const handleClear = () => {
    setFilters(EMPTY_FILTERS)
    setResetKey((k) => k + 1) // remounts the search form so its dropdowns reset too
  }

  return (
    <>
      <Hero onSearch={handleSearch} resetKey={resetKey} />
      <div ref={listingsRef} className="scroll-mt-16">
        <ListingsSection filters={filters} onClear={handleClear} />
      </div>
      <HowItWorks />
      <Benefits />
      <CallToAction />
    </>
  )
}
