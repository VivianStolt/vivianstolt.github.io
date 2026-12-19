import styles from './TypeFilter.module.css'

type Option<T extends string> = { value: T; label: string }

type TypeFilterProps<T extends string> = {
  /** Accessible name of the button group, e.g. "Show projects". */
  label: string
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
}

/** A row of toggle buttons (All / Design / Code). Only one is pressed at a time. */
export function TypeFilter<T extends string>({ label, options, value, onChange }: TypeFilterProps<T>) {
  return (
    <div className={styles.filter} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.button}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
