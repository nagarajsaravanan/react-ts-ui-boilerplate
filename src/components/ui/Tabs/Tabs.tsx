import { useState, type ReactNode } from 'react'
import styles from './Tabs.module.css'

export type TabsVariant = 'underline' | 'segmented' | 'pills'

export interface TabItem {
  id: string
  label: string
  count?: string | number
  content: ReactNode
  disabled?: boolean
}

export interface TabsProps {
  items: TabItem[]
  defaultActiveId?: string
  activeId?: string
  onChange?: (id: string) => void
  variant?: TabsVariant
  className?: string
}

export function Tabs({
  items,
  defaultActiveId,
  activeId,
  onChange,
  variant = 'underline',
  className = '',
}: TabsProps) {
  const [internalId, setInternalId] = useState(defaultActiveId ?? items[0]?.id ?? '')
  const currentId = activeId ?? internalId
  const currentTab = items.find((item) => item.id === currentId) ?? items[0]

  const handleSelect = (id: string) => {
    if (activeId === undefined) {
      setInternalId(id)
    }
    onChange?.(id)
  }

  return (
    <div className={[styles.tabs, className].filter(Boolean).join(' ')}>
      <div role="tablist" className={styles[`tabList-${variant}`]}>
        {items.map((item) => {
          const isActive = item.id === currentTab?.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              className={[
                styles[`tab-${variant}`],
                isActive ? styles[`tabActive-${variant}`] : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleSelect(item.id)}
            >
              <span className={styles.label}>{item.label}</span>
              {item.count !== undefined && (
                <span
                  className={[
                    styles.count,
                    isActive ? styles.countActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {item.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {currentTab && (
        <div role="tabpanel" className={styles.panel}>
          {currentTab.content}
        </div>
      )}
    </div>
  )
}
