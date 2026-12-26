'use client'
import { Message, MessageAvatar, MessageContent, TypingIndicator } from '@kerdosui/react'

export default function MessageDemo() {
  return (
    <div className="w-full max-w-md">
      <Message from="user">
        <MessageContent>How do I switch to the Verdant theme?</MessageContent>
      </Message>
      <Message from="assistant">
        <MessageAvatar name="Kerdos" />
        <MessageContent>
          Call <code className="rounded-sm bg-muted px-1 font-mono text-xs">setTheme(&apos;verdant&apos;)</code> from{' '}
          <code className="rounded-sm bg-muted px-1 font-mono text-xs">useKerdosTheme()</code>.
        </MessageContent>
      </Message>
      <Message from="assistant">
        <MessageAvatar name="Kerdos" />
        <TypingIndicator />
      </Message>
    </div>
  )
}
