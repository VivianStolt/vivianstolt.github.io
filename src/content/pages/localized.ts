import type { Language } from '../../i18n/strings.ts'

/** Page content: English is complete; Finnish may fill in any part of it. */
export type Localized<T> = { en: T; fi?: Partial<T> }

/** Pick the language, falling back to English for anything not translated yet. */
export function localize<T extends object>(content: Localized<T>, lang: Language): T {
  return lang === 'fi' && content.fi ? { ...content.en, ...content.fi } : content.en
}
