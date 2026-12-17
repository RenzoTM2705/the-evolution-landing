import { useRef } from 'react'
import { gsap, MOTION_QUERIES, useScrollMotion } from '../../animation/gsap'
import { useIntro } from '../../app/providers/introContext'
import { ERAS } from '../../data/eras'
import { IMAGES } from '../../data/images'
import { useLocale } from '../../i18n/useLocale'

/**
 * Closing statement. Not a conventional footer: the horizon of light returns,
 * linking the end of the story with the end of the intro.
 * The closing line follows the selected language, like every other text.
 *
 * Orchestrated moment (docs/ANIMATION_PLAN.md §4): the line opens to the
 * widest, lightest axes while the horizon of light spreads from the centre,
 * and a quiet "Replay intro" closes the loop.
 */
export function Closing() {
  const { t, pick } = useLocale()
  const { wdth, wght } = ERAS.next.display
  const intro = useIntro()
  const root = useRef<HTMLElement>(null)

  useScrollMotion(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_QUERIES.motionOk, () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center center', scrub: true },
        })
        tl.fromTo('[data-closing-line]', { '--display-wdth': 50, '--display-wght': 900, opacity: 0 }, { '--display-wdth': wdth, '--display-wght': wght, opacity: 1 })
          .fromTo('[data-horizon]', { scaleX: 0 }, { scaleX: 1 }, 0.2)
          .fromTo('[data-replay]', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.7)
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="relative grid min-h-[90svh] content-center gap-16 overflow-hidden px-gutter py-24">
      <div className="grid justify-items-center gap-6 text-center">
        <p
          data-closing-line
          className="display display-fit uppercase text-ink"
          style={{ '--display-wdth': wdth, '--display-wght': wght } as React.CSSProperties}
        >
          {t.closing}
        </p>
        <button data-replay type="button" className="nav-control" onClick={() => intro.dispatch({ type: 'REPLAY' })}>
          {t.nav.replay}
        </button>
      </div>
      <div data-horizon aria-hidden="true" className="h-px w-full bg-ink/60 shadow-[0_0_60px_12px] shadow-ink/10" />
      <section aria-labelledby="credits-title" className="measure mx-auto grid gap-4 text-center text-step--1 text-muted">
        <h2 id="credits-title" className="text-step-0 text-ink">
          {t.creditsTitle}
        </h2>
        <p>{t.credits}</p>
        <ul className="grid gap-1">
          {Object.values(IMAGES).map((img) => (
            <li key={img.credit.url}>
              <a href={img.credit.url} target="_blank" rel="noreferrer" className="underline decoration-muted/60 underline-offset-4 hover:text-ink">
                {pick(img.title)}
              </a>
              , {pick(img.credit.author)}
            </li>
          ))}
        </ul>
      </section>
    </footer>
  )
}
