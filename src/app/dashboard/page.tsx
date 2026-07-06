import Link from 'next/link'

export default function DashboardOverviewPage() {
  return (
    <div>
      <h3>Overview Page</h3>
      <p>This is the main dashboard page inside the implicit children slot.</p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link href="/dashboard/settings">Open /dashboard/settings</Link>
        <Link href="/dashboard/page-views">Open /dashboard/page-views</Link>
        <Link href="/dashboard/visitors">Open /dashboard/visitors</Link>
      </div>
    </div>
  )
}