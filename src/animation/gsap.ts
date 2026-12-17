import { useGSAP } from '@gsap/react'
import type { RefObject } from 'react'
import { useMotionReady } from './motionReady'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Single registration point for GSAP plugins (docs/TECHNICAL_ARCHITECTURE.md §6). */
gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({ ease: 'power3.out', duration: 0.8 })

/** Shared media queries for gsap.matchMedia (docs/ANIMATION_PLAN.md §2). */
export const MOTION_QUERIES = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  tablet: '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  reduced: '(max-width: 767px), (prefers-reduced-motion: reduce)',
  motionOk: '(prefers-reduced-motion: no-preference)',
} as const

export { gsap, ScrollTrigger, useGSAP }

/**
 * useGSAP for scroll-driven animation: waits until the first paint is done
 * (MotionReadyContext) and always reverts before rebuilding.
 */
export function useScrollMotion(
  setup: () => void | (() => void),
  config: { scope?: RefObject<Element | null>; dependencies?: unknown[]; revertOnUpdate?: boolean } = {},
) {
  const ready = useMotionReady()
  return useGSAP(() => (ready ? setup() : undefined), {
    scope: config.scope,
    dependencies: [...(config.dependencies ?? []), ready],
    revertOnUpdate: true,
  })
}

// Dev-only handle for the test matrix (ScrollTrigger count after Replay / language change).
if (import.meta.env.DEV) (window as Window & { __scrollTrigger?: typeof ScrollTrigger }).__scrollTrigger = ScrollTrigger
