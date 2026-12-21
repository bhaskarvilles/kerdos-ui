'use client'
import { Skeleton } from '@kerdosui/react'

export default function SkeletonDemo() {
  return (
    <div className="flex items-center gap-4">
      <Skeleton variant="circle" className="h-12 w-12" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}
