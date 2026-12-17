import { useRef } from 'react'
import { gsap, useScrollMotion } from '../../animation/gsap'
import { useScroll } from '../../app/providers/scrollContext'
import { CHAPTERS } from '../../data/chapters'
import { useLocale } from '../../i18n/useLocale'

/**
 * Vertical progress rail (desktop). The filled line shows how far through
 * the history the reader is; each mark jumps to its chapter.
 */
export function TimelineRail({ activeId }: { activeId: string | null }) {
  const { t, pick } = useLocale()
  const { scrollToId } = useScroll()
  const fill = useRef<HTMLSpanElement>(null)

  useScrollMotion(() => {
    gsap.fromTo(
      fill.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '#chapters', start: 'top 50%', end: 'bottom 50%', scrub: true },
      },
    )
  })

  return (
    <nav
      aria-label={t.rail.label}
      className={`fixed top-1/2 left-gutter z-40 hidden -translate-y-1/2 transition-opacity duration-500 lg:block ${
        activeId ? 'opacity-100' : 'opacity-0 focus-within:opacity-100'
      }`}
    >
      <div className="relative py-1">
        <span aria-hidden="true" className="absolute inset-y-0 left-[5px] w-px bg-muted/40" />
        <span
          ref={fill}
          aria-hidden="true"
          className="absolute inset-y-0 left-[5px] w-px origin-top scale-y-0 bg-accent"
        />
        <ol className="relative grid gap-5">
          {CHAPTERS.map((chapter) => {
            const current = activeId === chapter.id
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  onClick={() => scrollToId(chapter.id)}
                  aria-current={current ? 'location' : undefined}
                  aria-label={`${t.rail.goTo} ${chapter.number}: ${pick(chapter.title)}`}
                  className="group flex min-h-11 items-center gap-3"
                >
                  <span
                    aria-hidden="true"
                    className={`size-[11px] rounded-full border transition-colors ${
                      current ? 'border-accent bg-accent' : 'border-muted bg-bg group-hover:border-ink'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`tabular text-step--1 transition-opacity ${
                      current ? 'text-ink opacity-100' : 'text-muted opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                    }`}
                  >
                    {String(chapter.number).padStart(2, '0')}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
