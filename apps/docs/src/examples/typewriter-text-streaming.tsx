'use client'
import * as React from 'react'
import { Button, TypewriterText } from '@kerdosui/react'

const words = 'Typewriter text keeps typing as new words arrive, so it works for streamed model output without restarting.'.split(' ')

export default function TypewriterTextStreaming() {
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (count === 0 || count >= words.length) return
    const timer = setTimeout(() => setCount((n) => n + 1), 350)
    return () => clearTimeout(timer)
  }, [count])

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <p className="min-h-[5rem] text-sm leading-6">
        <TypewriterText text={words.slice(0, count).join(' ')} speed={15} persistCursor={false} />
      </p>
      <Button variant="outline" size="sm" onClick={() => setCount(1)} disabled={count > 0 && count < words.length}>
        {count === 0 ? 'Start streaming' : 'Stream again'}
      </Button>
    </div>
  )
}
