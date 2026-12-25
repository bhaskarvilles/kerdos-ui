'use client'
import { Chart } from '@kerdosui/react'

const data = [
  { month: 'Jan', desktop: 186, mobile: 80 },
  { month: 'Feb', desktop: 305, mobile: 200 },
  { month: 'Mar', desktop: 237, mobile: 120 },
  { month: 'Apr', desktop: 273, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'Jun', desktop: 314, mobile: 240 },
]

export default function ChartArea() {
  return (
    <Chart
      type="area"
      data={data}
      xKey="month"
      label="Visitors by device, January to June"
      series={[
        { key: 'desktop', label: 'Desktop' },
        { key: 'mobile', label: 'Mobile' },
      ]}
      className="max-w-2xl"
    />
  )
}
