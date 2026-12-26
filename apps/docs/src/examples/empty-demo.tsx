'use client'
import { Inbox, Search } from 'lucide-react'
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@kerdosui/react'

export default function EmptyDemo() {
  return (
    <Empty className="max-w-lg border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>You have not created a project. Get started by creating your first one.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>Create project</Button>
          <Button variant="outline">
            <Search className="h-4 w-4" /> Import
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  )
}
