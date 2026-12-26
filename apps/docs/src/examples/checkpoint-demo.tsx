'use client'

import * as React from 'react'
import { Checkpoint, Message, MessageContent } from '@kerdosui/react'

export default function CheckpointDemo() {
  const [restored, setRestored] = React.useState(false)
  return (
    <div className="w-full max-w-lg space-y-2">
      <Message from="user">
        <MessageContent>Rename every Card to Panel.</MessageContent>
      </Message>
      <Checkpoint label="Before rename, 10:42" onRestore={() => setRestored(true)} />
      <Message from="assistant">
        <MessageContent>Done. I renamed 14 usages across 6 files.</MessageContent>
      </Message>
      <p role="status" className="text-center text-xs text-muted-foreground">
        {restored ? 'Restored the checkpoint from 10:42.' : ''}
      </p>
    </div>
  )
}
