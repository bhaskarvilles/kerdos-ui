/**
 * AI Chat Block
 * A chat interface with streaming replies, reasoning, code blocks and suggestions
 */
'use client'

import * as React from 'react'
import {
  CodeBlock,
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
  Message,
  MessageAvatar,
  MessageContent,
  PromptInput,
  PromptInputCounter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
  Suggestion,
  Suggestions,
  TypingIndicator,
  type PromptInputStatus,
} from '@kerdosui/react'

interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
  reasoning?: string
  code?: string
  thinking?: boolean
}

interface Reply {
  reasoning: string
  content: string
  code?: string
}

// Canned replies stand in for a model. Replace pickReply with a call to your API
// and stream tokens into the same state.
function pickReply(prompt: string): Reply {
  const q = prompt.toLowerCase()
  if (q.includes('button')) {
    return {
      reasoning: 'The user asks about Button. I should show variants and the loading prop with a short example.',
      content: 'Button has six variants and a loading state. Here is the common usage:',
      code: `<Button variant="outline">Outline</Button>\n<Button loading>Saving</Button>`,
    }
  }
  if (q.includes('dark') || q.includes('theme')) {
    return {
      reasoning: 'Theming is handled by KerdosProvider. I should mention setTheme, setMode and the pre-paint script.',
      content: 'Wrap your app in KerdosProvider and call useKerdosTheme(). The theme and mode are saved, and ThemeScript applies them before first paint so there is no flash.',
      code: `const { setTheme, toggleMode } = useKerdosTheme()\nsetTheme('verdant')`,
    }
  }
  return {
    reasoning: 'A general question. I will point to the component list.',
    content: 'Kerdos UI has over fifty components built on Radix UI and Tailwind CSS, with five themes and dark mode. Ask about a component and I will show an example.',
  }
}

const starters = ['How do I add dark mode?', 'Show me a Button example']

export default function AiChat() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([])
  const [status, setStatus] = React.useState<PromptInputStatus>('ready')
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([])
  const nextId = React.useRef(0)

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  React.useEffect(() => clearTimers, [])

  const update = (id: number, patch: Partial<ChatMessage>) =>
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)))

  const send = (text: string) => {
    const reply = pickReply(text)
    const assistantId = nextId.current + 1
    nextId.current += 2
    setMessages((prev) => [
      ...prev,
      { id: assistantId - 1, role: 'user', content: text },
      { id: assistantId, role: 'assistant', content: '', reasoning: '', thinking: true },
    ])
    setStatus('submitted')

    // Stream the reasoning, then the answer, one word at a time
    const stream = (full: string, key: 'reasoning' | 'content', delay: number, done: () => void) => {
      const words = full.split(' ')
      words.forEach((_, i) => {
        timers.current.push(
          setTimeout(() => {
            update(assistantId, { [key]: words.slice(0, i + 1).join(' ') })
            if (i === words.length - 1) done()
          }, (i + 1) * delay)
        )
      })
    }

    timers.current.push(
      setTimeout(() => {
        setStatus('streaming')
        stream(reply.reasoning, 'reasoning', 60, () => {
          timers.current.push(
            setTimeout(() => {
              update(assistantId, { thinking: false })
              stream(reply.content, 'content', 45, () => {
                update(assistantId, { code: reply.code })
                setStatus('ready')
              })
            }, 300)
          )
        })
      }, 500)
    )
  }

  const stop = () => {
    clearTimers()
    setMessages((prev) => prev.map((m) => (m.thinking ? { ...m, thinking: false } : m)))
    setStatus('ready')
  }

  return (
    <div className="flex h-[560px] w-full max-w-2xl flex-col overflow-hidden rounded-xl border bg-card">
      <Conversation className="flex-1">
        <ConversationContent>
          {messages.length === 0 && (
            <ConversationEmptyState>
              <div className="flex flex-col items-center gap-4">
                <div className="text-center">
                  <h3 className="text-sm font-medium">Ask Kerdos</h3>
                  <p className="text-sm text-muted-foreground">Try a suggestion or type your own question.</p>
                </div>
                <Suggestions className="justify-center">
                  {starters.map((s) => (
                    <Suggestion key={s} suggestion={s} onSelect={send} />
                  ))}
                </Suggestions>
              </div>
            </ConversationEmptyState>
          )}
          {messages.map((m) => (
            <Message key={m.id} from={m.role}>
              {m.role === 'assistant' && <MessageAvatar name="Kerdos" />}
              <MessageContent>
                {m.role === 'assistant' && m.reasoning && (
                  <Reasoning isStreaming={m.thinking}>
                    <ReasoningTrigger />
                    <ReasoningContent>{m.reasoning}</ReasoningContent>
                  </Reasoning>
                )}
                {m.role === 'assistant' && !m.reasoning && !m.content && <TypingIndicator />}
                {m.content && <p>{m.content}</p>}
                {m.code && <CodeBlock code={m.code} language="tsx" />}
              </MessageContent>
            </Message>
          ))}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="border-t p-3">
        <PromptInput onSubmit={send} onStop={stop} status={status} maxTokens={500}>
          <PromptInputTextarea placeholder="Ask about a component" />
          <PromptInputToolbar>
            <PromptInputCounter />
            <PromptInputSubmit />
          </PromptInputToolbar>
        </PromptInput>
      </div>
    </div>
  )
}
