import Link from 'next/link'

export default function HomePage() {
  return (
    <main>
      <h1>Home</h1>
      <p>This home page demonstrates a modal opened through a parallel route.</p>

      <div style={{ display: 'flex', gap: 12 }}>
        <Link href="/dashboard">Open Dashboard</Link>
        <Link href="/login">Open Login Modal</Link>
      </div>
    </main>
  )
}