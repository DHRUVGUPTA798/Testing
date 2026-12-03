import Button from '../ui/Button'
import { ArrowRightIcon } from '../ui/Icons'

export default function CallToAction() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-brand-700 p-8 text-white sm:p-10">
          <h2 className="font-display text-3xl font-semibold">Looking for a home?</h2>
          <p className="mt-3 max-w-md leading-relaxed text-brand-100">
            Browse rooms, flats and houses, save your favourites and request a visit when you find the one.
          </p>
          <Button to="/properties" variant="light" size="lg" className="mt-7">
            Browse homes <ArrowRightIcon className="h-5 w-5" />
          </Button>
        </div>

        <div className="rounded-3xl border border-line bg-sand p-8 sm:p-10">
          <h2 className="font-display text-3xl font-semibold text-brand-900">Own a property?</h2>
          <p className="mt-3 max-w-md leading-relaxed text-muted">
            List a room, flat or house, manage requests and chat with interested tenants from one dashboard.
          </p>
          <Button to="/register?role=owner" variant="accent" size="lg" className="mt-7">
            List your property <ArrowRightIcon className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
