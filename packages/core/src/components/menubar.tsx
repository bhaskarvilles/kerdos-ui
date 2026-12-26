/**
 * Menubar Component
 * A horizontal bar of menus, like the File Edit View bar of a desktop app
 */
'use client'

import * as React from 'react'
import * as P from '@radix-ui/react-menubar'
import { Check, ChevronRight, Circle } from 'lucide-react'
import { cn } from '../lib/utils'

/**
 * Menubar root. Each menu is a `MenubarMenu` with a trigger and content.
 *
 * @example
 * ```tsx
 * <Menubar>
 *   <MenubarMenu>
 *     <MenubarTrigger>File</MenubarTrigger>
 *     <MenubarContent>
 *       <MenubarItem>New <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
 *     </MenubarContent>
 *   </MenubarMenu>
 * </Menubar>
 * ```
 */
export const Menubar = React.forwardRef<
  React.ElementRef<typeof P.Root>,
  React.ComponentPropsWithoutRef<typeof P.Root>
>(({ className, ...props }, ref) => (
  <P.Root
    ref={ref}
    className={cn('flex h-10 items-center space-x-1 rounded-md border bg-background p-1 shadow-xs', className)}
    {...props}
  />
))
Menubar.displayName = 'Menubar'

/** One menu in the bar */
export function MenubarMenu(props: React.ComponentProps<typeof P.Menu>) {
  return <P.Menu {...props} />
}
MenubarMenu.displayName = 'MenubarMenu'

/** Groups related items */
export const MenubarGroup = P.Group

/** Renders the menu in a different part of the DOM */
export const MenubarPortal = P.Portal

/** Container for a nested submenu */
export const MenubarSub = P.Sub

/** Radio group of items */
export const MenubarRadioGroup = P.RadioGroup

/** Button in the bar that opens a menu */
export const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof P.Trigger>,
  React.ComponentPropsWithoutRef<typeof P.Trigger>
>(({ className, ...props }, ref) => (
  <P.Trigger
    ref={ref}
    className={cn(
      'flex cursor-default select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-hidden focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground',
      className
    )}
    {...props}
  />
))
MenubarTrigger.displayName = 'MenubarTrigger'

export const MenubarSubTrigger = React.forwardRef<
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
MenubarSubTrigger.displayName = 'MenubarSubTrigger'

export const MenubarSubContent = React.forwardRef<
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
MenubarSubContent.displayName = 'MenubarSubContent'

export interface MenubarContentProps
  extends React.ComponentPropsWithoutRef<typeof P.Content> {}

/** The menu panel, rendered in a portal */
export const MenubarContent = React.forwardRef<
  React.ElementRef<typeof P.Content>,
  MenubarContentProps
>(({ className, align = 'start', alignOffset = -4, sideOffset = 8, ...props }, ref) => (
  <P.Portal>
    <P.Content
      ref={ref}
      align={align}
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      className={cn(
        'z-50 max-h-[var(--radix-menubar-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        className
      )}
      {...props}
    />
  </P.Portal>
))
MenubarContent.displayName = 'MenubarContent'

export interface MenubarItemProps
  extends React.ComponentPropsWithoutRef<typeof P.Item> {
  /** Indent the item to align with items that have an icon or indicator */
  inset?: boolean
}

/** A menu action */
export const MenubarItem = React.forwardRef<
  React.ElementRef<typeof P.Item>,
  MenubarItemProps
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
MenubarItem.displayName = 'MenubarItem'

/** An item with a checkbox state */
export const MenubarCheckboxItem = React.forwardRef<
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
MenubarCheckboxItem.displayName = 'MenubarCheckboxItem'

/** An item that belongs to a radio group */
export const MenubarRadioItem = React.forwardRef<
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
MenubarRadioItem.displayName = 'MenubarRadioItem'

/** Non-interactive heading */
export const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof P.Label>,
  React.ComponentPropsWithoutRef<typeof P.Label> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <P.Label
    ref={ref}
    className={cn('px-2 py-1.5 text-sm font-semibold', inset && 'pl-8', className)}
    {...props}
  />
))
MenubarLabel.displayName = 'MenubarLabel'

/** Divider between items */
export const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof P.Separator>,
  React.ComponentPropsWithoutRef<typeof P.Separator>
>(({ className, ...props }, ref) => (
  <P.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-border', className)} {...props} />
))
MenubarSeparator.displayName = 'MenubarSeparator'

/** Keyboard shortcut hint aligned to the end of an item */
export function MenubarShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span data-slot="shortcut" className={cn('ml-auto text-xs tracking-widest text-muted-foreground', className)} {...props} />
  )
}
MenubarShortcut.displayName = 'MenubarShortcut'
