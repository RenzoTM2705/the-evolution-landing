export type Locale = 'en' | 'es'

export const LOCALES: readonly Locale[] = ['en', 'es'] as const

/** Text available in both languages. A missing translation is a type error. */
export type Localized = Record<Locale, string>
