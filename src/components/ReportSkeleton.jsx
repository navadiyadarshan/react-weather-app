export function NowSkeleton() {
  return <div className="now" aria-hidden="true"><div><div className="skeleton skeleton-city" /><div className="skeleton skeleton-temp" /></div></div>
}

function ReportSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading the weather…</span>
      <div className="skeleton skeleton-forecast" aria-hidden="true" />
      <div className="cards" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => <div key={n} className="skeleton skeleton-card" />)}
      </div>
    </div>
  )
}

export default ReportSkeleton
