import { useId, type InputHTMLAttributes } from 'react'
import styles from './Switch.module.css'

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

export function Switch({
  label,
  disabled = false,
  id,
  className = '',
  ...rest
}: SwitchProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId

  return (
    <label
      htmlFor={switchId}
      className={[styles.wrapper, disabled ? styles.disabled : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <input
        id={switchId}
        type="checkbox"
        role="switch"
        disabled={disabled}
        className={styles.input}
        {...rest}
      />
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  )
}
