/**
 * useToggle Hook
 * React hook for boolean state toggling
 */

'use client'

import * as React from 'react'

export type UseToggleReturn = [
  boolean,
  {
    toggle: () => void
    setTrue: () => void
    setFalse: () => void
    setValue: (value: boolean) => void
  }
]

/**
 * Hook for managing boolean toggle state
 *
 * @param initialValue - Initial boolean value
 * @returns Tuple of [value, actions]
 *
 * @example
 * ```tsx
 * const [isOpen, { toggle, setTrue, setFalse }] = useToggle(false)
 *
 * <button onClick={toggle}>Toggle</button>
 * <button onClick={setTrue}>Open</button>
 * <button onClick={setFalse}>Close</button>
 * ```
 */
export function useToggle(initialValue: boolean = false): UseToggleReturn {
  const [value, setValue] = React.useState(initialValue)

  const toggle = React.useCallback(() => {
    setValue((prev) => !prev)
  }, [])

  const setTrue = React.useCallback(() => {
    setValue(true)
  }, [])

  const setFalse = React.useCallback(() => {
    setValue(false)
  }, [])

  const actions = React.useMemo(
    () => ({
      toggle,
      setTrue,
      setFalse,
      setValue,
    }),
    [toggle, setTrue, setFalse]
  )

  return [value, actions]
}
