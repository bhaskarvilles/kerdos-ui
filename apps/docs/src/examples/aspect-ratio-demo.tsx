'use client'
import { AspectRatio } from '@kerdosui/react'

export default function AspectRatioDemo() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg border bg-muted">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/30 to-primary/5 text-sm text-muted-foreground">
          16 / 9
        </div>
      </AspectRatio>
    </div>
  )
}
