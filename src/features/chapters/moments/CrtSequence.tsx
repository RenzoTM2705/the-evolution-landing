import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useScrollMotion } from '../../../animation/gsap'
import { useScroll } from '../../../app/providers/scrollContext'
import { MILESTONES } from '../../../data/milestones'
import { useLocale } from '../../../i18n/useLocale'
import { StaticNoise } from '../../intro/StaticNoise'

const PIN_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

/** Screens shown on the monitor: verified milestones of THE DIGITAL REVOLUTION. */
const SCREEN_IDS = ['mother-of-all-demos', 'xerox-alto', 'altair', 'macintosh', 'world-wide-web'] as const
const SCREENS = SCREEN_IDS.map((id) => MILESTONES.find((m) => m.id === id)!)

/**
 * THE DIGITAL REVOLUTION — orchestrated moment (docs/ANIMATION_PLAN.md §4):
 * a fixed CRT frame whose picture changes with scroll, with a burst of the
 * intro's analog interference between states. The year buttons jump to each
 * state inside the pin. The screen repeats milestones listed below it, so it
 * is hidden from assistive tech; the buttons stay operable.
 * Shown only where it can be pinned (tablet and desktop with motion).
 */
export function CrtSequence() {
  const { pick, locale } = useLocale()
  const { scrollToY } = useScroll()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const [current, setCurrent] = useState(0)

  useScrollMotion(
    () => {
      const mm = gsap.matchMedia()
      mm.add(PIN_QUERY, () => {
        const screens = gsap.utils.toArray<HTMLElement>('[data-screen]')
        const noise = root.current!.querySelector('[data-noise]')
        gsap.set(screens.slice(1), { autoAlpha: 0 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * 3}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => setCurrent(Math.min(SCREENS.length - 1, Math.round(self.progress * (SCREENS.length - 1)))),
          },
        })
        trigger.current = tl.scrollTrigger ?? null

        screens.forEach((screen, i) => {
          const next = screens[i + 1]
          if (!next) return
          const at = i + 0.5
          tl.to(noise, { opacity: 0.9, duration: 0.12, ease: 'none' }, at - 0.12)
            .to(screen, { autoAlpha: 0, duration: 0.01 }, at)
            .to(next, { autoAlpha: 1, duration: 0.01 }, at)
            .to(noise, { opacity: 0.12, duration: 0.2, ease: 'none' }, at + 0.01)
        })
        tl.to({}, { duration: 0.5 })
        return () => {
          trigger.current = null
        }
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  )

  const jump = (i: number) => {
    const st = trigger.current
    if (!st) return
    // Each state is centred on its timeline position: i of (n - 1) + 0.5 halves, normalised.
    const progress = i / (SCREENS.length - 1)
    scrollToY(st.start + progress * (st.end - st.start))
  }

  return (
    <div ref={root} className="crt-sequence hidden min-h-[100svh] content-center justify-items-center gap-8">
      <div aria-hidden="true" className="relative aspect-[4/3] w-[min(70vw,46rem)] overflow-hidden rounded-[7%/9%] border border-accent/40 bg-black shadow-[0_0_80px_-10px] shadow-accent/30">
        {SCREENS.map((m) => (
          <div key={m.id} data-screen className="absolute inset-0 grid content-center justify-items-center gap-4 p-10 text-center">
            <p className="display tabular text-accent [font-size:clamp(3rem,9vw,7rem)] leading-none">{pick(m.year)}</p>
            <p className="text-step-2 text-ink">{pick(m.title)}</p>
          </div>
        ))}
        <div data-noise className="absolute inset-0 opacity-[0.12] mix-blend-screen">
          <StaticNoise />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.25)_0_1px,transparent_1px_3px)]" />
      </div>

      <ol className="flex flex-wrap justify-center gap-x-2" aria-label={pick({ en: 'Jump to a year', es: 'Ir a un año' })}>
        {SCREENS.map((m, i) => (
          <li key={m.id}>
            <button
              type="button"
              className="nav-control tabular"
              aria-current={current === i ? 'step' : undefined}
              aria-label={`${pick(m.year)}: ${pick(m.title)}`}
              onClick={() => jump(i)}
            >
              {pick(m.year)}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
