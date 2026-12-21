'use client'
import { Button, Input, Label } from '@kerdosui/react'

export default function InputWithLabel() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@company.com" />
      </div>
      <div className="flex gap-2">
        <Input placeholder="Disabled" disabled />
        <Button variant="outline">Subscribe</Button>
      </div>
      <Input type="file" />
    </div>
  )
}
