import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { INTRO_PLAYED_KEY, initialIntroModel, introReducer } from '../../features/intro/introMachine'
import { IntroContext } from './introContext'

/** Hard limit: the visitor is never kept in the intro longer than this. */
// The full intro lasts ~19 s (6.5 s room + 10 s timelapse + ending): leave a margin.
const WATCHDOG_MS = 32_000

function readPlayed(): boolean {
  try {
    return sessionStorage.getItem(INTRO_PLAYED_KEY) === '1'
  } catch {
    return false
  }
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Owns the intro state machine, records the session flag and runs the watchdog.
 * The intro plays automatically once per session; REPLAY can run it again.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [model, dispatch] = useReducer(introReducer, undefined, () =>
    initialIntroModel(readPlayed(), prefersReducedMotion()),
  )

  // Session flag: set when the intro completes or is skipped.
  useEffect(() => {
    if (model.state === 'INTRO_COMPLETED') {
      try {
        sessionStorage.setItem(INTRO_PLAYED_KEY, '1')
      } catch {
        // Flag not persisted: the intro may play again after a reload.
      }
    }
  }, [model.state])

  // Watchdog: one per run, cleared once the main experience is reached.
  // Re-armed only when a new run starts, not on every intermediate state.
  const inMain = model.state === 'MAIN_EXPERIENCE'
  useEffect(() => {
    if (inMain) return
    const id = window.setTimeout(() => dispatch({ type: 'WATCHDOG' }), WATCHDOG_MS)
    return () => window.clearTimeout(id)
  }, [model.run, inMain])

  const value = useMemo(() => ({ ...model, dispatch }), [model])
  return <IntroContext value={value}>{children}</IntroContext>
}
