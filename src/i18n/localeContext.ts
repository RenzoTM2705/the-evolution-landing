import { createContext } from 'react'
import type { Dictionary } from './dictionaries'
import type { Locale, Localized } from './types'

export interface LocaleContextValue {
  locale: Locale
  t: Dictionary
  setLocale: (locale: Locale) => void
  /** Pick the current-language string from a Localized value. */
  pick: (value: Localized) => string
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)
