import en from './en.json'
import fi from './fi.json'

/** English is the source of truth: every key must exist in en.json. */
export type StringKey = keyof typeof en

export const LANGUAGES = ['en', 'fi'] as const
export type Language = (typeof LANGUAGES)[number]
export const DEFAULT_LANGUAGE: Language = 'en'

const strings: Record<Language, Partial<Record<StringKey, string>>> = { en, fi }

/** Look up a UI string. Falls back to English when the translation is missing. */
export function translate(lang: Language, key: StringKey): string {
  return strings[lang][key] ?? en[key]
}

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value)
}
