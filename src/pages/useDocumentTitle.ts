import { useEffect } from 'react'
import { site } from '../content/site.ts'

/** Sets the browser tab title, e.g. "Projects | Vivian Stolt". */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | ${site.roleLine}`
  }, [title])
}
