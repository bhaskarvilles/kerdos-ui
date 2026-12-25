'use client'
import * as React from 'react'
import { MultiSelect, type MultiSelectOption } from '@kerdosui/react'

const people = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Margaret Hamilton', 'Linus Torvalds', 'Barbara Liskov', 'Dennis Ritchie', 'Katherine Johnson']

// Stands in for a request to your API
function searchPeople(query: string): Promise<MultiSelectOption[]> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve(
          people
            .filter((name) => name.toLowerCase().includes(query.toLowerCase()))
            .map((name) => ({ value: name.toLowerCase().replace(/\s+/g, '-'), label: name }))
        ),
      500
    )
  )
}

export default function MultiSelectAsync() {
  const [value, setValue] = React.useState<string[]>([])
  const [options, setOptions] = React.useState<MultiSelectOption[]>([])
  const [loading, setLoading] = React.useState(false)
  const latest = React.useRef(0)

  const onSearchChange = React.useCallback((query: string) => {
    const id = ++latest.current
    setLoading(true)
    searchPeople(query).then((results) => {
      // Ignore answers to older searches
      if (id !== latest.current) return
      setOptions(results)
      setLoading(false)
    })
  }, [])

  return (
    <div className="w-full max-w-sm">
      <MultiSelect
        aria-label="People"
        options={options}
        value={value}
        onValueChange={setValue}
        onSearchChange={onSearchChange}
        loading={loading}
        placeholder="Search people"
        searchPlaceholder="Type a name..."
        emptyMessage="Nobody found."
      />
    </div>
  )
}
