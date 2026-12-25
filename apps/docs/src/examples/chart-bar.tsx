'use client'
import { Chart } from '@kerdosui/react'

const data = [
  { quarter: 'Q1', revenue: 42000, costs: 31000 },
  { quarter: 'Q2', revenue: 51000, costs: 34000 },
  { quarter: 'Q3', revenue: 48000, costs: 36000 },
  { quarter: 'Q4', revenue: 67000, costs: 39000 },
]

export default function ChartBar() {
  return (
    <Chart
      type="bar"
      data={data}
      xKey="quarter"
      label="Revenue and costs by quarter"
      formatValue={(v) => `$${v.toLocaleString()}`}
      formatY={(v) => `$${v / 1000}K`}
      series={[
        { key: 'revenue', label: 'Revenue' },
        { key: 'costs', label: 'Costs' },
      ]}
      className="max-w-2xl"
    />
  )
}
