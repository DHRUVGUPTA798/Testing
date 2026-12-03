import { useLocation } from 'react-router-dom'
import Button from '../components/ui/Button'

// A temporary page for routes planned in the PRD but not built yet.
// It keeps navbar links from leading to a confusing 404.
export default function ComingSoon({ title, description }) {
  const { pathname } = useLocation()
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent-700">Coming in a later phase</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-brand-900">{title}</h1>
      <p className="mt-4 text-lg text-muted">{description}</p>
      <p className="mt-2 text-sm text-muted">
        Route: <code className="rounded bg-sand px-1.5 py-0.5">{pathname}</code>
      </p>
      <Button to="/" className="mt-8">Back to home</Button>
    </section>
  )
}
