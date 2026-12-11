import { createContext, useContext } from 'react'
import type { ToastVariant } from '@/components/ui'

export interface ShowToastOptions {
  title: string
  message?: string
  variant?: ToastVariant
  durationMs?: number
}

export interface ToastContextValue {
  showToast: (options: ShowToastOptions) => string
  dismissToast: (id: string) => void
  clearToasts: () => void
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
