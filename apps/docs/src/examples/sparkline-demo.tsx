'use client'
import { Sparkline } from '@kerdosui/react'

const data = [12, 18, 14, 22, 19, 28, 24, 33, 30, 38]

export default function SparklineDemo() {
  return <Sparkline data={data} type="area" label="Trend rising over ten days" className="h-12 w-40 text-primary" />
}
