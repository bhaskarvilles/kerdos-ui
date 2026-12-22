/**
 * Suggestion Component
 * Quick-reply chips shown above or below a prompt
 */
'use client'

import * as React from 'react'
import { cn } from '../lib/utils'
import { Button } from './button'

/** Wrapping row of suggestions. Scrolls horizontally when `scroll` is set. */
export const Suggestions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { scroll?: boolean }
>(({ className, scroll = false, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex gap-2', scroll ? 'overflow-x-auto whitespace-nowrap pb-1' : 'flex-wrap', className)}
    {...props}
  />
))
Suggestions.displayName = 'Suggestions'

export interface SuggestionProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Button>, 'onClick' | 'children' | 'onSelect'> {
  /**
   * The suggested text. Shown as the label and passed to `onSelect`.
   */
  suggestion: string
  /**
   * Called with the suggestion text when clicked
   */
  onSelect?: (suggestion: string) => void
}

/**
 * A single suggestion chip
 *
 * @example
 * ```tsx
 * <Suggestions>
 *   <Suggestion suggestion="Explain theming" onSelect={setPrompt} />
 * </Suggestions>
 * ```
 */
export const Suggestion = React.forwardRef<HTMLButtonElement, SuggestionProps>(
  ({ suggestion, onSelect, className, variant = 'outline', size = 'sm', ...props }, ref) => (
    <Button
      ref={ref}
      type="button"
      variant={variant}
      size={size}
      className={cn('shrink-0 rounded-full px-4', className)}
      onClick={() => onSelect?.(suggestion)}
      {...props}
    >
      {suggestion}
    </Button>
  )
)
Suggestion.displayName = 'Suggestion'
