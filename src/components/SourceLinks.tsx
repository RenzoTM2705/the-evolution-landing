import type { Milestone } from '../data/milestones'
import { useLocale } from '../i18n/useLocale'

/** The verifiable sources of a milestone, as external links. */
export function SourceLinks({ sources }: { sources: Milestone['sources'] }) {
  const { t, pick } = useLocale()
  return (
    <p className="text-step--1 text-muted">
      {sources.length > 1 ? t.sources : t.source}:{' '}
      {sources.map((source, i) => (
        <span key={source.url}>
          {i > 0 && '; '}
          <a
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="text-ink underline decoration-muted underline-offset-4 hover:decoration-accent"
          >
            {pick(source.label)}
          </a>
        </span>
      ))}
    </p>
  )
}
