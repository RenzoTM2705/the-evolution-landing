import { lazy, memo, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { setupChapterMotion } from '../animation/chapterMotion'
import { setupEraTransitions } from '../animation/eraTransitions'
import { gsap, ScrollTrigger, useScrollMotion } from '../animation/gsap'
import { MotionReadyContext } from '../animation/motionReady'
import { ERAS, eraVars } from '../data/eras'
import { CHAPTERS } from '../data/chapters'
import { ChapterSection } from '../features/chapters/ChapterSection'
import { Closing } from '../features/chapters/Closing'
import { Hero } from '../features/hero/Hero'
import { isIntroActive } from '../features/intro/introMachine'
import { NavBar } from '../features/navigation/NavBar'
import { TimelineRail } from '../features/navigation/TimelineRail'
import { useActiveChapter } from '../features/navigation/useActiveChapter'
import { useLocale } from '../i18n/useLocale'
import { useIntro } from './providers/introContext'

// Three.js and the intro load in their own chunk, only when the intro plays.
const IntroSequence = lazy(() => import('../features/intro/IntroSequence').then((m) => ({ default: m.IntroSequence })))

/**
 * The story itself (hero and chapters). Memoised: intro states and the active
 * chapter change often and must not re-render the whole page (the hand-over from
 * the intro to the page would stall). Its parts read locale and intro from context.
 */
const Story = memo(function Story() {
  return (
    <>
      <Hero />
      <div id="chapters">
        {CHAPTERS.map((chapter) => (
          <ChapterSection key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </>
  )
})
const ClosingSection = memo(Closing)

/** Main editorial experience: hero, six chapters and closing. */
export function Experience() {
  const { t, locale, pick } = useLocale()
  const mainRef = useRef<HTMLElement>(null)
  const activeId = useActiveChapter(mainRef)
  const activeChapter = CHAPTERS.find((c) => c.id === activeId)
  const intro = useIntro()
  const introActive = isIntroActive(intro.state)

  // The hero's monochrome palette must be there for the first paint (it is cheap).
  useLayoutEffect(() => {
    gsap.set(document.documentElement, eraVars(ERAS.next))
  }, [])

  // Scroll choreography is built right after the first frame is painted.
  const [motionReady, setMotionReady] = useState(false)
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        setMotionReady(true)
        // Marker for end-to-end tests: scroll choreography is built.
        document.documentElement.dataset.motionReady = ''
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useScrollMotion(
    () => {
      const sections = CHAPTERS.map((c) => ({ el: document.getElementById(c.id)!, era: c.id }))
      // The hero is monochrome (the intro ends on a white horizon), then history begins in sepia.
      setupEraTransitions(sections, 'next')
      // Chapter-specific pins are created first by the chapters themselves (child effects run first).
      setupChapterMotion(sections, 'next')
      // Every pin now exists. Triggers are refreshed in creation order and only see
      // the spacing of pins refreshed before them, so sort them top to bottom first;
      // otherwise reveals below a pin finish thousands of pixels too early.
      const remeasure = () => {
        ScrollTrigger.sort()
        ScrollTrigger.refresh()
      }
      remeasure()

      // Keep every start/end in place when the page height changes later (web fonts,
      // language switch, lazy content): stale positions make reveals finish off screen.
      let timer = 0
      let lastHeight = document.body.scrollHeight
      const observer = new ResizeObserver(() => {
        const height = document.body.scrollHeight
        if (Math.abs(height - lastHeight) < 2) return
        lastHeight = height
        window.clearTimeout(timer)
        timer = window.setTimeout(remeasure, 150)
      })
      observer.observe(document.body)
      void document.fonts?.ready.then(remeasure)
      return () => {
        observer.disconnect()
        window.clearTimeout(timer)
      }
    },
    { scope: mainRef, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <MotionReadyContext value={motionReady}>
      {introActive && (
        <Suspense fallback={<div aria-hidden="true" className="fixed inset-0 z-[80] bg-black" />}>
          <IntroSequence key={intro.run} />
        </Suspense>
      )}
      {/* The page stays mounted behind the intro but is hidden from assistive tech and focus. */}
      <div inert={introActive} className="contents">
      <a
        href="#main"
        className="nav-control fixed top-2 left-2 z-[70] -translate-y-24 bg-bg text-ink focus:translate-y-0"
      >
        {t.skipToContent}
      </a>
      <NavBar activeId={activeId} />
      <TimelineRail activeId={activeId} />

      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Story />
      </main>
      <ClosingSection />

      <div aria-hidden="true" className="film-grain-frame">
        <div className="film-grain" />
      </div>
      <p aria-live="polite" className="sr-only">
        {activeChapter ? t.announceChapter(pick(activeChapter.title)) : ''}
      </p>
      </div>
    </MotionReadyContext>
  )
}
