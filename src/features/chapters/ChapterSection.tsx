import { ChapterHeading } from '../../components/ChapterHeading'
import type { Chapter } from '../../data/chapters'
import { ERAS } from '../../data/eras'
import { milestonesFor, type Milestone } from '../../data/milestones'
import { useLocale } from '../../i18n/useLocale'
import { Chronology } from './Chronology'
import { Exhibit } from './Exhibit'
import { HorizontalChronology } from './HorizontalChronology'
import { ChapterMoment } from './moments/ChapterMoment'

type Segment = { kind: 'exhibit'; milestone: Milestone; flip: boolean } | { kind: 'chronology'; milestones: Milestone[] }

/** Featured milestones become exhibits; the ones between them are grouped into timelines. */
function segment(milestones: Milestone[]): Segment[] {
  const out: Segment[] = []
  let exhibits = 0
  for (const m of milestones) {
    const last = out.at(-1)
    if (m.featured) out.push({ kind: 'exhibit', milestone: m, flip: exhibits++ % 2 === 1 })
    else if (last?.kind === 'chronology') last.milestones.push(m)
    else out.push({ kind: 'chronology', milestones: [m] })
  }
  return out
}

/**
 * Chapter: title, introduction and its chronology, in order. Orchestrated
 * moments per chapter arrive in Phase 4 (docs/ANIMATION_PLAN.md §4).
 */
export function ChapterSection({ chapter }: { chapter: Chapter }) {
  const { t, pick } = useLocale()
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

      <ChapterMoment chapter={chapter.id} />

      <div className="grid gap-24 md:gap-32">
        {segment(milestonesFor(chapter.id)).map((seg, i) =>
          seg.kind === 'exhibit' ? (
            <Exhibit key={seg.milestone.id} milestone={seg.milestone} flip={seg.flip} />
          ) : chapter.id === 'origin' && i === 1 ? (
            <HorizontalChronology key={seg.milestones[0]!.id} milestones={seg.milestones} label={t.chronology(pick(chapter.title))} />
          ) : (
            <Chronology key={seg.milestones[0]!.id} milestones={seg.milestones} label={t.chronology(pick(chapter.title))} />
          ),
        )}
      </div>
    </section>
  )
}
