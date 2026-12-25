'use client'
import * as React from 'react'
import { Calendar } from '@kerdosui/react'

type Range = { from?: Date; to?: Date } | undefined

export default function CalendarRange() {
  const [range, setRange] = React.useState<Range>(() => {
    const from = new Date()
    const to = new Date()
    to.setDate(to.getDate() + 6)
    return { from, to }
  })

  return (
    <div className="space-y-3">
      <Calendar
        mode="range"
        numberOfMonths={2}
        selected={range as never}
        onSelect={(next) => setRange(next as Range)}
        className="rounded-md border"
      />
      <p className="text-center text-sm text-muted-foreground">
        {range?.from ? `${range.from.toLocaleDateString()} to ${(range.to ?? range.from).toLocaleDateString()}` : 'Pick a start and end date'}
      </p>
    </div>
  )
}
