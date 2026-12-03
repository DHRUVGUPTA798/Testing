// Grey "ghost" card shown while data loads. It keeps the page layout from
// jumping around when the real cards arrive (a polished loading state).
export default function PropertyCardSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      <div className="aspect-[3/2] bg-sand" />
      <div className="space-y-3 p-5">
        <div className="h-6 w-1/2 rounded bg-sand" />
        <div className="h-4 w-1/3 rounded bg-sand" />
        <div className="h-4 w-4/5 rounded bg-sand" />
        <div className="h-4 w-3/5 rounded bg-sand" />
      </div>
    </div>
  )
}
