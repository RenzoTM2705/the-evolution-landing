import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../../animation/gsap'
import { useIntro } from '../../app/providers/introContext'
import { useLocale } from '../../i18n/useLocale'

/**
 * Hero. Its background repeats the last frame of the intro timelapse (a white
 * horizon on black), so the intro dissolves into it without a visible cut.
 */
export function Hero() {
  const { t } = useLocale()
  const { state, skipped } = useIntro()
  const ref = useRef<HTMLElement>(null)
  const wasIntro = useRef(state !== 'MAIN_EXPERIENCE')

  // When the intro hands over, move focus to the hero so keyboard users start here.
  useEffect(() => {
    if (state !== 'MAIN_EXPERIENCE') {
      wasIntro.current = true
      return
    }
    if (wasIntro.current) ref.current?.focus({ preventScroll: true })
    wasIntro.current = false
  }, [state])

  // Entrance after a fully played intro: the title opens from narrow to its final width.
  useGSAP(
    () => {
      if (state !== 'INTRO_COMPLETED' || skipped) return
      const tl = gsap.timeline({ delay: 0.3 })
      tl.from('[data-hero-title]', {
        '--display-wdth': 50,
        autoAlpha: 0,
        letterSpacing: '0.2em',
        duration: 1.8,
        ease: 'expo.out',
      })
      tl.from('[data-hero-sub]', { autoAlpha: 0, y: 12, duration: 1 }, '-=1')
      tl.from('[data-hero-scroll]', { autoAlpha: 0, duration: 0.8 }, '-=0.5')
    },
    { scope: ref, dependencies: [state, skipped] },
  )

  return (
    <section
      ref={ref}
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative grid min-h-[100svh] place-items-center overflow-hidden px-gutter outline-none"
    >
      {/* Horizon of light: where the intro's last frame settles (IntroSequence). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[78%] h-px bg-ink/70 shadow-[0_0_60px_12px] shadow-ink/15"
      />

      <div data-hero-content className="relative grid justify-items-center gap-8 text-center will-change-transform">
        <h1
          id="hero-title"
          data-hero-title
          className="display text-display uppercase"
          style={{ '--display-wdth': 100, '--display-wght': 700 } as React.CSSProperties}
        >
          {t.brand}
        </h1>
        <p data-hero-sub className="measure text-step-1 text-muted">{t.hero.subtitle}</p>
      </div>

      <a
        href="#origin"
        data-hero-scroll
        className="absolute bottom-8 left-1/2 grid min-h-11 -translate-x-1/2 justify-items-center gap-2 text-step--1 text-muted hover:text-ink"
      >
        {t.hero.scroll}
        <span aria-hidden="true" className="block h-10 w-px bg-current motion-safe:animate-pulse" />
      </a>
    </section>
  )
}
