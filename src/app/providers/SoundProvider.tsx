import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { SoundContext } from './soundContext'

const STORAGE_KEY = 'evolution:sound'

function initial(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

/**
 * Sound preference (off by default: browsers block autoplay with audio).
 * Phase 1 stores the preference only; the Web Audio controller is wired in Phase 2.
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(initial)

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev
      try {
        sessionStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
      } catch {
        // Preference not persisted.
      }
      return next
    })
  }, [])

  const value = useMemo(() => ({ enabled, toggle }), [enabled, toggle])
  return <SoundContext value={value}>{children}</SoundContext>
}
