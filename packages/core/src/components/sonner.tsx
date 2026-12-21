/**
 * Toaster Component
 * Toast notifications built on Sonner, themed with Kerdos tokens
 */
'use client'

import * as React from 'react'
import { Toaster as Sonner, toast } from 'sonner'
import { useKerdosTheme } from '../lib/context'

export type ToasterProps = React.ComponentProps<typeof Sonner>

/**
 * Mount once near the root of your app, inside KerdosProvider. Then call `toast()` anywhere.
 *
 * @example
 * ```tsx
 * <Toaster />
 * // elsewhere
 * toast('Event created', { description: 'Monday, 9:00 AM' })
 * ```
 */
export function Toaster(props: ToasterProps) {
  const { resolvedMode } = useKerdosTheme()
  return (
    <Sonner
      theme={resolvedMode}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            'group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg',
          description: 'group-[.toast]:text-muted-foreground',
          actionButton: 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
          cancelButton: 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
        },
      }}
      {...props}
    />
  )
}
Toaster.displayName = 'Toaster'

export { toast }
