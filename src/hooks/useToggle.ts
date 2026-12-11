import { useCallback, useState } from 'react'

/**
 * Manages boolean state with explicit helper callbacks.
 */
export function useToggle(initialState = false) {
  const [value, setValue] = useState<boolean>(initialState)

  const toggle = useCallback(() => setValue((prev) => !prev), [])
  const setTrue = useCallback(() => setValue(true), [])
  const setFalse = useCallback(() => setValue(false), [])

  return { value, toggle, setTrue, setFalse, setValue } as const
}
