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
    replay: 'Replay intro',
    language: 'Language',
    switchTo: 'Ver en español',
    openMenu: 'Menu',
    closeMenu: 'Close',
  },
  intro: {
    label: 'Intro',
    skip: 'Skip intro',
    loading: 'Preparing the experience',
    placeholderTitle: 'Timelapse placeholder',
    placeholderText:
      'The final video is not in the project yet. It will show the evolution from the abacus to artificial intelligence.',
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
  credits: '3D television: “Television 01” by Gabriel Radić. Wall texture: “Clay Plaster” by Amal Kumar. Both from Poly Haven, CC0. Intro sounds are synthesised in the browser. Further credits will be listed as assets are added.',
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
    replay: 'Repetir intro',
    language: 'Idioma',
    switchTo: 'View in English',
    openMenu: 'Menú',
    closeMenu: 'Cerrar',
  },
  intro: {
    label: 'Introducción',
    skip: 'Saltar intro',
    loading: 'Preparando la experiencia',
    placeholderTitle: 'Marcador del timelapse',
    placeholderText:
      'El video definitivo aún no está en el proyecto. Mostrará la evolución desde el ábaco hasta la inteligencia artificial.',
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
  credits: 'Televisor 3D: «Television 01» de Gabriel Radić. Textura de pared: «Clay Plaster» de Amal Kumar. Ambos de Poly Haven, CC0. Los sonidos de la intro se sintetizan en el navegador. Se añadirán más créditos a medida que se integren recursos.',
  announceChapter: (title: string) => `Capítulo: ${title}`,
}

export const DICTIONARIES: Record<Locale, Dictionary> = { en, es }
