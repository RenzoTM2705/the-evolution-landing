import type { Milestone } from '../data/milestones'
import { useLocale } from '../i18n/useLocale'

/**
 * A milestone presented as an exhibit: image, year, title, text and source.
 * Images are not integrated yet (docs/ASSET_SOURCES.md): the slot is an
 * explicitly identified placeholder naming the planned asset.
 */
export function ArchiveFigure({ milestone }: { milestone: Milestone }) {
  const { t, pick } = useLocale()

  return (
    <article className="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-12 md:items-end">
      <figure className="md:col-span-7">
        <div
          role="img"
          aria-label={`${t.imagePending}: ${pick(milestone.image.alt)}`}
          className="image-pending flex aspect-[4/3] items-end border border-dashed border-muted/60 p-5"
        >
          <p className="text-step--1 text-muted">
            {t.imagePending}: {milestone.image.pendingAsset}
          </p>
        </div>
      </figure>

      <div className="grid gap-4 md:col-span-5">
        <p className="display tabular text-step-5 text-accent" aria-hidden="true">
          {milestone.year}
        </p>
        <h3 className="text-step-2 leading-tight text-ink">
          <span className="sr-only">{milestone.year}. </span>
          {pick(milestone.title)}
        </h3>
        <p className="measure text-muted">{pick(milestone.text)}</p>
        <p className="text-step--1 text-muted">
          {t.source}:{' '}
          <a
            href={milestone.source.url}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-muted underline-offset-4 hover:decoration-accent"
          >
            {milestone.source.label}
          </a>
        </p>
      </div>
    </article>
  )
}
