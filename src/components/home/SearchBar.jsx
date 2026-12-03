import { useState } from 'react'
import Button from '../ui/Button'
import { SearchIcon, MapPinIcon, KeyIcon, WalletIcon } from '../ui/Icons'
import { CITIES, PROPERTY_TYPES, BUDGET_RANGES } from '../../data/properties'
import { EMPTY_FILTERS } from '../../services/propertyService'

// REACT CONCEPT — controlled form:
// Each <select> shows `values.x` and updates it on change, so React always
// knows the current form values. The parent only hears about them on submit.

const selectClass =
  'w-full appearance-none rounded-xl border border-line bg-white py-3 pl-10 pr-3 text-[0.95rem] text-ink ' +
  'hover:border-brand-200 focus:border-brand-500'

function Field({ id, label, icon, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-600">{icon}</span>
        {children}
      </div>
    </div>
  )
}

export default function SearchBar({ onSearch }) {
  const [values, setValues] = useState(EMPTY_FILTERS)

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault() // stop the browser's default full-page form submit
    onSearch(values)
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search properties"
      className="grid gap-4 rounded-2xl border border-line bg-white p-4 shadow-lift sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end lg:p-5"
    >
      <Field id="city" label="City" icon={<MapPinIcon className="h-5 w-5" />}>
        <select id="city" name="city" value={values.city} onChange={update} className={selectClass}>
          <option value="">All cities</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Field>

      <Field id="propertyType" label="Property type" icon={<KeyIcon className="h-5 w-5" />}>
        <select id="propertyType" name="propertyType" value={values.propertyType} onChange={update} className={selectClass}>
          <option value="">Any type</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </Field>

      <Field id="budget" label="Monthly budget" icon={<WalletIcon className="h-5 w-5" />}>
        <select id="budget" name="budget" value={values.budget} onChange={update} className={selectClass}>
          {BUDGET_RANGES.map((b) => (
            <option key={b.value} value={b.value}>{b.label}</option>
          ))}
        </select>
      </Field>

      <Button type="submit" size="lg" className="sm:col-span-2 lg:col-span-1">
        <SearchIcon className="h-5 w-5" /> Search
      </Button>
    </form>
  )
}
