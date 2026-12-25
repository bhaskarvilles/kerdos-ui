'use client'
import { StatCard } from '@kerdosui/react'

export default function StatCardTrends() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
      <StatCard title="Signups" value="1,284" change={8.2} changeLabel="up is good" />
      <StatCard title="Refunds" value="42" change={14} changeLabel="up is bad" invertTrend />
      <StatCard title="Latency" value="182 ms" change={-6.5} changeLabel="down is good" invertTrend />
    </div>
  )
}
