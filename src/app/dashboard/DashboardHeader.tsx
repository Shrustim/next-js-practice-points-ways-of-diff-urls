'use client'

import { useSelectedLayoutSegment } from 'next/navigation'

export default function DashboardHeader() {
  const childrenSegment = useSelectedLayoutSegment()
  const analyticsSegment = useSelectedLayoutSegment('analytics')
  const teamSegment = useSelectedLayoutSegment('team')

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
        background: '#fafafa',
      }}
    >
      <strong>Active segments</strong>
      <div>Main (children): {childrenSegment ?? 'root'}</div>
      <div>Analytics slot: {analyticsSegment ?? 'root'}</div>
      <div>Team slot: {teamSegment ?? 'root'}</div>
    </div>
  )
}