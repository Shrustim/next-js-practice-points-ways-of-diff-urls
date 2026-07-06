async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export default async function PageViewsPage() {
  await wait(1500)

  return (
    <div>
      <strong>Page Views</strong>
      <p>This page waits 1.5 seconds so you can see @analytics/loading.tsx.</p>
    </div>
  )
}