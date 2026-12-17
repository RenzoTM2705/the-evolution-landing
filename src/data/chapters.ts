import type { EraId } from './eras'
import type { Localized } from '../i18n/types'

/**
 * Chapter structure. Every visible text follows the selected language
 * (no mixing). Periods come from docs/HISTORY_RESEARCH.md.
 */
export interface Chapter {
  id: EraId
  /** Sequence number: chapters are a real chronological sequence. */
  number: number
  title: Localized
  period: Localized
  intro: Localized
}

export const CHAPTERS: readonly Chapter[] = [
  {
    id: 'origin',
    number: 1,
    title: { en: 'The Origin', es: 'El origen' },
    period: { en: 'Antiquity – 1936', es: 'Antigüedad – 1936' },
    intro: {
      en: 'Before machines, there were symbols and tools: a place-value system in base 60, the abacus, the zero. Then came gears that could add, cards that could instruct a loom, and an engine that was designed to be programmed.',
      es: 'Antes de las máquinas hubo símbolos y herramientas: un sistema posicional en base 60, el ábaco, el cero. Después llegaron engranajes que sumaban, tarjetas que daban instrucciones a un telar y una máquina diseñada para ser programada.',
    },
  },
  {
    id: 'machines',
    number: 2,
    title: { en: 'The Machines', es: 'Las máquinas' },
    period: { en: '1941 – 1971', es: '1941 – 1971' },
    intro: {
      en: 'Relays gave way to vacuum tubes, tubes to transistors, transistors to integrated circuits. In thirty years the computer went from filling a room to fitting its processor on a single chip.',
      es: 'Los relés dieron paso a las válvulas, las válvulas a los transistores y los transistores a los circuitos integrados. En treinta años, el computador pasó de ocupar una sala a tener su procesador en un solo chip.',
    },
  },
  {
    id: 'digital',
    number: 3,
    title: { en: 'The Digital Revolution', es: 'La revolución digital' },
    period: { en: '1968 – 1993', es: '1968 – 1993' },
    intro: {
      en: 'The mouse, windows and networks left the laboratory. Computers reached desks, homes and schools, and a proposal written at CERN turned the internet into a web anyone could browse.',
      es: 'El ratón, las ventanas y las redes salieron del laboratorio. Los computadores llegaron a oficinas, hogares y escuelas, y una propuesta escrita en el CERN convirtió Internet en una web que cualquiera podía recorrer.',
    },
  },
  {
    id: 'connected',
    number: 4,
    title: { en: 'The Connected World', es: 'El mundo conectado' },
    period: { en: '1973 – 2020', es: '1973 – 2020' },
    intro: {
      en: 'The phone left the wall, then became a computer. Wireless networks, social platforms and the cloud made being connected the default state of everyday life.',
      es: 'El teléfono se separó de la pared y después se convirtió en un computador. Las redes inalámbricas, las plataformas sociales y la nube hicieron de la conexión el estado normal de la vida cotidiana.',
    },
  },
  {
    id: 'intelligence',
    number: 5,
    title: { en: 'The Intelligence Era', es: 'La era de la inteligencia' },
    period: { en: '1943 – 2024', es: '1943 – 2024' },
    intro: {
      en: 'The idea of a machine that learns is as old as the electronic computer. It took decades of research, data and computing power for neural networks to see, translate, play and write.',
      es: 'La idea de una máquina que aprende es tan antigua como el computador electrónico. Hicieron falta décadas de investigación, datos y potencia de cálculo para que las redes neuronales vieran, tradujeran, jugaran y escribieran.',
    },
  },
  {
    id: 'next',
    number: 6,
    title: { en: 'What Comes Next?', es: '¿Qué viene después?' },
    period: { en: '2019 →', es: '2019 →' },
    intro: {
      en: 'Quantum processors, new forms of encryption, interfaces we have not yet imagined. The questions are open, and so is the story.',
      es: 'Procesadores cuánticos, nuevas formas de cifrado, interfaces que aún no imaginamos. Las preguntas siguen abiertas, igual que la historia.',
    },
  },
] as const
