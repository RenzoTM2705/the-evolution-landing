import { ArchivePicture } from '../../components/ArchivePicture'
import { SourceLinks } from '../../components/SourceLinks'
import { IMAGES } from '../../data/images'
import type { Milestone } from '../../data/milestones'
import { useLocale } from '../../i18n/useLocale'

/**
 * A featured milestone. With an archive image, the photograph leads; without
 * one, the year itself becomes the image, set in the era's display axes.
 * `flip` alternates the composition so consecutive exhibits do not repeat.
 */
export function Exhibit({ milestone, flip }: { milestone: Milestone; flip: boolean }) {
  const { pick } = useLocale()
  const image = milestone.image ? IMAGES[milestone.image] : null
  const year = pick(milestone.year)

  return (
    <article
      data-exhibit
      className="grid grid-cols-[minmax(0,1fr)] items-end gap-8 md:grid-cols-12 md:gap-x-10"
      aria-labelledby={`${milestone.id}-title`}
    >
      <div className={`md:col-span-7 ${flip ? 'md:order-2 md:col-start-6' : ''}`}>
        {image ? (
          <ArchivePicture image={image} sizes="(min-width: 768px) 55vw, 100vw" />
        ) : (
          <p aria-hidden="true" data-exhibit-year className="display tabular leading-[0.85] text-accent [font-size:clamp(4.5rem,17vw,15rem)]">
            {year}
          </p>
        )}
      </div>

      <div className={`grid gap-4 md:col-span-5 ${flip ? 'md:order-1 md:col-start-1' : ''}`}>
        {image && (
          <p aria-hidden="true" className="display tabular text-step-4 text-accent">
            {year}
          </p>
        )}
        <h3 id={`${milestone.id}-title`} className="text-step-2 leading-tight text-ink">
          <span className="sr-only">{year}. </span>
          {pick(milestone.title)}
        </h3>
        <p className="measure text-muted">{pick(milestone.text)}</p>
        <SourceLinks sources={milestone.sources} />
      </div>
    </article>
  )
}
