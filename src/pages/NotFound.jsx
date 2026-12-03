import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-display text-7xl font-semibold text-brand-200">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-brand-900">We couldn&rsquo;t find that page</h1>
      <p className="mt-3 text-muted">The link may be broken, or the page may have moved.</p>
      <Button to="/" className="mt-8">Back to home</Button>
    </section>
  )
}
