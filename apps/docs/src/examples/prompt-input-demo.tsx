'use client'
import * as React from 'react'
import {
  PromptInput,
  PromptInputCounter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from '@kerdosui/react'

export default function PromptInputDemo() {
  const [sent, setSent] = React.useState<string[]>([])

  return (
    <div className="w-full max-w-lg space-y-3">
      <PromptInput onSubmit={(text) => setSent((prev) => [text, ...prev])} maxTokens={50}>
        <PromptInputTextarea placeholder="Ask anything. Enter to send, Shift+Enter for a new line." />
        <PromptInputToolbar>
          <PromptInputCounter />
          <PromptInputSubmit />
        </PromptInputToolbar>
      </PromptInput>
      {sent.length > 0 && (
        <ul className="space-y-1 text-sm text-muted-foreground">
          {sent.slice(0, 3).map((text, i) => (
            <li key={`${i}-${text}`} className="truncate">
              Sent: {text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
