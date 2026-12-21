'use client'
import { Checkbox, Label } from '@kerdosui/react'

export default function LabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="newsletter" />
      <Label htmlFor="newsletter">Subscribe to the newsletter</Label>
    </div>
  )
}
