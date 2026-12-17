import { ERAS } from '../../data/eras'
import { IMAGES } from '../../data/images'
import { useLocale } from '../../i18n/useLocale'

/**
 * Closing statement. Not a conventional footer: the horizon of light returns,
 * linking the end of the story with the end of the intro.
 * The brand line stays in English; Spanish readers also get the translation.
 */
export function Closing() {
  const { t, locale, pick } = useLocale()
  const { wdth, wght } = ERAS.next.display

  return (
    <footer className="relative grid min-h-[90svh] content-center gap-16 overflow-hidden px-gutter py-24">
      <div className="grid justify-items-center gap-6 text-center">
        <p
          lang="en"
          className="display display-fit uppercase text-ink"
          style={{ '--display-wdth': wdth, '--display-wght': wght } as React.CSSProperties}
        >
          The evolution never ends.
        </p>
        {locale !== 'en' && <p className="text-step-1 text-muted">{t.closing}</p>}
      </div>
      <div aria-hidden="true" className="h-px w-full bg-ink/60 shadow-[0_0_60px_12px] shadow-ink/10" />
      <section aria-labelledby="credits-title" className="measure mx-auto grid gap-4 text-center text-step--1 text-muted">
        <h2 id="credits-title" className="text-step-0 text-ink">
          {t.creditsTitle}
        </h2>
        <p>{t.credits}</p>
        <ul className="grid gap-1">
          {Object.values(IMAGES).map((img) => (
            <li key={img.credit.url}>
              <a href={img.credit.url} target="_blank" rel="noreferrer" className="underline decoration-muted/60 underline-offset-4 hover:text-ink">
                {pick(img.title)}
              </a>
              , {img.credit.author}
            </li>
          ))}
        </ul>
      </section>
    </footer>
  )
}
