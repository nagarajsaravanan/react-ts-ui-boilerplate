import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './Dropdown.module.css'

export interface DropdownItem {
  id: string
  label: string
  icon?: ReactNode
  active?: boolean
  danger?: boolean
  disabled?: boolean
  onSelect?: () => void
}

export interface DropdownProps {
  trigger: ReactNode
  items: DropdownItem[]
  align?: 'left' | 'right'
  className?: string
}

export function Dropdown({
  trigger,
  items,
  align = 'left',
  className = '',
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div
      ref={containerRef}
      className={[styles.dropdown, className].filter(Boolean).join(' ')}
    >
      <div
        className={styles.trigger}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {trigger}
      </div>

      {open && (
        <div role="menu" className={[styles.menu, styles[`align-${align}`]].join(' ')}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              aria-current={item.active ? 'true' : undefined}
              disabled={item.disabled}
              className={[
                styles.item,
                item.active ? styles.itemActive : '',
                item.danger ? styles.danger : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => {
                item.onSelect?.()
                setOpen(false)
              }}
            >
              <span className={styles.itemContent}>
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.active && (
                <svg
                  className={styles.checkIcon}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
