import { startTransition, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DICTIONARIES } from './dictionaries'
import { LocaleContext, type LocaleContextValue } from './localeContext'
import type { Locale } from './types'

const STORAGE_KEY = 'evolution:locale'

function initialLocale(): Locale {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    // sessionStorage unavailable (privacy mode): fall back to the browser language.
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = DICTIONARIES[locale].documentTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', DICTIONARIES[locale].hero.subtitle)
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    // The whole page re-renders in the new language: keep the click responsive (INP).
    startTransition(() => setLocaleState(next))
    try {
      sessionStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not persisted; the choice still applies for this page view.
    }
  }, [])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      t: DICTIONARIES[locale],
      setLocale,
      pick: (v) => v[locale],
    }),
    [locale, setLocale],
  )

  return <LocaleContext value={value}>{children}</LocaleContext>
}
