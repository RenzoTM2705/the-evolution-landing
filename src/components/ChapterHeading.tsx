import type { Chapter } from '../data/chapters'
import { useLocale } from '../i18n/useLocale'

interface Props {
  chapter: Chapter
  headingId: string
}

/**
 * Chapter title. The sequence number and period are real information
 * (chapters are chronological), set in the reading face below the display title.
 */
export function ChapterHeading({ chapter, headingId }: Props) {
  const { t, pick } = useLocale()
  return (
    <header className="grid gap-6">
      <h2 id={headingId} className="display display-fit uppercase text-ink">
        {pick(chapter.title)}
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
