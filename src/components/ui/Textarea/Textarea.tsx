import { useId, type TextareaHTMLAttributes } from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
}

export function Textarea({
  label,
  helperText,
  error,
  required,
  id,
  className = '',
  ...rest
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const messageId = `${textareaId}-message`

  const classes = [
    styles.textarea,
    error ? styles.hasError : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
          {required && <span className={styles.required} aria-hidden="true">*</span>}
        </label>
      )}

      <textarea
        id={textareaId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={classes}
        {...rest}
      />

      {error ? (
        <span id={messageId} className={styles.errorText} role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span id={messageId} className={styles.helperText}>
          {helperText}
        </span>
      ) : null}
    </div>
  )
}
