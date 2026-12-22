/**
 * useTypewriter Hook
 * Reveals text one character at a time, and keeps going when the text grows
 */
'use client'
import * as React from 'react'

export interface UseTypewriterOptions {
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
   * Set to false to show all the text immediately
   * @default true
   */
  enabled?: boolean
  /**
   * Called once the visible text matches the full text
   */
  onComplete?: () => void
}

export interface UseTypewriterReturn {
  /** The portion of the text revealed so far */
  displayed: string
  /** True while characters are still being revealed */
  isTyping: boolean
}

/**
 * Reveal `text` over time. If `text` grows by appending (as with a streamed
 * response), typing continues from where it was instead of restarting.
 * Users who prefer reduced motion see the full text immediately.
 *
 * @example
 * ```tsx
 * const { displayed, isTyping } = useTypewriter('Hello world', { speed: 30 })
 * ```
 */
export function useTypewriter(
  text: string,
  { speed = 20, startDelay = 0, enabled = true, onComplete }: UseTypewriterOptions = {}
): UseTypewriterReturn {
  const [count, setCount] = React.useState(0)
  const [reduceMotion, setReduceMotion] = React.useState(false)
  const previous = React.useRef(text)
  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete

  React.useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  // Restart only when the new text does not extend the old text
  React.useEffect(() => {
    if (!text.startsWith(previous.current)) setCount(0)
    previous.current = text
  }, [text])

  const instant = !enabled || reduceMotion
  const visible = instant ? text.length : Math.min(count, text.length)

  React.useEffect(() => {
    if (instant || count >= text.length) return
    let interval: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(
      () => {
        interval = setInterval(() => {
          setCount((c) => (c < text.length ? c + 1 : c))
        }, speed)
      },
      count === 0 ? startDelay : 0
    )
    return () => {
      clearTimeout(start)
      if (interval) clearInterval(interval)
    }
  }, [instant, count >= text.length, text, speed, startDelay]) // eslint-disable-line react-hooks/exhaustive-deps

  const done = visible >= text.length
  const wasDone = React.useRef(false)
  React.useEffect(() => {
    if (done && text.length > 0 && !wasDone.current) onCompleteRef.current?.()
    wasDone.current = done
  }, [done, text.length])

  return { displayed: text.slice(0, visible), isTyping: !done }
}
