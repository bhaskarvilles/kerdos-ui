/**
 * ContextMenu Component
 * Displays a menu to the user, triggered by a right click
 */
'use client'

import * as React from 'react'
import * as P from '@radix-ui/react-context-menu'
import { Check, ChevronRight, Circle } from 'lucide-react'
import { cn } from '../lib/utils'

/** ContextMenu root */
export const ContextMenu = P.Root

/** Element that opens the menu */
export const ContextMenuTrigger = P.Trigger

/** Groups related items */
export const ContextMenuGroup = P.Group

/** Renders the menu in a different part of the DOM */
export const ContextMenuPortal = P.Portal

/** Container for a nested submenu */
export const ContextMenuSub = P.Sub

/** Radio group of items */
export const ContextMenuRadioGroup = P.RadioGroup

export const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof P.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof P.SubTrigger> & { inset?: boolean }
>(({ className, inset, children, ...props }, ref) => (
  <P.SubTrigger
    ref={ref}
    className={cn(
      'flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
      inset && 'pl-8',
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto" />
  </P.SubTrigger>
))
ContextMenuSubTrigger.displayName = 'ContextMenuSubTrigger'

export const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof P.SubContent>,
  React.ComponentPropsWithoutRef<typeof P.SubContent>
>(({ className, ...props }, ref) => (
  <P.SubContent
    ref={ref}
    className={cn(
      'z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
      className
    )}
    {...props}
  />
))
ContextMenuSubContent.displayName = 'ContextMenuSubContent'

export interface ContextMenuContentProps
  extends React.ComponentPropsWithoutRef<typeof P.Content> {}

/** The menu panel, rendered in a portal */
export const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof P.Content>,
  ContextMenuContentProps
>(({ className, ...props }, ref) => (
  <P.Portal>
    <P.Content
      ref={ref}
      className={cn(
        'z-50 max-h-[var(--radix-context-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        className
      )}
      {...props}
    />
  </P.Portal>
))
ContextMenuContent.displayName = 'ContextMenuContent'

export interface ContextMenuItemProps
  extends React.ComponentPropsWithoutRef<typeof P.Item> {
  /** Indent the item to align with items that have an icon or indicator */
  inset?: boolean
}

/** A menu action */
export const ContextMenuItem = React.forwardRef<
  React.ElementRef<typeof P.Item>,
  ContextMenuItemProps
>(({ className, inset, ...props }, ref) => (
  <P.Item
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground focus:[&_[data-slot=shortcut]]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
      inset && 'pl-8',
      className
    )}
    {...props}
  />
))
ContextMenuItem.displayName = 'ContextMenuItem'

/** An item with a checkbox state */
export const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof P.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof P.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <P.CheckboxItem
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <P.ItemIndicator>
        <Check className="h-4 w-4" />
      </P.ItemIndicator>
    </span>
    {children}
  </P.CheckboxItem>
))
ContextMenuCheckboxItem.displayName = 'ContextMenuCheckboxItem'

/** An item that belongs to a radio group */
export const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof P.RadioItem>,
  React.ComponentPropsWithoutRef<typeof P.RadioItem>
>(({ className, children, ...props }, ref) => (
  <P.RadioItem
    ref={ref}
    className={cn(
      'relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-hidden transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      className
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <P.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </P.ItemIndicator>
    </span>
    {children}
  </P.RadioItem>
))
ContextMenuRadioItem.displayName = 'ContextMenuRadioItem'

/** Non-interactive heading */
export const ContextMenuLabel = React.forwardRef<
  React.ElementRef<typeof P.Label>,
  React.ComponentPropsWithoutRef<typeof P.Label> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <P.Label
    ref={ref}
    className={cn('px-2 py-1.5 text-sm font-semibold', inset && 'pl-8', className)}
    {...props}
  />
))
ContextMenuLabel.displayName = 'ContextMenuLabel'

/** Divider between items */
export const ContextMenuSeparator = React.forwardRef<
  React.ElementRef<typeof P.Separator>,
  React.ComponentPropsWithoutRef<typeof P.Separator>
>(({ className, ...props }, ref) => (
  <P.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-border', className)} {...props} />
))
ContextMenuSeparator.displayName = 'ContextMenuSeparator'

/** Keyboard shortcut hint aligned to the end of an item */
export function ContextMenuShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span data-slot="shortcut" className={cn('ml-auto text-xs tracking-widest text-muted-foreground', className)} {...props} />
  )
}
ContextMenuShortcut.displayName = 'ContextMenuShortcut'
