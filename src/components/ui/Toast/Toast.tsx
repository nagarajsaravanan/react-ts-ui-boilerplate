import styles from './Toast.module.css'

export type ToastVariant = 'default' | 'info' | 'success' | 'warning' | 'error'

export interface ToastItem {
  id: string
  title: string
  message?: string
  variant?: ToastVariant
}

export interface ToastProps {
  toast: ToastItem
  onDismiss?: (id: string) => void
}

export function Toast({ toast, onDismiss }: ToastProps) {
  const variantClass =
    toast.variant && toast.variant !== 'default'
      ? styles[`variant-${toast.variant}`]
      : ''

  return (
    <div
      role="status"
      className={[styles.toast, variantClass].filter(Boolean).join(' ')}
    >
      <div className={styles.body}>
        <div className={styles.title}>{toast.title}</div>
        {toast.message && <div className={styles.message}>{toast.message}</div>}
      </div>

      {onDismiss && (
        <button
          type="button"
          className={styles.close}
          onClick={() => onDismiss(toast.id)}
          aria-label="Close notification"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}

export interface ToastContainerProps {
  toasts: ToastItem[]
  onDismiss?: (id: string) => void
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div className={styles.container} aria-live="polite">
      {toasts.map((item) => (
        <Toast key={item.id} toast={item} onDismiss={onDismiss} />
      ))}
    </div>
  )
}
