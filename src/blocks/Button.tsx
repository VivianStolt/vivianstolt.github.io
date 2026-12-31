import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
}

/** A button that does something on the page, e.g. sends a form. For links, use ButtonLink. */
export function Button({ variant = 'primary', type = 'button', className, ...rest }: ButtonProps) {
  const classes = [styles.button, variant === 'secondary' && styles.secondary, className]
  return <button type={type} className={classes.filter(Boolean).join(' ')} {...rest} />
}
