import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropertyImage from './PropertyImage'
import { BedIcon, BathIcon, MapPinIcon, HeartIcon } from '../ui/Icons'
import { formatINR, formatShortDate, typeLabel } from '../../utils/format'

// REACT CONCEPT — props & state:
// `property` arrives as a prop (data flows DOWN from parent to child).
// `saved` is state: a value this component owns and that re-renders it when changed.
// NOTE: favorites are local-only for now. In a later phase this becomes a real
// "Favorite" saved through the API for the logged-in tenant.

export default function PropertyCard({ property }) {
  const [saved, setSaved] = useState(false)
  const { _id, title, propertyType, rent, deposit, city, locality, bedrooms, bathrooms, furnishing, images, availableFrom } =
    property

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-card transition-shadow hover:shadow-lift">
      <div className="relative aspect-[3/2] overflow-hidden bg-sand">
        <PropertyImage
          src={images[0]}
          type={propertyType}
          seed={_id}
          alt={title}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-800">
          {typeLabel(propertyType)}
        </span>
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${title} from saved` : `Save ${title}`}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-brand-800 transition-colors hover:bg-white"
        >
          <HeartIcon filled={saved} className={`h-5 w-5 ${saved ? 'text-accent-600' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="font-display text-2xl font-semibold text-brand-900">
            {formatINR(rent)}
            <span className="font-sans text-sm font-normal text-muted"> / month</span>
          </p>
          <p className="text-sm text-muted">Deposit {formatINR(deposit)}</p>
        </div>

        <h3 className="text-base font-semibold leading-snug text-ink">
          {/* The link covers the whole card via ::after, so the entire card is clickable. */}
          <Link to={`/properties/${_id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-[var(--radius-card)]">
            {title}
          </Link>
        </h3>

        <p className="flex items-center gap-1.5 text-sm text-muted">
          <MapPinIcon className="h-4 w-4 shrink-0" />
          {locality}, {city}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <BedIcon className="h-4 w-4" /> {bedrooms} {bedrooms === 1 ? 'bed' : 'beds'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BathIcon className="h-4 w-4" /> {bathrooms} {bathrooms === 1 ? 'bath' : 'baths'}
          </span>
          <span>{furnishing}</span>
        </div>
        <p className="text-xs font-medium text-brand-600">Available from {formatShortDate(availableFrom)}</p>
      </div>
    </article>
  )
}
