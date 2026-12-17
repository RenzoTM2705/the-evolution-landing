import { useEffect, useId, useRef, useState } from 'react'
import { useScroll } from '../../app/providers/scrollContext'
import { useIntro } from '../../app/providers/introContext'
import { useSound } from '../../app/providers/soundContext'
import { ToggleButton } from '../../components/ToggleButton'
import { CHAPTERS } from '../../data/chapters'
import { useLocale } from '../../i18n/useLocale'

interface Props {
  activeId: string | null
}

const FIRST = CHAPTERS[0]!.id
const LAST = CHAPTERS[CHAPTERS.length - 1]!.id

/**
 * Persistent minimal menu: HISTORY · TIMELINE · FUTURE · SOUND · REPLAY INTRO · EN/ES.
 * TIMELINE opens the chapter index (works on every screen size).
 */
export function NavBar({ activeId }: Props) {
  const { t, locale, setLocale, pick } = useLocale()
  const { scrollToId } = useScroll()
  const sound = useSound()
  const intro = useIntro()
  const [indexOpen, setIndexOpen] = useState(false)
  const indexId = useId()
  const timelineButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Close the chapter index with Escape and return focus to its trigger.
  useEffect(() => {
    if (!indexOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIndexOpen(false)
        const trigger = menuButton.current?.offsetParent ? menuButton.current : timelineButton.current
        trigger?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [indexOpen])

  const controls = (
    <>
      <li>
        <ToggleButton pressed={sound.enabled} onClick={sound.toggle}>
          {sound.enabled ? t.nav.soundOn : t.nav.soundOff}
        </ToggleButton>
      </li>
      <li>
        <button
          type="button"
          className="nav-control"
          onClick={() => {
            setIndexOpen(false)
            intro.dispatch({ type: 'REPLAY' })
          }}
        >
          {t.nav.replay}
        </button>
      </li>
      <li>
        <button
          type="button"
          className="nav-control"
          onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}
        >
          {/* The accessible name contains the visible code (WCAG 2.5.3): "Ver en inglés, EN". */}
          <span className="sr-only">{t.nav.switchTo}, </span>
          {locale === 'en' ? 'ES' : 'EN'}
        </button>
      </li>
    </>
  )

  const go = (id: string) => {
    setIndexOpen(false)
    scrollToId(id)
  }

  const inFuture = activeId === LAST
  const inHistory = activeId !== null && !inFuture

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label={t.nav.label}
        className="flex items-center justify-between gap-4 bg-linear-to-b from-bg via-bg/85 to-transparent px-gutter pt-3 pb-6"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            go('top')
          }}
          className="display min-h-11 content-center whitespace-nowrap text-step-0 text-ink"
          style={{ '--display-wdth': 120, '--display-wght': 600 } as React.CSSProperties}
        >
          {t.brand}
        </a>

        <ul className="hidden items-center lg:flex">
          <li>
            <button type="button" className="nav-control" aria-current={inHistory} onClick={() => go(FIRST)}>
              {t.nav.history}
            </button>
          </li>
          <li>
            <button
              ref={timelineButton}
              type="button"
              className="nav-control"
              aria-expanded={indexOpen}
              aria-controls={indexId}
              onClick={() => setIndexOpen((v) => !v)}
            >
              {t.nav.timeline}
            </button>
          </li>
          <li>
            <button type="button" className="nav-control" aria-current={inFuture} onClick={() => go(LAST)}>
              {t.nav.future}
            </button>
          </li>
          {controls}
        </ul>

        {/* Mobile and tablet: one button opens the chapter index and the controls. */}
        <button
          ref={menuButton}
          type="button"
          className="nav-control lg:hidden"
          aria-expanded={indexOpen}
          aria-controls={indexId}
          onClick={() => setIndexOpen((v) => !v)}
        >
          {indexOpen ? t.nav.closeMenu : t.nav.openMenu}
        </button>
      </nav>

      <div
        id={indexId}
        ref={panelRef}
        hidden={!indexOpen}
        className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-muted/30 bg-bg/95 px-gutter py-8 backdrop-blur-sm"
      >
        <ul className="-mx-3 mb-6 flex flex-wrap lg:hidden">{controls}</ul>
        <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((chapter) => (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => go(chapter.id)}
                aria-current={activeId === chapter.id ? 'location' : undefined}
                className="group grid w-full gap-1 py-3 text-left"
              >
                <span className="display text-step-2 uppercase text-ink group-hover:text-accent group-aria-[current=location]:text-accent">
                  {pick(chapter.title)}
                </span>
                <span className="tabular text-step--1 text-muted">{pick(chapter.period)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </header>
  )
}
