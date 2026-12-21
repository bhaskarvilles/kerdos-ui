'use client'
import { Spinner } from '@kerdosui/react'

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" variant="muted" />
      <Spinner size="xl" />
    </div>
  )
}
