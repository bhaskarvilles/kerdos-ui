'use client'

import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
} from '@kerdosui/react'
import { Search } from 'lucide-react'

export default function ChainOfThoughtDemo() {
  return (
    <ChainOfThought defaultOpen className="max-w-lg">
      <ChainOfThoughtHeader />
      <ChainOfThoughtContent>
        <ChainOfThoughtStep label="Searching the docs for theming" icon={Search}>
          <ChainOfThoughtSearchResults results={['ui.kerdos.in/docs/theming', 'ui.kerdos.in/docs/dark-mode']} />
        </ChainOfThoughtStep>
        <ChainOfThoughtStep
          label="Comparing CSS variables with a Tailwind config"
          description="Variables can change at runtime, so they suit user-picked themes."
        />
        <ChainOfThoughtStep label="Writing the answer" status="active" />
        <ChainOfThoughtStep label="Adding a code sample" status="pending" />
      </ChainOfThoughtContent>
    </ChainOfThought>
  )
}
