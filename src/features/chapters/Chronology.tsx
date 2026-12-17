import { SourceLinks } from '../../components/SourceLinks'
import type { Milestone } from '../../data/milestones'
import { useLocale } from '../../i18n/useLocale'

/**
 * Consecutive minor milestones as an ordered timeline: year in the left
 * column, event on the right. It is a real chronological sequence, so an
 * ordered list carries the structure.
 */
export function Chronology({ milestones, label }: { milestones: Milestone[]; label: string }) {
  const { pick } = useLocale()
  return (
    <ol aria-label={label} className="grid gap-10 md:ml-[calc(100%/12)] md:gap-12">
      {milestones.map((m) => (
        <li
          key={m.id}
          data-entry
          className="grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-[minmax(10rem,14rem)_minmax(0,34em)] md:gap-x-10"
        >
          <p aria-hidden="true" className="tabular text-step-1 text-accent md:pt-0.5">{pick(m.year)}</p>
          <div className="grid gap-2">
            <h3 className="text-step-1 leading-snug text-ink">
              <span className="sr-only">{pick(m.year)}. </span>
              {pick(m.title)}
            </h3>
            <p className="text-muted">{pick(m.text)}</p>
            <SourceLinks sources={m.sources} />
          </div>
        </li>
      ))}
    </ol>
  )
}
