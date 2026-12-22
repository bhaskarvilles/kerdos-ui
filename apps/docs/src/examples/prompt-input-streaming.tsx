'use client'
import * as React from 'react'
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
  type PromptInputStatus,
} from '@kerdosui/react'

export default function PromptInputStreaming() {
  const [status, setStatus] = React.useState<PromptInputStatus>('ready')
  const timer = React.useRef<ReturnType<typeof setTimeout>>()

  const send = () => {
    setStatus('submitted')
    timer.current = setTimeout(() => {
      setStatus('streaming')
      timer.current = setTimeout(() => setStatus('ready'), 4000)
    }, 600)
  }

  const stop = () => {
    clearTimeout(timer.current)
    setStatus('ready')
  }

  React.useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <PromptInput onSubmit={send} onStop={stop} status={status} className="w-full max-w-lg">
      <PromptInputTextarea placeholder="Send a message, then press stop" />
      <PromptInputToolbar>
        <PromptInputTools>
          <span className="px-2 text-xs text-muted-foreground">Status: {status}</span>
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputToolbar>
    </PromptInput>
  )
}
