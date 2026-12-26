'use client'
import * as React from 'react'
import { Combobox, type ComboboxOption } from '@kerdosui/react'

const cities = ['Amsterdam', 'Athens', 'Berlin', 'Bern', 'Lisbon', 'London', 'Madrid', 'Oslo', 'Paris', 'Prague', 'Rome', 'Vienna']

// Stands in for a request to your API
const searchCities = (query: string) =>
  new Promise<ComboboxOption[]>((resolve) =>
    setTimeout(() => resolve(cities.filter((c) => c.toLowerCase().includes(query.toLowerCase())).slice(0, 6).map((c) => ({ value: c.toLowerCase(), label: c }))), 400)
  )

export default function ComboboxAsync() {
  const [options, setOptions] = React.useState<ComboboxOption[]>([])
  const [loading, setLoading] = React.useState(false)
  const latest = React.useRef(0)

  const onSearchChange = React.useCallback((query: string) => {
    const id = ++latest.current
    setLoading(true)
    searchCities(query).then((results) => {
      if (id !== latest.current) return // an answer to an older search
      setOptions(results)
      setLoading(false)
    })
  }, [])

  return (
    <Combobox
      aria-label="City"
      options={options}
      onSearchChange={onSearchChange}
      loading={loading}
      placeholder="Search for a city..."
      searchPlaceholder="Type a city..."
      emptyMessage="No city found."
    />
  )
}
