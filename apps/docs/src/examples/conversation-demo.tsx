'use client'
import * as React from 'react'
import {
  Button,
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
  Message,
  MessageContent,
} from '@kerdosui/react'

export default function ConversationDemo() {
  const [messages, setMessages] = React.useState<{ id: number; from: 'user' | 'assistant'; text: string }[]>(
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      from: i % 2 === 0 ? 'user' : 'assistant',
      text: i % 2 === 0 ? `Question number ${i / 2 + 1}` : `Answer number ${(i + 1) / 2}`,
    }))
  )

  const add = () =>
    setMessages((prev) => [
      ...prev,
      { id: prev.length, from: prev.length % 2 === 0 ? 'user' : 'assistant', text: `Message ${prev.length + 1}` },
    ])

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Conversation className="h-64 rounded-lg border">
        <ConversationContent>
          {messages.length === 0 && <ConversationEmptyState title="No messages" description="Add one below." />}
          {messages.map((m) => (
            <Message key={m.id} from={m.from}>
              <MessageContent>{m.text}</MessageContent>
            </Message>
          ))}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={add}>
          Add message
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setMessages([])}>
          Clear
        </Button>
      </div>
    </div>
  )
}
