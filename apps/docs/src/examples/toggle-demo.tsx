'use client'
import { Bold } from 'lucide-react'
import { Toggle } from '@kerdosui/react'

export default function ToggleDemo() {
  return (
    <Toggle aria-label="Toggle bold">
      <Bold />
    </Toggle>
  )
}
