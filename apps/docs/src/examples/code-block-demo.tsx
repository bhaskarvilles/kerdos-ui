'use client'
import { CodeBlock } from '@kerdosui/react'

const code = `import { KerdosProvider } from '@kerdosui/react'

export function Providers({ children }) {
  return (
    <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
      {children}
    </KerdosProvider>
  )
}`

export default function CodeBlockDemo() {
  return <CodeBlock code={code} language="tsx" filename="providers.tsx" className="w-full max-w-xl" />
}
