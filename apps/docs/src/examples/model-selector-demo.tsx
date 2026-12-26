'use client'

import * as React from 'react'
import { ModelSelector, type ModelOption } from '@kerdosui/react'

const models: ModelOption[] = [
  { id: 'claude-opus', name: 'Claude Opus', provider: 'Anthropic', description: 'Most capable', contextWindow: 200_000, tags: ['Reasoning'] },
  { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'Anthropic', description: 'Balanced', contextWindow: 200_000 },
  { id: 'claude-haiku', name: 'Claude Haiku', provider: 'Anthropic', description: 'Fastest', contextWindow: 200_000 },
  { id: 'gpt-large', name: 'GPT Large', provider: 'OpenAI', contextWindow: 128_000, tags: ['Vision'] },
  { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google', contextWindow: 1_000_000 },
  { id: 'llama', name: 'Llama', provider: 'Meta', description: 'Self-hosted', disabled: true },
]

export default function ModelSelectorDemo() {
  const [model, setModel] = React.useState('claude-sonnet')
  return (
    <div className="flex flex-col items-center gap-2">
      <ModelSelector models={models} value={model} onValueChange={setModel} />
      <p className="text-xs text-muted-foreground">
        Sending to <code className="font-mono">{model}</code>
      </p>
    </div>
  )
}
