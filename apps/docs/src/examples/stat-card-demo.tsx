'use client'
import { DollarSign } from 'lucide-react'
import { StatCard } from '@kerdosui/react'

export default function StatCardDemo() {
  return (
    <div className="w-full max-w-xs">
      <StatCard
        title="Total revenue"
        value="$45,231"
        change={20.1}
        changeLabel="vs last month"
        icon={<DollarSign />}
        sparkline={[12, 14, 13, 18, 20, 24, 26]}
      />
    </div>
  )
}
