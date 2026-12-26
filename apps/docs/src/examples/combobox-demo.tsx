'use client'
import * as React from 'react'
import { Combobox } from '@kerdosui/react'

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'sveltekit', label: 'SvelteKit' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
]

export default function ComboboxDemo() {
  const [value, setValue] = React.useState('')
  return (
    <div className="grid gap-2">
      <Combobox
        aria-label="Framework"
        options={frameworks}
        value={value}
        onValueChange={setValue}
        placeholder="Select framework..."
        searchPlaceholder="Search framework..."
        clearable
      />
      <p className="text-xs text-muted-foreground">Value: {value || 'none'}</p>
    </div>
  )
}
