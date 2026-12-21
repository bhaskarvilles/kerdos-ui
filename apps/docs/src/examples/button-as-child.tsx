'use client'
import { Button } from '@kerdosui/react'

export default function ButtonAsChild() {
  return (
    <Button asChild variant="outline">
      <a href="#">Rendered as a link</a>
    </Button>
  )
}
