import { use } from 'react'
import { LocaleContext } from './localeContext'

export function useLocale() {
  const ctx = use(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>')
  return ctx
}
