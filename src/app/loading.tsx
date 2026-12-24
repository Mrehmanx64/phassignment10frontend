export default function Loading() {
  return <div className="wrap space-y-6 py-12" role="status" aria-label="Loading">
    <div className="h-9 w-56 animate-pulse rounded-lg bg-line" />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((i) => <div key={i} className="h-80 animate-pulse rounded-xl bg-line" />)}</div>
  </div>;
}
