import { useLocale } from '../../i18n/useLocale'

/**
 * Hero. In Phase 2 the last frame of the intro timelapse becomes its background
 * (a white horizon on black); Phase 1 renders that composition with CSS only.
 */
export function Hero() {
  const { t } = useLocale()
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative grid min-h-[100svh] place-items-center overflow-hidden px-gutter outline-none"
    >
      {/* Horizon of light: matches the planned last frame of the timelapse. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[78%] h-px bg-ink/70 shadow-[0_0_60px_12px] shadow-ink/15"
      />

      <div className="relative grid justify-items-center gap-8 text-center">
        <h1
          id="hero-title"
          className="display text-display uppercase"
          style={{ '--display-wdth': 100, '--display-wght': 700 } as React.CSSProperties}
        >
          The Evolution
        </h1>
        <p className="measure text-step-1 text-muted">{t.hero.subtitle}</p>
      </div>

      <a
        href="#origin"
        className="absolute bottom-8 left-1/2 grid min-h-11 -translate-x-1/2 justify-items-center gap-2 text-step--1 text-muted hover:text-ink"
      >
        {t.hero.scroll}
        <span aria-hidden="true" className="block h-10 w-px bg-current motion-safe:animate-pulse" />
      </a>
    </section>
  )
}
