import { ERAS, type EraId } from '../data/eras'
import { gsap, MOTION_QUERIES } from './gsap'

/**
 * Global scroll choreography shared by every chapter (docs/ANIMATION_PLAN.md §3–4):
 *  - "Typography evolves": each chapter title scrubs from the previous era's
 *    width/weight axes to its own as it enters.
 *  - Year-only exhibits open their numerals from narrow to the era's width.
 *  - Archive photographs are revealed with a vertical clip-path.
 *  - The hero recedes (scale + fade) as the reader leaves it.
 *
 * Every reveal is scrubbed and completes when its element reaches the centre
 * of the viewport (never after it has left the screen), so jumps and reverse
 * scrolling are safe.
 * Must run inside a gsap.context (useGSAP); returns the matchMedia for cleanup.
 */
export function setupChapterMotion(sections: { el: HTMLElement; era: EraId }[], initial: EraId) {
  const mm = gsap.matchMedia()

  mm.add(MOTION_QUERIES.motionOk, () => {
    let previous = initial
    for (const { el, era } of sections) {
      const from = ERAS[previous].display
      const to = ERAS[era].display
      const title = el.querySelector('h2')
      if (title) {
        gsap.fromTo(
          title,
          { '--display-wdth': from.wdth, '--display-wght': from.wght },
          {
            '--display-wdth': to.wdth,
            '--display-wght': to.wght,
            ease: 'none',
            immediateRender: false,
            // Ends just before the exact centre: the title reflows (and changes height) as it widens.
            scrollTrigger: { trigger: title, start: 'top 90%', end: 'center 55%', scrub: true },
          },
        )
      }

      for (const year of el.querySelectorAll<HTMLElement>('[data-exhibit-year]')) {
        gsap.fromTo(
          year,
          { '--display-wdth': 50, opacity: 0.25 },
          {
            '--display-wdth': to.wdth,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: year, start: 'top bottom', end: 'center center', scrub: true },
          },
        )
      }
      previous = era
    }

    // Archive photographs: revealed top to bottom, fully visible once centred.
    for (const picture of gsap.utils.toArray<HTMLElement>('[data-exhibit] picture')) {
      gsap.fromTo(
        picture,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          ease: 'power2.out',
          scrollTrigger: { trigger: picture, start: 'top 90%', end: 'center center', scrub: true },
        },
      )
    }

    // Hero exit.
    const hero = document.querySelector<HTMLElement>('[data-hero-content]')
    if (hero) {
      gsap.to(hero, {
        scale: 0.85,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: hero.closest('section'), start: 'top top', end: 'bottom top', scrub: true },
      })
    }
  })

  return mm
}
