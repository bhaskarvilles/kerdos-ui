'use client'
import { Button, Label, Textarea } from '@kerdosui/react'

export default function TextareaDemo() {
  return (
    <div className="grid w-full max-w-md gap-2">
      <Label htmlFor="message">Your message</Label>
      <Textarea id="message" placeholder="Type your message here." />
      <Button>Send message</Button>
    </div>
  )
}
