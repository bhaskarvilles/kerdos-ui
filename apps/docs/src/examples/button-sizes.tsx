'use client'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@kerdosui/react'

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline">Small</Button>
      <Button variant="outline">Default</Button>
      <Button size="lg" variant="outline">Large</Button>
      <Button size="icon" variant="outline" aria-label="Open">
        <ArrowUpRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
