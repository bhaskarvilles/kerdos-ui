/**
 * InputGroup Component
 * An input with icons, text or buttons attached to its edges
 */
'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { Button } from './button'

/**
 * Input group. Place `InputGroupInput` (or `InputGroupTextarea`) and one or more
 * `InputGroupAddon`s inside. The whole group shows one focus ring.
 *
 * @example
 * ```tsx
 * <InputGroup>
 *   <InputGroupAddon><Search /></InputGroupAddon>
 *   <InputGroupInput placeholder="Search" aria-label="Search" />
 *   <InputGroupAddon align="inline-end"><InputGroupText>12 results</InputGroupText></InputGroupAddon>
 * </InputGroup>
 * ```
 */
export const InputGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      data-slot="input-group"
      className={cn(
        'relative flex w-full items-center rounded-md border border-input bg-transparent shadow-xs transition-colors',
        'has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-ring',
        'has-[[data-slot=input-group-control][aria-invalid=true]]:border-destructive',
        'has-[[data-slot=input-group-control]:disabled]:cursor-not-allowed has-[[data-slot=input-group-control]:disabled]:opacity-50',
        'has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col',
        'h-10 has-[>textarea]:h-auto',
        className
      )}
      {...props}
    />
  )
)
InputGroup.displayName = 'InputGroup'

const addonVariants = cva(
  'flex cursor-text select-none items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground [&>svg:not([class*=size-])]:size-4',
  {
    variants: {
      align: {
        'inline-start': 'order-first pl-3',
        'inline-end': 'order-last pr-3',
        'block-start': 'order-first w-full justify-start px-3 pt-2',
        'block-end': 'order-last w-full justify-start px-3 pb-2',
      },
    },
    defaultVariants: { align: 'inline-start' },
  }
)

export interface InputGroupAddonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof addonVariants> {}

/** Content attached to a side of the input. Clicking it focuses the input. */
export const InputGroupAddon = React.forwardRef<HTMLDivElement, InputGroupAddonProps>(
  ({ className, align = 'inline-start', onClick, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="input-group-addon"
      data-align={align}
      className={cn(addonVariants({ align }), className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if ((event.target as HTMLElement).closest('button, a')) return
        event.currentTarget.parentElement?.querySelector<HTMLElement>('[data-slot=input-group-control]')?.focus()
      }}
      {...props}
    />
  )
)
InputGroupAddon.displayName = 'InputGroupAddon'

/** Text inside an addon, such as a unit or a prefix */
export const InputGroupText = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span ref={ref} className={cn('flex items-center gap-2 text-sm text-muted-foreground [&_svg]:size-4', className)} {...props} />
  )
)
InputGroupText.displayName = 'InputGroupText'

/** A small button inside an addon */
export const InputGroupButton = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof Button>>(
  ({ className, variant = 'ghost', size = 'sm', type = 'button', ...props }, ref) => (
    <Button ref={ref} type={type} variant={variant} size={size} className={cn('h-7 px-2 text-xs', className)} {...props} />
  )
)
InputGroupButton.displayName = 'InputGroupButton'

/** The text field. It has no border of its own; the group draws it. */
export const InputGroupInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      data-slot="input-group-control"
      className={cn(
        'h-full min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed',
        className
      )}
      {...props}
    />
  )
)
InputGroupInput.displayName = 'InputGroupInput'

/** A multi-line field for the group */
export const InputGroupTextarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      data-slot="input-group-control"
      className={cn(
        'min-h-[80px] w-full flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed',
        className
      )}
      {...props}
    />
  )
)
InputGroupTextarea.displayName = 'InputGroupTextarea'
