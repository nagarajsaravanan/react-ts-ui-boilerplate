import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ToastContainer, type ToastItem } from '@/components/ui'
import { ToastContext, type ShowToastOptions } from './toast.context'

export interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const timersRef = useRef<Map<string, number>>(new Map())

  const dismissToast = useCallback((id: string) => {
    const existingTimer = timersRef.current.get(id)
    if (existingTimer !== undefined) {
      window.clearTimeout(existingTimer)
      timersRef.current.delete(id)
    }
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearToasts = useCallback(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId))
    timersRef.current.clear()
    setToasts([])
  }, [])

  const showToast = useCallback(
    ({ title, message, variant = 'default', durationMs = 4000 }: ShowToastOptions) => {
      const id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

      setToasts((prev) => [...prev, { id, title, message, variant }])

      if (durationMs > 0) {
        const timerId = window.setTimeout(() => {
          dismissToast(id)
        }, durationMs)
        timersRef.current.set(id, timerId)
      }

      return id
    },
    [dismissToast]
  )

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId))
      timers.clear()
    }
  }, [])

  return (
    <ToastContext.Provider value={{ showToast, dismissToast, clearToasts }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  )
}
