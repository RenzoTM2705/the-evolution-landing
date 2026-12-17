import { createContext, useContext } from 'react'

/**
 * False during the first paint of the page, true right after it (Phase 5, LCP).
 * Building ~45 ScrollTriggers forces layout over the whole page; doing it after
 * the hero is painted keeps that work out of the critical path.
 */
export const MotionReadyContext = createContext(true)

export const useMotionReady = () => useContext(MotionReadyContext)
