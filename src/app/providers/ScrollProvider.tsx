import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '../../animation/gsap'
import { useReducedMotion } from '../../a11y/useReducedMotion'
import { ScrollContext } from './scrollContext'


/**
 * Single Lenis instance synchronised with ScrollTrigger
 * (docs/TECHNICAL_ARCHITECTURE.md §6). Disabled with reduced motion.
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
    lenisRef.current = lenis

    const onTick = (time: number) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  // Fonts change line lengths: recompute trigger positions once they are ready.
  useEffect(() => {
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
    }
  }, [])

  const scrollToId = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 })
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    // Move focus for keyboard and screen-reader users without a second scroll jump.
    target.focus({ preventScroll: true })
  }, [])

  const value = useMemo(() => ({ scrollToId }), [scrollToId])

  return <ScrollContext value={value}>{children}</ScrollContext>
}
