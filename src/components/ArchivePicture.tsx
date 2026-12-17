import type { ArchiveImage } from '../data/images'
import { useLocale } from '../i18n/useLocale'

/** Responsive archive photograph (AVIF → WebP) with its credit. */
export function ArchivePicture({ image, sizes }: { image: ArchiveImage; sizes: string }) {
  const { t, pick } = useLocale()
  return (
    <figure className="grid gap-3">
      <picture>
        <source type="image/avif" srcSet={image.avif} sizes={sizes} />
        <source type="image/webp" srcSet={image.webp} sizes={sizes} />
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={pick(image.alt)}
          loading="lazy"
          decoding="async"
          // Reserve the box before the lazy image loads (no layout shift, stable scroll positions).
          style={{ maxWidth: `min(100%, ${image.width}px)`, aspectRatio: `${image.width} / ${image.height}` }}
          className="block h-auto max-h-[78svh] w-full object-contain"
        />
      </picture>
      <figcaption className="text-step--1 text-muted">
        {t.image}:{' '}
        <a
          href={image.credit.url}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-muted/60 underline-offset-4 hover:text-ink"
        >
          {pick(image.credit.author)}
        </a>
        , {image.credit.license === 'CC0' ? 'CC0' : pick({ en: 'public domain', es: 'dominio público' })}.
      </figcaption>
    </figure>
  )
}
