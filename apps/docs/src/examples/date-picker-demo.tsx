'use client'
import * as React from 'react'
import { DatePicker } from '@kerdosui/react'

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | undefined>()
  return <DatePicker value={date} onValueChange={setDate} aria-label="Date" />
}
