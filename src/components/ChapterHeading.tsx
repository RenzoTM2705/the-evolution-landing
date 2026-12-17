import { CHAPTERS, type Chapter } from '../data/chapters'
import { ERAS } from '../data/eras'
import { useLocale } from '../i18n/useLocale'

interface Props {
  chapter: Chapter
  headingId: string
}

/**
 * Chapter title. The sequence number and period are real information
 * (chapters are chronological), set in the reading face below the display title.
 *
 * The title's width/weight axes are scrubbed from the previous era to this one
 * (chapterMotion.ts), which changes its size and line breaks. Two invisible
 * copies set at the start and end axes reserve the larger of both boxes, so the
 * animation never pushes the content below (no layout shift while scrolling).
 */
export function ChapterHeading({ chapter, headingId }: Props) {
  const { t, pick } = useLocale()
  const index = CHAPTERS.findIndex((c) => c.id === chapter.id)
  // The first chapter starts from the hero's monochrome era.
  const from = ERAS[index > 0 ? CHAPTERS[index - 1]!.id : 'next'].display
  const to = ERAS[chapter.id].display
  const title = pick(chapter.title)
  const axes = (a: { wdth: number; wght: number }) => ({ '--display-wdth': a.wdth, '--display-wght': a.wght }) as React.CSSProperties

  return (
    <header className="grid gap-6">
      <h2 id={headingId} className="grid uppercase text-ink">
        <span aria-hidden="true" className="display display-fit invisible [grid-area:1/1]" style={axes(from)}>
          {title}
        </span>
        <span aria-hidden="true" className="display display-fit invisible [grid-area:1/1]" style={axes(to)}>
          {title}
        </span>
        <span className="display display-fit [grid-area:1/1]">{title}</span>
      </h2>
      <p className="tabular text-step-1 text-muted">
        <span className="sr-only">
          {t.chapter} {chapter.number}.{' '}
        </span>
        <span aria-hidden="true">{String(chapter.number).padStart(2, '0')}</span>
        <span aria-hidden="true" className="mx-3 inline-block h-px w-10 translate-y-[-0.3em] bg-current align-middle" />
        {pick(chapter.period)}
      </p>
    </header>
  )
}
