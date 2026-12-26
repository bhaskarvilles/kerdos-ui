'use client'
import { ArrowUp } from 'lucide-react'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from '@kerdosui/react'

export default function InputGroupTextareaDemo() {
  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea placeholder="Ask, search or chat..." aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupText>0 / 280</InputGroupText>
        <InputGroupButton variant="default" size="icon" className="ml-auto rounded-full" aria-label="Send">
          <ArrowUp />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
