import { useCallback, useState } from 'react'
import { storage } from '@/utils'

/**
 * React state hook synchronized with localStorage.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() =>
    storage.get<T>(key, initialValue)
  )

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value
        storage.set(key, nextValue)
        return nextValue
      })
    },
    [key]
  )

  const removeValue = useCallback(() => {
    storage.remove(key)
    setStoredValue(initialValue)
  }, [key, initialValue])

  return [storedValue, setValue, removeValue] as const
}
