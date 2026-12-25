'use client'
import { Chart } from '@kerdosui/react'

const data = [
  { week: 'W1', free: 120, pro: 40, team: 12 },
  { week: 'W2', free: 150, pro: 52, team: 18 },
  { week: 'W3', free: 170, pro: 61, team: 20 },
  { week: 'W4', free: 190, pro: 75, team: 31 },
  { week: 'W5', free: 210, pro: 88, team: 36 },
]

export default function ChartStacked() {
  return (
    <Chart
      type="bar"
      stacked
      data={data}
      xKey="week"
      label="Sign-ups by plan, stacked"
      series={[
        { key: 'free', label: 'Free' },
        { key: 'pro', label: 'Pro' },
        { key: 'team', label: 'Team' },
      ]}
      className="max-w-2xl"
    />
  )
}
