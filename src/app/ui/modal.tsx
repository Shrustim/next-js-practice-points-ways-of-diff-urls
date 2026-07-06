'use client'

import { useRouter } from 'next/navigation'

export function Modal({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.45)',
        display: 'grid',
        placeItems: 'center',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          width: 'min(500px, 92vw)',
          background: '#fff',
          borderRadius: 12,
          padding: 20,
        }}
      >
        <button onClick={() => router.back()} style={{ marginBottom: 12 }}>
          Close modal
        </button>
        {children}
      </div>
    </div>
  )
}