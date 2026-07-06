import DashboardHeader from './DashboardHeader'

export default function DashboardLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode
  analytics: React.ReactNode
  team: React.ReactNode
}) {
  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        This page renders three parallel areas: main content, team panel, and analytics panel.
      </p>

      <DashboardHeader />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr 1fr',
          gap: 16,
          alignItems: 'start',
        }}
      >
        <section
          style={{
            border: '1px solid #ddd',
            borderRadius: 12,
            padding: 16,
            minHeight: 220,
          }}
        >
          <h2>Main Content (`children`)</h2>
          {children}
        </section>

        <aside
          style={{
            border: '1px solid #ddd',
            borderRadius: 12,
            padding: 16,
            minHeight: 220,
          }}
        >
          <h2>Team Slot (`@team`)</h2>
          {team}
        </aside>

        <aside
          style={{
            border: '1px solid #ddd',
            borderRadius: 12,
            padding: 16,
            minHeight: 220,
          }}
        >
          <h2>Analytics Slot (`@analytics`)</h2>
          {analytics}
        </aside>
      </div>
    </main>
  )
}