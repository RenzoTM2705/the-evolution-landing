import type { Localized } from '../i18n/types'

/**
 * Archive images (docs/ASSET_SOURCES.md §3). Only public-domain and CC0 files
 * are integrated, so no attribution or share-alike terms apply; credits are
 * still shown out of respect for the sources.
 *
 * Files live in src/assets/chapters/<era>/<name>-<width>.{avif,webp}.
 * The width in the file name is the real pixel width (used in srcset).
 */
const files = import.meta.glob('../assets/chapters/*/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export interface ArchiveImage {
  avif: string
  webp: string
  /** Largest WebP: fallback src. */
  src: string
  width: number
  height: number
  /** Short name, used in the credits list. */
  title: Localized
  alt: Localized
  credit: { author: Localized; license: 'Public domain' | 'CC0'; url: string }
}

function srcset(name: string, ext: 'avif' | 'webp') {
  return Object.entries(files)
    .map(([path, url]) => {
      const match = path.match(new RegExp(`/${name}-(\\d+)\\.${ext}$`))
      return match ? { url, w: Number(match[1]) } : null
    })
    .filter((x): x is { url: string; w: number } => x !== null)
    .sort((a, b) => a.w - b.w)
}

function image(
  name: string,
  ratio: number,
  title: Localized,
  alt: Localized,
  credit: ArchiveImage['credit'],
): ArchiveImage {
  const avif = srcset(name, 'avif')
  const webp = srcset(name, 'webp')
  const largest = webp.at(-1)
  if (!largest || avif.length === 0) throw new Error(`Missing image files for ${name}`)
  return {
    avif: avif.map((f) => `${f.url} ${f.w}w`).join(', '),
    webp: webp.map((f) => `${f.url} ${f.w}w`).join(', '),
    src: largest.url,
    width: largest.w,
    height: Math.round(largest.w / ratio),
    title,
    alt,
    credit,
  }
}

export const IMAGES = {
  ybc7289: image(
    'ybc7289',
    1,
    { en: 'Tablet YBC 7289', es: 'Tablilla YBC 7289' },
    {
      en: 'Babylonian clay tablet YBC 7289, inscribed with a square, its two diagonals and cuneiform numbers',
      es: 'Tablilla babilónica de arcilla YBC 7289, con un cuadrado, sus dos diagonales y números cuneiformes',
    },
    {
      author: { en: 'A. Urcia, Yale Peabody Museum of Natural History', es: 'A. Urcia, Museo Peabody de Historia Natural de Yale' },
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-REV.jpg',
    },
  ),
  leibniz: image(
    'leibniz',
    600 / 440,
    { en: 'Leibniz’s calculating machine', es: 'Máquina de calcular de Leibniz' },
    {
      en: 'Engraving of Leibniz’s calculating machine above a geometric drawing of its mechanism',
      es: 'Grabado de la máquina de calcular de Leibniz sobre un dibujo geométrico de su mecanismo',
    },
    {
      author: { en: 'Hermann Julius Meyer', es: 'Hermann Julius Meyer' },
      license: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:Leibniz_Stepped_Reckoner_drawing.png',
    },
  ),
  analyticalEngine: image(
    'analytical-engine',
    1280 / 853,
    { en: 'Analytical Engine trial model', es: 'Modelo de prueba de la máquina analítica' },
    {
      en: 'Trial model of Babbage’s Analytical Engine: brass columns and gears on a wooden base, at the Science Museum, London',
      es: 'Modelo de prueba de la máquina analítica de Babbage: columnas y engranajes de latón sobre una base de madera, en el Museo de la Ciencia de Londres',
    },
    {
      author: { en: 'Daderot', es: 'Daderot' },
      license: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Analytical_engine_trial_model,_Charles_Babbage,_1834-1871_-_Science_Museum,_London_-_DSC05565.jpg',
    },
  ),
  lovelace: image(
    'lovelace',
    1114 / 1600,
    { en: 'Portrait of Ada Lovelace', es: 'Retrato de Ada Lovelace' },
    { en: 'Portrait of Ada Lovelace by Alfred Edward Chalon', es: 'Retrato de Ada Lovelace por Alfred Edward Chalon' },
    {
      author: { en: 'Alfred Edward Chalon', es: 'Alfred Edward Chalon' },
      license: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg',
    },
  ),
  eniac: image(
    'eniac',
    640 / 422,
    { en: 'ENIAC', es: 'ENIAC' },
    {
      en: 'Two women operating ENIAC’s control panels in a room filled with its cabinets',
      es: 'Dos mujeres operando los paneles de control del ENIAC en una sala ocupada por sus armarios',
    },
    {
      author: { en: 'U.S. Army', es: 'Ejército de EE. UU.' },
      license: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC.gif',
    },
  ),
  perceptron: image(
    'perceptron',
    1166 / 945,
    { en: 'Mark I Perceptron', es: 'Mark I Perceptron' },
    {
      en: 'Labelled photograph of the Mark I Perceptron from its operator’s manual: camera, sensory unit monitor, association units and response panel',
      es: 'Fotografía rotulada del Mark I Perceptron en su manual de operación: cámara, monitor de la unidad sensorial, unidades de asociación y panel de respuesta',
    },
    {
      author: { en: 'J. C. Hay, A. E. Murray', es: 'J. C. Hay, A. E. Murray' },
      license: 'Public domain',
      url: 'https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron,_Figure_2_of_operator%27s_manual.png',
    },
  ),
} satisfies Record<string, ArchiveImage>

export type ImageKey = keyof typeof IMAGES
