import { createContext } from 'react'
import type { Language, StringKey } from './strings.ts'

export type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: StringKey) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
