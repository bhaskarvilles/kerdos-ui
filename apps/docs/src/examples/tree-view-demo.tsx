'use client'

import * as React from 'react'
import { TreeView, type TreeNode } from '@kerdosui/react'
import { BookOpen, Box, LayoutGrid, Palette, Sparkles } from 'lucide-react'

const data: TreeNode[] = [
  {
    id: 'getting-started',
    label: 'Getting started',
    icon: <BookOpen />,
    children: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'installation', label: 'Installation' },
      { id: 'cli', label: 'CLI' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    icon: <Box />,
    children: [
      { id: 'forms', label: 'Forms', children: [{ id: 'input', label: 'Input' }, { id: 'combobox', label: 'Combobox' }] },
      { id: 'overlay', label: 'Overlay', children: [{ id: 'dialog', label: 'Dialog' }, { id: 'popover', label: 'Popover' }] },
    ],
  },
  { id: 'ai', label: 'AI', icon: <Sparkles />, children: [{ id: 'tool', label: 'Tool' }, { id: 'plan', label: 'Plan' }] },
  { id: 'blocks', label: 'Blocks', icon: <LayoutGrid /> },
  { id: 'themes', label: 'Themes', icon: <Palette />, disabled: true },
]

export default function TreeViewDemo() {
  const [selected, setSelected] = React.useState<string[]>(['installation'])
  return (
    <div className="w-full max-w-xs space-y-3">
      <TreeView
        aria-label="Documentation"
        data={data}
        defaultExpanded={['getting-started']}
        selected={selected}
        onSelectedChange={setSelected}
        className="rounded-lg border p-2"
      />
      <p className="text-xs text-muted-foreground">Selected: {selected.join(', ') || 'nothing'}</p>
    </div>
  )
}
