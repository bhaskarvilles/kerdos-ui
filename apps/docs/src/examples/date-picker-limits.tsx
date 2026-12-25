'use client'
import * as React from 'react'
import { DatePicker, Label } from '@kerdosui/react'

export default function DatePickerLimits() {
  const [date, setDate] = React.useState<Date | undefined>()
  const today = new Date()
  const in30 = new Date()
  in30.setDate(today.getDate() + 30)

  return (
    <div className="grid gap-2">
      <Label htmlFor="delivery">Delivery date</Label>
      <DatePicker
        id="delivery"
        value={date}
        onValueChange={setDate}
        placeholder="Within 30 days"
        calendarProps={{ disabled: [{ before: today }, { after: in30 }, { dayOfWeek: [0, 6] }] }}
      />
      <p className="text-xs text-muted-foreground">Weekdays only, from today to 30 days out.</p>
    </div>
  )
}
