/**
 * Resizable Component
 * Panels the user can resize by dragging or with the keyboard
 */
'use client'

import * as React from 'react'
import { GripVertical } from 'lucide-react'
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { cn } from '../lib/utils'

/**
 * Container for resizable panels. Set `direction` to "horizontal" or "vertical".
 *
 * @example
 * ```tsx
 * <ResizablePanelGroup direction="horizontal" className="min-h-[200px] rounded-lg border">
 *   <ResizablePanel defaultSize={50}>One</ResizablePanel>
 *   <ResizableHandle withHandle />
 *   <ResizablePanel defaultSize={50}>Two</ResizablePanel>
 * </ResizablePanelGroup>
 * ```
 */
export function ResizablePanelGroup({ className, ...props }: React.ComponentProps<typeof PanelGroup>) {
  return <PanelGroup className={cn('flex h-full w-full data-[panel-group-direction=vertical]:flex-col', className)} {...props} />
}
ResizablePanelGroup.displayName = 'ResizablePanelGroup'

/** A panel. Sizes are percentages: `defaultSize`, `minSize`, `maxSize`, `collapsible`. */
export const ResizablePanel = Panel

/** The draggable divider between two panels. It is a focusable separator. */
export function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof PanelResizeHandle> & { withHandle?: boolean }) {
  return (
    <PanelResizeHandle
      className={cn(
        'relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2 data-[panel-group-direction=vertical]:after:translate-x-0 [&[data-panel-group-direction=vertical]>div]:rotate-90',
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
          <GripVertical className="h-2.5 w-2.5" aria-hidden="true" />
        </div>
      )}
    </PanelResizeHandle>
  )
}
ResizableHandle.displayName = 'ResizableHandle'
