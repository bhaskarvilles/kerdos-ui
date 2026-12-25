'use client'
import * as React from 'react'
import { MultiSelect } from '@kerdosui/react'

const options = [
  { value: 'react', label: 'React', group: 'Libraries' },
  { value: 'preact', label: 'Preact', group: 'Libraries' },
  { value: 'vue', label: 'Vue', group: 'Libraries' },
  { value: 'svelte', label: 'Svelte', group: 'Libraries' },
  { value: 'next', label: 'Next.js', group: 'Frameworks' },
  { value: 'remix', label: 'Remix', group: 'Frameworks' },
  { value: 'astro', label: 'Astro', group: 'Frameworks' },
  { value: 'angular', label: 'Angular', group: 'Frameworks', disabled: true },
]

export default function MultiSelectDemo() {
  const [value, setValue] = React.useState<string[]>(['react', 'next'])

  return (
    <div className="w-full max-w-sm space-y-2">
      <MultiSelect
        aria-label="Technologies"
        options={options}
        value={value}
        onValueChange={setValue}
        placeholder="Select technologies"
        searchPlaceholder="Search technologies..."
      />
      <p className="text-xs text-muted-foreground">Selected: {value.length ? value.join(', ') : 'none'}</p>
    </div>
  )
}
