/**
 * Collapsible Component
 * An interactive component that expands and collapses a panel
 */
'use client'

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'

/** Collapsible root. Control with `open` / `onOpenChange` or `defaultOpen`. */
export const Collapsible = CollapsiblePrimitive.Root

/** Element that toggles the panel. Use `asChild` to render your own button. */
export const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger

/** Panel shown when open */
export const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent
