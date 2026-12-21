'use client'
import { Progress } from '@kerdosui/react'

export default function ProgressVariants() {
  return (
    <div className="grid w-[60%] gap-4">
      <Progress value={80} variant="success" aria-label="Success" />
      <Progress value={55} variant="warning" aria-label="Warning" />
      <Progress value={30} variant="destructive" aria-label="Destructive" />
    </div>
  )
}
