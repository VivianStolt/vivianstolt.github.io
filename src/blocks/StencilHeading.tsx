import type { ElementType, ReactNode } from 'react'
import styles from './StencilHeading.module.css'

type StencilHeadingProps = {
  children: ReactNode
  /** Heading level. Defaults to 'h2'. */
  as?: ElementType
  id?: string
}

/**
 * The big section heading in Vivian's own stencil font.
 * Write the text normally ("Projects"); the capitals come from CSS.
 * The font has no numbers and no "&", so keep those out of these headings.
 */
export function StencilHeading({ children, as: Tag = 'h2', id }: StencilHeadingProps) {
  return (
    <Tag className={styles.heading} id={id}>
      {children}
    </Tag>
  )
}
