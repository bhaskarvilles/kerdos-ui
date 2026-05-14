/**
 * useClipboard Hook
 * React hook for clipboard operations with feedback
 */

'use client'

import * as React from 'react'
import { copyToClipboard } from '../lib/utils'

export interface UseClipboardOptions {
  /**
   * Duration to show "copied" state in milliseconds
   * @default 2000
   */
  timeout?: number
  /**
   * Callback when copy succeeds
   */
  onSuccess?: () => void
  /**
   * Callback when copy fails
   */
  onError?: (error: Error) => void
}

export interface UseClipboardReturn {
  /**
   * Whether text was recently copied
   */
  copied: boolean
  /**
   * Copy text to clipboard
   */
  copy: (text: string) => Promise<void>
  /**
   * Reset copied state
   */
  reset: () => void
}

/**
 * Hook for clipboard operations with automatic reset
 *
 * @param options - Configuration options
 * @returns Clipboard state and methods
 *
 * @example
 * ```tsx
 * const { copied, copy } = useClipboard({ timeout: 2000 })
 *
 * <button onClick={() => copy('Hello World')}>
 *   {copied ? 'Copied!' : 'Copy'}
 * </button>
 * ```
 */
export function useClipboard(
  options: UseClipboardOptions = {}
): UseClipboardReturn {
  const { timeout = 2000, onSuccess, onError } = options
  const [copied, setCopied] = React.useState(false)
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>()

  const reset = React.useCallback(() => {
    setCopied(false)
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const copy = React.useCallback(
    async (text: string) => {
      try {
        await copyToClipboard(text)
        setCopied(true)
        onSuccess?.()

        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = setTimeout(() => {
          setCopied(false)
        }, timeout)
      } catch (error) {
        onError?.(error as Error)
      }
    },
    [timeout, onSuccess, onError]
  )

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return { copied, copy, reset }
}
