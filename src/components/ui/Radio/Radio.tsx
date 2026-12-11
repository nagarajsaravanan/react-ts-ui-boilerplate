import { useId, type InputHTMLAttributes } from 'react'
import styles from './Radio.module.css'

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export function Radio({ label, disabled = false, id, className = '', ...rest }: RadioProps) {
  const generatedId = useId()
  const radioId = id ?? generatedId

  return (
    <label
      htmlFor={radioId}
      className={[styles.wrapper, disabled ? styles.disabled : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <input
        id={radioId}
        type="radio"
        disabled={disabled}
        className={styles.input}
        {...rest}
      />
      <span className={styles.circle} aria-hidden="true">
        <span className={styles.dot} />
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  )
}

export interface RadioOption {
  label: string
  value: string
  disabled?: boolean
}

export interface RadioGroupProps {
  name: string
  label?: string
  options: RadioOption[]
  value?: string
  onChange?: (value: string) => void
  direction?: 'column' | 'row'
  className?: string
}

export function RadioGroup({
  name,
  label,
  options,
  value,
  onChange,
  direction = 'column',
  className = '',
}: RadioGroupProps) {
  return (
    <fieldset
      className={[
        styles.group,
        direction === 'row' ? styles.groupRow : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {label && <legend className={styles.legend}>{label}</legend>}
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={name}
          label={opt.label}
          value={opt.value}
          checked={value !== undefined ? value === opt.value : undefined}
          disabled={opt.disabled}
          onChange={() => onChange?.(opt.value)}
        />
      ))}
    </fieldset>
  )
}
