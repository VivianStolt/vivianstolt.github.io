import type { ElementType, ReactNode } from 'react'
import styles from './Panel.module.css'

type PanelProps = {
  children: ReactNode
  /** Which HTML element to render, e.g. 'section' or 'article'. Defaults to 'div'. */
  as?: ElementType
  className?: string
}

/** A white rounded box over the watercolour background, as in the CV. */
export function Panel({ children, as: Tag = 'div', className }: PanelProps) {
  return <Tag className={[styles.panel, className].filter(Boolean).join(' ')}>{children}</Tag>
}
