'use client'

import * as React from 'react'
import { Button, Terminal } from '@kerdosui/react'

const lines = [
  '\u001b[2m$ pnpm test\u001b[0m\n',
  '\n \u001b[1mRUN\u001b[0m  v5.1.2 packages/core\n\n',
  ' \u001b[32m✓\u001b[0m src/__tests__/components.test.tsx \u001b[2m(84 tests)\u001b[0m\n',
  ' \u001b[32m✓\u001b[0m src/__tests__/theme.test.tsx \u001b[2m(18 tests)\u001b[0m\n',
  ' \u001b[33m↓\u001b[0m src/__tests__/charts.test.tsx \u001b[2m(2 skipped)\u001b[0m\n',
  ' \u001b[32m✓\u001b[0m src/__tests__/stage2.test.tsx \u001b[2m(29 tests)\u001b[0m\n',
  '\n \u001b[1mTest Files\u001b[0m  \u001b[1;32m4 passed\u001b[0m\n',
  ' \u001b[1m     Tests\u001b[0m  \u001b[1;32m131 passed\u001b[0m \u001b[2m| 2 skipped\u001b[0m\n',
]

export default function TerminalDemo() {
  const [output, setOutput] = React.useState(lines.join(''))
  const [running, setRunning] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setInterval>>()

  React.useEffect(() => () => clearInterval(timer.current), [])

  const run = () => {
    clearInterval(timer.current)
    setOutput('')
    setRunning(true)
    let i = 0
    timer.current = setInterval(() => {
      setOutput((o) => o + lines[i])
      i++
      if (i === lines.length) {
        clearInterval(timer.current)
        setRunning(false)
      }
    }, 350)
  }

  return (
    <div className="w-full max-w-xl space-y-3">
      <Terminal title="pnpm test" output={output} isRunning={running} onClear={() => setOutput('')} maxHeight="14rem" />
      <Button variant="outline" size="sm" onClick={run} disabled={running}>
        {running ? 'Running...' : 'Run again'}
      </Button>
    </div>
  )
}
