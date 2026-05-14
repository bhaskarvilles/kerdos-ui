/**
 * useMounted Hook
 * React hook to check if component is mounted
 */

'use client'

import * as React from 'react'

/**
 * Hook to check if component is mounted
 *
 * @returns True if component is mounted
 *
 * @example
 * ```tsx
 * const isMounted = useMounted()
 *
 * useEffect(() => {
 *   if (isMounted) {
 *     // Safe to update state
 *   }
 * }, [isMounted])
 * ```
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  return mounted
}
