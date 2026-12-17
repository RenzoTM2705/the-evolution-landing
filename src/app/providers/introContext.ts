import { createContext, use } from 'react'
import type { IntroEvent, IntroModel } from '../../features/intro/introMachine'

export interface IntroContextValue extends IntroModel {
  dispatch: (event: IntroEvent) => void
}

export const IntroContext = createContext<IntroContextValue | null>(null)

export function useIntro() {
  const ctx = use(IntroContext)
  if (!ctx) throw new Error('useIntro must be used inside <IntroProvider>')
  return ctx
}
