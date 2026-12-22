'use client'
import * as React from 'react'
import { Suggestion, Suggestions } from '@kerdosui/react'

const suggestions = ['Explain theming', 'Show a Button example', 'How do I add dark mode?', 'List the components']

export default function SuggestionDemo() {
  const [picked, setPicked] = React.useState<string>()

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Suggestions>
        {suggestions.map((text) => (
          <Suggestion key={text} suggestion={text} onSelect={setPicked} />
        ))}
      </Suggestions>
      <p className="text-sm text-muted-foreground">{picked ? `Selected: ${picked}` : 'Pick a suggestion'}</p>
    </div>
  )
}
