import { ERAS, eraVars, type EraId } from '../data/eras'
import { gsap, MOTION_QUERIES, ScrollTrigger } from './gsap'

/**
 * Chromatic evolution between eras (docs/DESIGN_SYSTEM.md §3).
 * Each section blends from the previous era's palette into its own over ~60vh
 * as its top edge travels from the bottom of the viewport to 40% height.
 * Scrubbed tweens are position-based, so jumps and reverse scrolling are safe.
 *
 * Must run inside a gsap.context (useGSAP) so everything is reverted on unmount.
 */
export function setupEraTransitions(sections: { el: HTMLElement; era: EraId }[], initial: EraId) {
  const root = document.documentElement
  gsap.set(root, eraVars(ERAS[initial]))

  const mm = gsap.matchMedia()

  mm.add(MOTION_QUERIES.motionOk, () => {
    let previous = initial
    for (const { el, era } of sections) {
      const from = eraVars(ERAS[previous])
      gsap.fromTo(root, from, {
        ...eraVars(ERAS[era]),
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: true },
      })
      previous = era
    }
  })

  // Reduced motion: switch palettes when a section reaches the middle, with a CSS-length fade.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    let previous = initial
    for (const { el, era } of sections) {
      const before = previous
      ScrollTrigger.create({
        trigger: el,
        start: 'top 50%',
        onEnter: () => gsap.to(root, { ...eraVars(ERAS[era]), duration: 0.6, ease: 'none' }),
        onLeaveBack: () => gsap.to(root, { ...eraVars(ERAS[before]), duration: 0.6, ease: 'none' }),
      })
      previous = era
    }
  })

  return mm
}
