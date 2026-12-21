'use client'
import { Button, Tooltip } from '@kerdosui/react'

export default function TooltipDemo() {
  return (
    <Tooltip content="Add to library">
      <Button variant="outline">Hover</Button>
    </Tooltip>
  )
}
