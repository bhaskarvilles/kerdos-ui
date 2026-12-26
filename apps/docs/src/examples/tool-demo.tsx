'use client'

import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from '@kerdosui/react'

export default function ToolDemo() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <Tool state="completed" defaultOpen>
        <ToolHeader name="search_docs" />
        <ToolContent>
          <ToolInput input={{ query: 'dark mode', limit: 3 }} />
          <ToolOutput
            output={[
              { title: 'Dark Mode', url: '/docs/dark-mode' },
              { title: 'Theming', url: '/docs/theming' },
            ]}
          />
        </ToolContent>
      </Tool>
      <Tool state="running">
        <ToolHeader name="read_file" />
        <ToolContent>
          <ToolInput input={{ path: 'src/app/layout.tsx' }} />
        </ToolContent>
      </Tool>
      <Tool state="error">
        <ToolHeader name="run_command" />
        <ToolContent>
          <ToolInput input={{ command: 'pnpm deploy' }} />
          <ToolOutput errorText="Missing CLOUDFLARE_API_TOKEN" />
        </ToolContent>
      </Tool>
    </div>
  )
}
