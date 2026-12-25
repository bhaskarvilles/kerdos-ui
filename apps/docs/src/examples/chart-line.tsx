'use client'
import { Chart } from '@kerdosui/react'

const data = Array.from({ length: 14 }, (_, i) => ({
  day: `Dec ${i + 1}`,
  requests: Math.round(1200 + Math.sin(i / 2) * 400 + i * 60),
  errors: Math.round(40 + Math.cos(i / 3) * 18),
}))

export default function ChartLine() {
  return (
    <Chart
      type="line"
      data={data}
      xKey="day"
      label="Requests and errors per day"
      series={[
        { key: 'requests', label: 'Requests' },
        { key: 'errors', label: 'Errors', color: 'hsl(var(--destructive))' },
      ]}
      className="max-w-2xl"
    />
  )
}
