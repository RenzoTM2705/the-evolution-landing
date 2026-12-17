import { useRef } from 'react'
import { setupEraTransitions } from '../animation/eraTransitions'
import { useGSAP } from '../animation/gsap'
import { CHAPTERS } from '../data/chapters'
import { ChapterSection } from '../features/chapters/ChapterSection'
import { Closing } from '../features/chapters/Closing'
import { Hero } from '../features/hero/Hero'
import { NavBar } from '../features/navigation/NavBar'
import { TimelineRail } from '../features/navigation/TimelineRail'
import { useActiveChapter } from '../features/navigation/useActiveChapter'
import { useLocale } from '../i18n/useLocale'

/** Main editorial experience: hero, six chapters and closing. */
export function Experience() {
  const { t, locale } = useLocale()
  const mainRef = useRef<HTMLElement>(null)
  const activeId = useActiveChapter(mainRef)
  const activeChapter = CHAPTERS.find((c) => c.id === activeId)

  useGSAP(
    () => {
      const sections = CHAPTERS.map((c) => ({ el: document.getElementById(c.id)!, era: c.id }))
      // The hero is monochrome (the intro ends on a white horizon), then history begins in sepia.
      setupEraTransitions(sections, 'next')
    },
    { scope: mainRef, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <>
      <a
        href="#main"
        className="nav-control fixed top-2 left-2 z-[70] -translate-y-24 bg-bg text-ink focus:translate-y-0"
      >
        {t.skipToContent}
      </a>
      <NavBar activeId={activeId} />
      <TimelineRail activeId={activeId} />

      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Hero />
        <div id="chapters">
          {CHAPTERS.map((chapter) => (
            <ChapterSection key={chapter.id} chapter={chapter} />
          ))}
        </div>
      </main>
      <Closing />

      <div aria-hidden="true" className="film-grain-frame">
        <div className="film-grain" />
      </div>
      <p aria-live="polite" className="sr-only">
        {activeChapter ? t.announceChapter(activeChapter.title) : ''}
      </p>
    </>
  )
}
