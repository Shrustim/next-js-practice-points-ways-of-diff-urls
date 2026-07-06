import Link from 'next/link'

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
        <Link href="/dashboard">Summary</Link>
        <Link href="/dashboard/page-views">Page Views</Link>
        <Link href="/dashboard/visitors">Visitors</Link>
        <Link href="/dashboard/broken">Broken Demo</Link>
      </nav>

      <div>{children}</div>
    </div>
  )
}