'use client'
import * as React from 'react'
import { Button, TypewriterText } from '@kerdosui/react'

export default function TypewriterTextDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="min-h-[3.5rem] max-w-md text-xl font-medium">
        <TypewriterText key={run} text="Kerdos UI. The Advantage Stack for teams that ship the future." speed={35} />
      </p>
      <Button variant="outline" size="sm" onClick={() => setRun((n) => n + 1)}>
        Replay
      </Button>
    </div>
  )
}
