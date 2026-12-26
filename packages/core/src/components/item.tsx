/**
 * Item Component
 * A flexible row for lists, settings and menus: media, text and actions
 */
import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { Separator } from './separator'

/**
 * A stack of items. It carries no list semantics by default, because a row can be
 * a link or contain a separator, and a list may only contain list items. For a real
 * list, pass `role="list"` here and `role="listitem"` on each plain Item.
 */
export const ItemGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('group/item-group flex flex-col', className)} {...props} />
)
ItemGroup.displayName = 'ItemGroup'

/** A divider between items */
export const ItemSeparator = React.forwardRef<React.ElementRef<typeof Separator>, React.ComponentPropsWithoutRef<typeof Separator>>(
  ({ className, ...props }, ref) => <Separator ref={ref} className={cn('my-0', className)} {...props} />
)
ItemSeparator.displayName = 'ItemSeparator'

const itemVariants = cva(
  'group/item flex flex-wrap items-center rounded-md border border-transparent text-sm outline-hidden transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-ring [a]:transition-colors [a]:hover:bg-accent/50',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border-border',
        muted: 'bg-muted/50',
      },
      size: {
        default: 'gap-4 p-4',
        sm: 'gap-2.5 px-4 py-3',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
)

export interface ItemProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof itemVariants> {
  /** Render the child element, such as a link, instead of a div */
  asChild?: boolean
}

/**
 * Item
 *
 * @example
 * ```tsx
 * <Item variant="outline">
 *   <ItemMedia variant="icon"><Shield /></ItemMedia>
 *   <ItemContent>
 *     <ItemTitle>Security alerts</ItemTitle>
 *     <ItemDescription>Get notified about sign-ins.</ItemDescription>
 *   </ItemContent>
 *   <ItemActions><Switch aria-label="Security alerts" /></ItemActions>
 * </Item>
 * ```
 */
export const Item = React.forwardRef<HTMLDivElement, ItemProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div'
    return (
      <Comp
        ref={ref}
        data-variant={variant ?? 'default'}
        className={cn(itemVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)
Item.displayName = 'Item'

const mediaVariants = cva('flex shrink-0 items-center justify-center gap-2 [&_svg]:pointer-events-none', {
  variants: {
    variant: {
      default: 'bg-transparent',
      icon: 'h-8 w-8 rounded-md border bg-muted [&_svg:not([class*=size-])]:size-4',
      image: 'h-10 w-10 overflow-hidden rounded-md [&_img]:h-full [&_img]:w-full [&_img]:object-cover',
    },
  },
  defaultVariants: { variant: 'default' },
})

/** An icon, avatar or image at the start of the item */
export const ItemMedia = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof mediaVariants>>(
  ({ className, variant, ...props }, ref) => <div ref={ref} data-variant={variant ?? 'default'} className={cn(mediaVariants({ variant }), className)} {...props} />
)
ItemMedia.displayName = 'ItemMedia'

/** Title and description */
export const ItemContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex flex-1 flex-col gap-1 [&+[data-slot=item-actions]]:flex-none', className)} {...props} />
)
ItemContent.displayName = 'ItemContent'

/** The main line of text */
export const ItemTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex w-fit items-center gap-2 text-sm font-medium leading-snug', className)} {...props} />
)
ItemTitle.displayName = 'ItemTitle'

/** Supporting text */
export const ItemDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <p ref={ref} className={cn('line-clamp-2 text-balance text-sm font-normal leading-normal text-muted-foreground', className)} {...props} />
)
ItemDescription.displayName = 'ItemDescription'

/** Buttons, switches or badges at the end of the item */
export const ItemActions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="item-actions" className={cn('flex items-center gap-2', className)} {...props} />
)
ItemActions.displayName = 'ItemActions'

/** A full-width row above the content */
export const ItemHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex basis-full items-center justify-between gap-2', className)} {...props} />
)
ItemHeader.displayName = 'ItemHeader'

/** A full-width row below the content */
export const ItemFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex basis-full items-center justify-between gap-2', className)} {...props} />
)
ItemFooter.displayName = 'ItemFooter'

export { itemVariants }
