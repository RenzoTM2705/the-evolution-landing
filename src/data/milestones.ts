import type { EraId } from './eras'
import type { Localized } from '../i18n/types'

/**
 * Historical milestones. Every entry must exist in docs/HISTORY_RESEARCH.md
 * with a verified (✅) source. Phase 1 ships one milestone per chapter;
 * the full timeline arrives in Phase 3.
 */
export interface Milestone {
  id: string
  chapter: EraId
  year: string
  title: Localized
  text: Localized
  source: { label: string; url: string }
  /** Asset planned in docs/ASSET_SOURCES.md; not integrated yet. */
  image: { pendingAsset: string; alt: Localized }
}

export const MILESTONES: readonly Milestone[] = [
  {
    id: 'lovelace-notes',
    chapter: 'origin',
    year: '1843',
    title: { en: 'Ada Lovelace’s notes', es: 'Las notas de Ada Lovelace' },
    text: {
      en: 'Translating an article on Babbage’s Analytical Engine, Lovelace added notes that include a method for computing Bernoulli numbers with the machine, often described as the first published program.',
      es: 'Al traducir un artículo sobre la máquina analítica de Babbage, Lovelace añadió notas que incluyen un método para calcular números de Bernoulli con la máquina, a menudo descrito como el primer programa publicado.',
    },
    source: { label: 'MacTutor, University of St Andrews', url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Lovelace/' },
    image: {
      pendingAsset: 'Ada Lovelace portrait — A. E. Chalon (public domain)',
      alt: { en: 'Portrait of Ada Lovelace', es: 'Retrato de Ada Lovelace' },
    },
  },
  {
    id: 'eniac',
    chapter: 'machines',
    year: '1946',
    title: { en: 'ENIAC', es: 'ENIAC' },
    text: {
      en: 'A general-purpose electronic computer built with vacuum tubes was presented to the public, opening the electronic era of computing.',
      es: 'Se presentó al público un computador electrónico de propósito general construido con válvulas de vacío, que abrió la era electrónica de la computación.',
    },
    source: { label: 'Computer History Museum — Timeline 1946', url: 'https://www.computerhistory.org/timeline/1946/' },
    image: {
      pendingAsset: 'Two women operating ENIAC — U.S. Army (public domain)',
      alt: { en: 'Two programmers operating ENIAC', es: 'Dos programadoras operando el ENIAC' },
    },
  },
  {
    id: 'mother-of-all-demos',
    chapter: 'digital',
    year: '1968',
    title: { en: 'The Mother of All Demos', es: 'La madre de todas las demos' },
    text: {
      en: 'Douglas Engelbart and his team at SRI presented the oN-Line System in San Francisco, showing the mouse, hypertext and shared screens in a single live session.',
      es: 'Douglas Engelbart y su equipo del SRI presentaron el oN-Line System en San Francisco, con el ratón, el hipertexto y pantallas compartidas en una sola sesión en directo.',
    },
    source: { label: 'Computer History Museum — Timeline 1968', url: 'https://www.computerhistory.org/timeline/1968/' },
    image: {
      pendingAsset: 'The First Mouse, 1964 — Kazuhisa Otsubo (CC BY 2.0)',
      alt: { en: 'Prototype of the first computer mouse', es: 'Prototipo del primer ratón de computador' },
    },
  },
  {
    id: 'iphone',
    chapter: 'connected',
    year: '2007',
    title: { en: 'The iPhone', es: 'El iPhone' },
    text: {
      en: 'Apple introduced a phone built around a multi-touch screen, defining the shape of the modern smartphone.',
      es: 'Apple presentó un teléfono construido alrededor de una pantalla multitáctil, que definió la forma del smartphone moderno.',
    },
    source: { label: 'Apple Newsroom, 9 January 2007', url: 'https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/' },
    image: {
      pendingAsset: 'iPhone First Generation — Carl Berkeley (CC BY-SA 2.0)',
      alt: { en: 'First-generation iPhone', es: 'iPhone de primera generación' },
    },
  },
  {
    id: 'transformer',
    chapter: 'intelligence',
    year: '2017',
    title: { en: 'Attention Is All You Need', es: 'Attention Is All You Need' },
    text: {
      en: 'Researchers proposed the Transformer, a neural network architecture based on attention. It became the foundation of today’s language models.',
      es: 'Un equipo de investigación propuso el Transformer, una arquitectura de red neuronal basada en la atención. Se convirtió en la base de los modelos de lenguaje actuales.',
    },
    source: { label: 'arXiv:1706.03762', url: 'https://arxiv.org/abs/1706.03762' },
    image: {
      pendingAsset: 'Attention visualisation — original artwork (Phase 4)',
      alt: { en: 'Visualisation of attention between words', es: 'Visualización de la atención entre palabras' },
    },
  },
  {
    id: 'post-quantum',
    chapter: 'next',
    year: '2024',
    title: { en: 'Post-quantum cryptography', es: 'Criptografía post-cuántica' },
    text: {
      en: 'NIST released its first finalised standards for encryption designed to resist attacks from future quantum computers.',
      es: 'El NIST publicó sus primeros estándares definitivos de cifrado diseñados para resistir ataques de futuros computadores cuánticos.',
    },
    source: {
      label: 'NIST, August 2024',
      url: 'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards',
    },
    image: {
      pendingAsset: 'Monochrome composition — original artwork (Phase 3)',
      alt: { en: 'Abstract monochrome composition', es: 'Composición monocroma abstracta' },
    },
  },
]

export function milestonesFor(chapter: EraId): Milestone[] {
  return MILESTONES.filter((m) => m.chapter === chapter)
}
