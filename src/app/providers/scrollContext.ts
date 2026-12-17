import { createContext, use } from 'react'

export interface ScrollContextValue {
  /** Scroll to an element id (without #). Smooth with Lenis, instant with reduced motion. */
  scrollToId: (id: string) => void
  /** Scroll to an absolute position (px). Smooth with Lenis, instant with reduced motion. */
  scrollToY: (y: number) => void
}

export const ScrollContext = createContext<ScrollContextValue | null>(null)

export function useScroll() {
  const ctx = use(ScrollContext)
  if (!ctx) throw new Error('useScroll must be used inside <ScrollProvider>')
  return ctx
}
