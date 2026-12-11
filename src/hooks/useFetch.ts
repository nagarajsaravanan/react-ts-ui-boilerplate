import { useCallback, useEffect, useState } from 'react'
import type { AsyncStatus } from '@/types/common.types'

export interface UseFetchState<T> {
  data: T | null
  error: Error | null
  status: AsyncStatus
  isLoading: boolean
  refetch: () => void
}

/**
 * Reusable async data-fetching hook with AbortController cleanup.
 */
export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  enabled = true
): UseFetchState<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [status, setStatus] = useState<AsyncStatus>('idle')
  const [trigger, setTrigger] = useState(0)

  const refetch = useCallback(() => {
    setTrigger((prev) => prev + 1)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()
    let isMounted = true

    const run = async () => {
      setStatus('loading')
      setError(null)
      try {
        const result = await fetcher(controller.signal)
        if (!isMounted) return
        setData(result)
        setStatus('success')
      } catch (err) {
        if (!isMounted || controller.signal.aborted) return
        setError(err instanceof Error ? err : new Error('Failed to fetch data'))
        setStatus('error')
      }
    }

    void run()

    return () => {
      isMounted = false
      controller.abort()
    }
  }, [fetcher, enabled, trigger])

  return {
    data,
    error,
    status,
    isLoading: status === 'loading',
    refetch,
  }
}
