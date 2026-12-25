'use client'
import { Sparkline } from '@kerdosui/react'

const data = [4, 7, 5, 9, 6, 11, 8, 12]

export default function SparklineTypes() {
  return (
    <div className="grid grid-cols-3 gap-8 text-center text-xs text-muted-foreground">
      {(['line', 'area', 'bar'] as const).map((type) => (
        <div key={type} className="space-y-2">
          <Sparkline data={data} type={type} className="h-12 w-28 text-primary" />
          <p>{type}</p>
        </div>
      ))}
    </div>
  )
}
