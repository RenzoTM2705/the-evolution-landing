import type { Locale } from './types'

const en = {
  skipToContent: 'Skip to content',
  nav: {
    label: 'Main',
    history: 'History',
    timeline: 'Timeline',
    future: 'Future',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    soundHint: 'Audio arrives with the intro (phase 2)',
    replay: 'Replay intro',
    replayHint: 'Available once the intro is built (phase 2)',
    language: 'Language',
    switchTo: 'Ver en español',
    openMenu: 'Menu',
    closeMenu: 'Close',
  },
  hero: {
    subtitle: 'From the first calculation to artificial intelligence.',
    scroll: 'Scroll to begin',
  },
  rail: {
    label: 'Chapters',
    goTo: 'Go to chapter',
  },
  chapter: 'Chapter',
  source: 'Source',
  imagePending: 'Image pending',
  closing: 'The evolution never ends.',
  credits: 'Image and sound credits will be listed here once assets are integrated.',
  announceChapter: (title: string) => `Chapter: ${title}`,
}

export type Dictionary = typeof en

const es: Dictionary = {
  skipToContent: 'Saltar al contenido',
  nav: {
    label: 'Principal',
    history: 'Historia',
    timeline: 'Cronología',
    future: 'Futuro',
    soundOn: 'Sonido activado',
    soundOff: 'Sonido desactivado',
    soundHint: 'El audio llega con la intro (fase 2)',
    replay: 'Repetir intro',
    replayHint: 'Disponible cuando la intro esté construida (fase 2)',
    language: 'Idioma',
    switchTo: 'View in English',
    openMenu: 'Menú',
    closeMenu: 'Cerrar',
  },
  hero: {
    subtitle: 'Del primer cálculo a la inteligencia artificial.',
    scroll: 'Desplázate para empezar',
  },
  rail: {
    label: 'Capítulos',
    goTo: 'Ir al capítulo',
  },
  chapter: 'Capítulo',
  source: 'Fuente',
  imagePending: 'Imagen pendiente',
  closing: 'La evolución nunca termina.',
  credits: 'Los créditos de imágenes y sonido aparecerán aquí cuando se integren los recursos.',
  announceChapter: (title: string) => `Capítulo: ${title}`,
}

export const DICTIONARIES: Record<Locale, Dictionary> = { en, es }
