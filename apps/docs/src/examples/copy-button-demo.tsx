'use client'
import { CopyButton } from '@kerdosui/react'

export default function CopyButtonDemo() {
  return (
    <div className="flex items-center gap-2 rounded-md border bg-muted/50 py-1 pl-4 pr-1 font-mono text-sm">
      <span>pnpm add @kerdosui/react</span>
      <CopyButton value="pnpm add @kerdosui/react" />
    </div>
  )
}
