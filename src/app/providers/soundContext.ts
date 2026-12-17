import { createContext, use } from 'react'

export interface SoundContextValue {
  enabled: boolean
  toggle: () => void
}

export const SoundContext = createContext<SoundContextValue | null>(null)

export function useSound() {
  const ctx = use(SoundContext)
  if (!ctx) throw new Error('useSound must be used inside <SoundProvider>')
  return ctx
}
