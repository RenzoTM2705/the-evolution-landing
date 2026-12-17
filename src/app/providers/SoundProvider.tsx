import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AudioController } from '../../audio/AudioController'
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
 * Sound preference, off by default: browsers block autoplay with audio.
 * Turning it on happens inside a click, which unlocks the AudioContext.
 * A stored "on" from earlier in the session only takes effect after the
 * next user gesture (browser policy).
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(initial)

  useEffect(() => {
    if (!enabled) {
      AudioController.setEnabled(false)
      return
    }
    // Restored preference: wait for the first gesture to unlock audio.
    const onGesture = () => AudioController.setEnabled(true)
    window.addEventListener('pointerdown', onGesture, { once: true })
    window.addEventListener('keydown', onGesture, { once: true })
    return () => {
      window.removeEventListener('pointerdown', onGesture)
      window.removeEventListener('keydown', onGesture)
    }
  }, [enabled])

  const toggle = useCallback(() => {
    const next = !enabled
    // Called synchronously inside the click: allowed to start audio.
    AudioController.setEnabled(next)
    try {
      sessionStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
    } catch {
      // Preference not persisted.
    }
    setEnabled(next)
  }, [enabled])

  const value = useMemo(() => ({ enabled, toggle }), [enabled, toggle])
  return <SoundContext value={value}>{children}</SoundContext>
}
