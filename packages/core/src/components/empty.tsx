/**
 * Empty Component
 * An empty state for lists, search results and first-run screens
 */
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'

/**
 * Empty state
 *
 * @example
 * ```tsx
 * <Empty>
 *   <EmptyHeader>
 *     <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
 *     <EmptyTitle>No messages</EmptyTitle>
 *     <EmptyDescription>New messages appear here.</EmptyDescription>
 *   </EmptyHeader>
 *   <EmptyContent><Button>Compose</Button></EmptyContent>
 * </Empty>
 * ```
 */
export const Empty = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12', className)}
      {...props}
    />
  )
)
Empty.displayName = 'Empty'

/** Groups the media, title and description */
export const EmptyHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex max-w-sm flex-col items-center gap-2 text-center', className)} {...props} />
)
EmptyHeader.displayName = 'EmptyHeader'

const mediaVariants = cva('mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0', {
  variants: {
    variant: {
      default: 'bg-transparent',
      icon: 'h-10 w-10 rounded-lg bg-muted text-foreground [&_svg:not([class*=size-])]:size-6',
    },
  },
  defaultVariants: { variant: 'default' },
})

/** An icon or image above the title */
export const EmptyMedia = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof mediaVariants>>(
  ({ className, variant, ...props }, ref) => (
    <div ref={ref} aria-hidden="true" data-variant={variant ?? 'default'} className={cn(mediaVariants({ variant }), className)} {...props} />
  )
)
EmptyMedia.displayName = 'EmptyMedia'

/** What is empty */
export const EmptyTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('text-lg font-medium tracking-tight', className)} {...props} />
)
EmptyTitle.displayName = 'EmptyTitle'

/** What the person can do about it */
export const EmptyDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => <p ref={ref} className={cn('text-sm leading-relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4', className)} {...props} />
)
EmptyDescription.displayName = 'EmptyDescription'

/** Actions below the description */
export const EmptyContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex w-full min-w-0 max-w-sm flex-col items-center gap-3 text-sm', className)} {...props} />
)
EmptyContent.displayName = 'EmptyContent'
