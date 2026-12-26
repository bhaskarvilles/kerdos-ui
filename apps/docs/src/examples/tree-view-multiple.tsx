'use client'

import * as React from 'react'
import { TreeView, type TreeNode } from '@kerdosui/react'

const data: TreeNode[] = [
  {
    id: 'web',
    label: 'Web team',
    children: [
      { id: 'ana', label: 'Ana Silva' },
      { id: 'ben', label: 'Ben Okafor' },
      { id: 'chen', label: 'Chen Wei' },
    ],
  },
  {
    id: 'platform',
    label: 'Platform team',
    children: [
      { id: 'dara', label: 'Dara Kim' },
      { id: 'eli', label: 'Eli Novak' },
    ],
  },
]

export default function TreeViewMultiple() {
  const [selected, setSelected] = React.useState<string[]>([])
  return (
    <div className="w-full max-w-xs space-y-3">
      <TreeView
        aria-label="Reviewers"
        data={data}
        selectionMode="multiple"
        defaultExpanded={['web', 'platform']}
        selected={selected}
        onSelectedChange={setSelected}
        className="rounded-lg border p-2"
      />
      <p className="text-xs text-muted-foreground">{selected.length} selected</p>
    </div>
  )
}
