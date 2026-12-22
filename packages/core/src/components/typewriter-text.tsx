/**
 * TypewriterText Component
 * Types text out one character at a time with a blinking cursor
 */
'use client'

import * as React from 'react'
import { cn } from '../lib/utils'
import { useTypewriter } from '../hooks/use-typewriter'

export interface TypewriterTextProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * The text to reveal. When it grows by appending, typing continues.
   */
  text: string
  /**
   * Delay between characters in milliseconds
   * @default 20
   */
  speed?: number
  /**
   * Delay before typing starts in milliseconds
   * @default 0
   */
  startDelay?: number
  /**
   * Show a blinking cursor
   * @default true
   */
  cursor?: boolean
  /**
   * Keep the cursor after typing finishes
   * @default true
   */
  persistCursor?: boolean
  /**
   * Set to false to show all the text at once
   * @default true
   */
  animate?: boolean
  /**
   * Called when the full text is visible
   */
  onComplete?: () => void
}

/**
 * Typewriter text. Screen readers get the full text immediately; the animated
 * copy is hidden from them. Respects `prefers-reduced-motion`.
 *
 * @example
 * ```tsx
 * <TypewriterText text="Kerdos UI ships the future." speed={40} />
 * ```
 */
export const TypewriterText = React.forwardRef<HTMLSpanElement, TypewriterTextProps>(
  (
    {
      text,
      speed,
      startDelay,
      cursor = true,
      persistCursor = true,
      animate = true,
      onComplete,
      className,
      ...props
    },
    ref
  ) => {
    const { displayed, isTyping } = useTypewriter(text, {
      speed,
      startDelay,
      enabled: animate,
      onComplete,
    })
    const showCursor = cursor && (isTyping || persistCursor)

    return (
      <span ref={ref} className={cn('whitespace-pre-wrap', className)} {...props}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {displayed}
          {showCursor && (
            <span
              data-slot="cursor"
              className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-caret-blink bg-current"
            />
          )}
        </span>
      </span>
    )
  }
)
TypewriterText.displayName = 'TypewriterText'
