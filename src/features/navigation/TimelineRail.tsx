import { useRef } from 'react'
import { gsap, ScrollTrigger, useScrollMotion } from '../../animation/gsap'
import { useScroll } from '../../app/providers/scrollContext'
import { CHAPTERS } from '../../data/chapters'
import { useLocale } from '../../i18n/useLocale'

/**
 * Vertical progress rail (desktop). The filled line shows how far through
 * the history the reader is, chapter by chapter; each mark jumps to its chapter.
 */
export function TimelineRail({ activeId }: { activeId: string | null }) {
  const { t, pick } = useLocale()
  const { scrollToId } = useScroll()
  const fill = useRef<HTMLSpanElement>(null)
  const track = useRef<HTMLSpanElement>(null)
  const list = useRef<HTMLOListElement>(null)

  // The fill runs from dot to dot: it reaches a chapter's dot exactly when that
  // chapter becomes active (its top crosses the middle of the viewport, the same
  // rule as useActiveChapter), then advances towards the next one in proportion
  // to how much of the chapter has been read. Chapters differ a lot in height,
  // so a single linear fill over the whole history would not match the dots.
  useScrollMotion(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => !!el)
    const dots = () => Array.from(list.current?.querySelectorAll<HTMLElement>('[data-dot]') ?? [])
    let centers: number[] = []

    const layout = () => {
      const base = track.current?.parentElement?.getBoundingClientRect().top ?? 0
      centers = dots().map((d) => {
        const r = d.getBoundingClientRect()
        return r.top + r.height / 2 - base
      })
      const first = centers[0] ?? 0
      const last = centers.at(-1) ?? 0
      for (const line of [track.current, fill.current]) {
        if (!line) continue
        line.style.top = `${first}px`
        line.style.height = `${last - first}px`
      }
    }

    const update = () => {
      if (centers.length < 2) return
      const middle = window.innerHeight / 2
      let position = 0
      for (let i = 0; i < sections.length; i++) {
        const top = sections[i]!.getBoundingClientRect().top
        if (top > middle) break
        const nextTop = sections[i + 1]?.getBoundingClientRect().top
        const progress = nextTop === undefined ? 0 : Math.min(1, (middle - top) / Math.max(1, nextTop - top))
        const from = centers[i]!
        const to = centers[i + 1] ?? from
        position = from + (to - from) * progress - centers[0]!
      }
      const span = centers.at(-1)! - centers[0]!
      gsap.set(fill.current, { scaleY: span > 0 ? position / span : 0 })
    }

    // A plain scroll listener, not a ScrollTrigger range: a range measured before
    // the chapters' pins exist ends too early and stops updating near the end.
    const refresh = () => {
      layout()
      update()
    }
    gsap.set(fill.current, { scaleY: 0 })
    // Measured on the next frame, once ScrollTrigger and Lenis have placed the pins.
    let frame = 0
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0
          update()
        })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    ScrollTrigger.addEventListener('refresh', refresh)
    refresh()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      ScrollTrigger.removeEventListener('refresh', refresh)
    }
  })

  return (
    <nav
      aria-label={t.rail.label}
      className={`fixed top-1/2 left-gutter z-40 hidden -translate-y-1/2 transition-opacity duration-500 lg:block ${
        activeId ? 'opacity-100' : 'opacity-0 focus-within:opacity-100'
      }`}
    >
      <div className="relative py-1">
        {/* Line from the first dot to the last; position and length are measured from the dots. */}
        <span ref={track} aria-hidden="true" className="absolute left-[5px] w-px bg-muted/40" />
        <span ref={fill} aria-hidden="true" className="absolute left-[5px] w-px origin-top scale-y-0 bg-accent" />
        <ol ref={list} className="relative grid gap-5">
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
                    data-dot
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
