import { useRef } from 'react'
import { gsap, MOTION_QUERIES, useScrollMotion } from '../../animation/gsap'
import type { Milestone } from '../../data/milestones'
import { useLocale } from '../../i18n/useLocale'
import { Chronology } from './Chronology'

/**
 * THE ORIGIN — orchestrated moment (docs/ANIMATION_PLAN.md §4): a pinned
 * horizontal chronology. Vertical scroll moves the track sideways; each entry
 * brightens as it reaches the reading area.
 *
 * Desktop with motion only. On tablet, mobile and with reduced motion it is
 * the ordinary vertical list (the CSS class only applies in the same query).
 */
export function HorizontalChronology({ milestones, label }: { milestones: Milestone[]; label: string }) {
  const { locale } = useLocale()
  const root = useRef<HTMLDivElement>(null)

  useScrollMotion(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_QUERIES.desktop, () => {
        const wrapper = root.current!
        const track = wrapper.querySelector<HTMLElement>('ol')!
        const distance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth)

        const move = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'center center',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        })

        for (const entry of wrapper.querySelectorAll<HTMLElement>('[data-entry]')) {
          gsap.fromTo(
            entry,
            { opacity: 0.25 },
            {
              opacity: 1,
              ease: 'none',
              scrollTrigger: { trigger: entry, containerAnimation: move, start: 'left 90%', end: 'center center', scrub: true },
            },
          )
        }

        // Keyboard: focusing a link inside an off-screen entry scrolls the page so it slides into view.
        const st = move.scrollTrigger!
        const onFocus = (e: FocusEvent) => {
          const entry = (e.target as HTMLElement).closest<HTMLElement>('[data-entry]')
          if (!entry) return
          const x = Math.min(distance(), Math.max(0, entry.offsetLeft - wrapper.clientWidth * 0.15))
          const target = st.start + (distance() === 0 ? 0 : (x / distance()) * (st.end - st.start))
          // Focus can scroll the clipped wrapper itself; the track handles the offset instead.
          wrapper.scrollLeft = 0
          window.scrollTo({ top: target, behavior: 'instant' })
        }
        wrapper.addEventListener('focusin', onFocus)
        return () => wrapper.removeEventListener('focusin', onFocus)
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <div ref={root} data-horizontal className="horizontal-chronology overflow-hidden">
      <Chronology milestones={milestones} label={label} />
    </div>
  )
}
