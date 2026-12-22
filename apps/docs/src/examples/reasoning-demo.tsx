'use client'
import * as React from 'react'
import { Button, Reasoning, ReasoningContent, ReasoningTrigger } from '@kerdosui/react'

export default function ReasoningDemo() {
  const [thinking, setThinking] = React.useState(false)

  const run = () => {
    setThinking(true)
    setTimeout(() => setThinking(false), 3000)
  }

  return (
    <div className="w-full max-w-md space-y-4">
      <Reasoning isStreaming={thinking}>
        <ReasoningTrigger />
        <ReasoningContent>
          The user wants to change the theme. KerdosProvider exposes setTheme through the
          useKerdosTheme hook, so I should show that call and mention that the choice is saved to
          localStorage.
        </ReasoningContent>
      </Reasoning>
      <Button variant="outline" size="sm" onClick={run} disabled={thinking}>
        {thinking ? 'Thinking...' : 'Run'}
      </Button>
    </div>
  )
}
