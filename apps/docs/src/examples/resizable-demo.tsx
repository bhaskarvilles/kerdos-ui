'use client'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@kerdosui/react'

export default function ResizableDemo() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[220px] max-w-lg rounded-lg border">
      <ResizablePanel defaultSize={30} minSize={15}>
        <div className="flex h-full items-center justify-center p-4">
          <span className="font-semibold">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={30}>
            <div className="flex h-full items-center justify-center p-4">
              <span className="font-semibold">Header</span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={70}>
            <div className="flex h-full items-center justify-center p-4">
              <span className="font-semibold">Content</span>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
