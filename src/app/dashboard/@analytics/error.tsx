'use client'

export default function AnalyticsError({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div>
      <strong>Analytics Error UI</strong>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  )
}