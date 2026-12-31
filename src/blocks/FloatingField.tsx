import { useId } from 'react'
import styles from './FloatingField.module.css'

type FloatingFieldProps = {
  name: string
  label: string
  type?: 'text' | 'email'
  /** A large box for longer texts. */
  multiline?: boolean
  required?: boolean
  autoComplete?: string
  /** Shown under the field when something is wrong with it. */
  error?: string
  onInput?: () => void
}

/** A form field whose label sits inside it and moves above it on focus, and stays there when filled. */
export function FloatingField({ label, type = 'text', multiline = false, error, ...rest }: FloatingFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    ...rest,
    id,
    className: styles.input,
    // Not a visible hint: the CSS uses it to see whether the field is empty.
    placeholder: ' ',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }
  return (
    <div className={styles.field}>
      <div className={styles.box}>
        {multiline ? <textarea {...shared} /> : <input {...shared} type={type} />}
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      </div>
      <p id={errorId} className={styles.error}>
        {error}
      </p>
    </div>
  )
}
