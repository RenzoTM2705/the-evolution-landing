import { ArchiveFigure } from '../../components/ArchiveFigure'
import { ChapterHeading } from '../../components/ChapterHeading'
import type { Chapter } from '../../data/chapters'
import { ERAS } from '../../data/eras'
import { milestonesFor } from '../../data/milestones'
import { useLocale } from '../../i18n/useLocale'

/**
 * Common chapter template (Phase 1 skeleton). Chapter-specific compositions and
 * orchestrated moments are added in Phases 3–4 (docs/ANIMATION_PLAN.md §4).
 */
export function ChapterSection({ chapter }: { chapter: Chapter }) {
  const { pick } = useLocale()
  const era = ERAS[chapter.id]
  const headingId = `${chapter.id}-title`

  return (
    <section
      id={chapter.id}
      data-chapter
      data-era={chapter.id}
      tabIndex={-1}
      aria-labelledby={headingId}
      className="grid min-h-[100svh] grid-cols-[minmax(0,1fr)] content-start gap-16 px-gutter py-28 outline-none md:gap-24 md:py-36 lg:pl-[calc(var(--spacing-gutter)+5rem)]"
      style={
        {
          '--display-wdth': era.display.wdth,
          '--display-wght': era.display.wght,
        } as React.CSSProperties
      }
    >
      <ChapterHeading chapter={chapter} headingId={headingId} />

      <p className="measure text-step-1 leading-relaxed text-ink md:ml-[25%]">{pick(chapter.intro)}</p>

      <div className="grid gap-20">
        {milestonesFor(chapter.id).map((m) => (
          <ArchiveFigure key={m.id} milestone={m} />
        ))}
      </div>
    </section>
  )
}
