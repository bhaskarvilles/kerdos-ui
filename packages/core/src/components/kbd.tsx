/**
 * Kbd Component
 * Displays a keyboard key or shortcut
 */
import * as React from 'react'
import { cn } from '../lib/utils'

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {}

/**
 * Keyboard key
 *
 * @example
 * ```tsx
 * <Kbd>⌘</Kbd><Kbd>K</Kbd>
 * ```
 */
export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn(
        'pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center gap-1 rounded-sm border bg-muted px-1.5 font-mono text-[11px] font-medium text-muted-foreground',
        className
      )}
      {...props}
    />
  )
)
Kbd.displayName = 'Kbd'
