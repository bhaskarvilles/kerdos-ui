'use client'
import { CodeBlock } from '@kerdosui/react'

const code = `const theme = createKerdosTheme({
  primary: '#6366f1',
  radius: '0.75rem',
})

<div style={theme}>...</div>`

export default function CodeBlockLines() {
  return (
    <CodeBlock
      code={code}
      language="tsx"
      showLineNumbers
      highlightLines={[2, 3]}
      className="w-full max-w-xl"
    />
  )
}
