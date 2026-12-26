'use client'

import * as React from 'react'
import { FileTree, type FileTreeNode } from '@kerdosui/react'

const files: FileTreeNode[] = [
  {
    name: 'src',
    children: [
      {
        name: 'app',
        children: [{ name: 'layout.tsx' }, { name: 'page.tsx' }, { name: 'globals.css' }],
      },
      {
        name: 'components',
        children: [{ name: 'ui', children: [{ name: 'button.tsx' }, { name: 'card.tsx' }] }, { name: 'starter.tsx' }],
      },
      { name: 'lib', children: [{ name: 'utils.ts' }, { name: 'context.tsx' }] },
    ],
  },
  { name: 'public', children: [{ name: 'logo.svg' }] },
  { name: 'kerdos.json' },
  { name: 'package.json' },
  { name: 'README.md' },
]

export default function FileTreeDemo() {
  const [open, setOpen] = React.useState('src/app/page.tsx')
  return (
    <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
      <FileTree
        aria-label="Project files"
        data={files}
        defaultExpanded={['src', 'src/app']}
        defaultSelected={[open]}
        onFileOpen={setOpen}
        className="rounded-lg border p-2 sm:w-64"
      />
      <div className="flex-1 rounded-lg border bg-muted/40 p-4 font-mono text-xs text-muted-foreground">{open}</div>
    </div>
  )
}
