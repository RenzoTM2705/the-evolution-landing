import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '../../animation/gsap'
import { useReducedMotion } from '../../a11y/useReducedMotion'
import { isIntroActive } from '../../features/intro/introMachine'
import { useIntro } from './introContext'
import { ScrollContext } from './scrollContext'

/**
 * Single Lenis instance synchronised with ScrollTrigger
 * (docs/TECHNICAL_ARCHITECTURE.md §6). Disabled with reduced motion.
 * Scrolling is locked while the intro plays; every run starts at the top.
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const { state } = useIntro()
  const locked = isIntroActive(state)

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

  useEffect(() => {
    if (!locked) {
      lenisRef.current?.start()
      return
    }
    const root = document.documentElement
    window.scrollTo(0, 0)
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    lenisRef.current?.stop()
    const width = root.clientWidth
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = ''
      // The scrollbar gutter is reserved, so the layout is the same as when the triggers
      // were measured. A full refresh here would stall the hand-over from the intro;
      // it is only needed where the gutter is not supported and the width changed.
      if (root.clientWidth !== width) ScrollTrigger.refresh()
    }
  }, [locked, reduced])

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

  const scrollToY = useCallback((y: number) => {
    const lenis = lenisRef.current
    if (lenis) lenis.scrollTo(y, { duration: 1 })
    else window.scrollTo({ top: y, behavior: 'auto' })
  }, [])

  const value = useMemo(() => ({ scrollToId, scrollToY }), [scrollToId, scrollToY])

  return <ScrollContext value={value}>{children}</ScrollContext>
}
