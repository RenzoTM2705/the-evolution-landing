import { useRef, useState, type RefObject } from 'react'
import { ScrollTrigger, useScrollMotion } from '../../animation/gsap'

/**
 * Tracks which chapter crosses the middle of the viewport.
 * Returns the section id, or null above the first chapter (hero).
 *
 * The active chapter is derived from the scroll position on every update
 * (not from enter/leave events), so it stays correct after direct jumps,
 * fast scrolling, reverse scrolling and below the last chapter (closing).
 */
export function useActiveChapter(scope: RefObject<HTMLElement | null>, selector = '[data-chapter]') {
  const [active, setActive] = useState<string | null>(null)
  const current = useRef<string | null>(null)

  useScrollMotion(
    () => {
      const sections = Array.from(scope.current?.querySelectorAll<HTMLElement>(selector) ?? [])
      if (sections.length === 0) return

      const update = () => {
        const middle = window.innerHeight / 2
        let next: string | null = null
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= middle) next = section.id
          else break
        }
        if (next !== current.current) {
          current.current = next
          setActive(next)
        }
      }

      // Plain scroll listener (see TimelineRail): valid wherever pins add height.
      // Measured on the next frame, once ScrollTrigger and Lenis have placed the pins.
      let frame = 0
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(() => {
          frame = 0
          update()
        })
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      ScrollTrigger.addEventListener('refresh', update)
      update()
      return () => {
        cancelAnimationFrame(frame)
        window.removeEventListener('scroll', onScroll)
        ScrollTrigger.removeEventListener('refresh', update)
      }
    },
    { scope },
  )

  return active
}
