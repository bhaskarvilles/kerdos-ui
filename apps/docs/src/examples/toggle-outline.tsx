'use client'
import { Italic } from 'lucide-react'
import { Toggle } from '@kerdosui/react'

export default function ToggleOutline() {
  return (
    <div className="flex items-center gap-2">
      <Toggle variant="outline" aria-label="Toggle italic">
        <Italic />
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle italic with text">
        <Italic /> Italic
      </Toggle>
      <Toggle variant="outline" size="sm" aria-label="Small toggle">
        <Italic />
      </Toggle>
    </div>
  )
}
