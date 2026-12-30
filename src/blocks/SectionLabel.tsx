import type { ElementType, ReactNode } from 'react'
import styles from './SectionLabel.module.css'

type SectionLabelProps = {
  children: ReactNode
  /** Heading level or other element. Defaults to 'h2'. */
  as?: ElementType
  id?: string
}

/**
 * The letter-spaced capital label from the CV ("S K I L L S :").
 * Write the text normally ("Skills"); the spacing, capitals and colon come from CSS,
 * so screen readers read a normal word.
 */
export function SectionLabel({ children, as: Tag = 'h2', id }: SectionLabelProps) {
  return (
    <Tag className={styles.label} id={id}>
      {children}
    </Tag>
  )
}
