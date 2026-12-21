'use client'
import * as React from 'react'
import { ChevronsUpDown } from 'lucide-react'
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from '@kerdosui/react'

export default function CollapsibleDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-[350px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <h4 className="text-sm font-semibold">3 repositories starred</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 font-mono text-sm">@kerdosui/react</div>
      <CollapsibleContent className="space-y-2">
        <div className="rounded-md border px-4 py-3 font-mono text-sm">@kerdosui/tokens</div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">tailwindcss</div>
      </CollapsibleContent>
    </Collapsible>
  )
}
