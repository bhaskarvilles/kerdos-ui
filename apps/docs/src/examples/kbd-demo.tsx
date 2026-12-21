'use client'
import { Kbd } from '@kerdosui/react'

export default function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
      <p>
        Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search
      </p>
      <p>
        <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>P</Kbd>
      </p>
    </div>
  )
}
