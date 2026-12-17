/**
 * Intro state machine (docs/TECHNICAL_ARCHITECTURE.md §4).
 * Pure reducer: no side effects, easy to reason about and test.
 */

/** sessionStorage flag: the intro already played in this session. */
export const INTRO_PLAYED_KEY = 'evolution:intro-played'

export type IntroState = 'PRELOADING' | 'INTRO_PLAYING' | 'INTRO_COMPLETED' | 'MAIN_EXPERIENCE'

export type IntroEvent =
  | { type: 'ASSETS_READY' }
  | { type: 'ASSETS_TIMEOUT' }
  | { type: 'SKIP' }
  | { type: 'SEQUENCE_END' }
  | { type: 'HERO_READY' }
  | { type: 'REPLAY' }
  | { type: 'FATAL_ERROR' }
  | { type: 'WATCHDOG' }

export interface IntroModel {
  state: IntroState
  /** Increments on every run so the intro scene and timeline are rebuilt from scratch. */
  run: number
  /** True when the run must use the 2D fallback (no WebGL, assets failed or timed out). */
  fallback: boolean
  /** True when the intro was skipped: the hero appears without its entrance animation. */
  skipped: boolean
}

export function initialIntroModel(alreadyPlayed: boolean, reducedMotion: boolean): IntroModel {
  return {
    state: alreadyPlayed || reducedMotion ? 'MAIN_EXPERIENCE' : 'PRELOADING',
    run: 0,
    fallback: false,
    skipped: alreadyPlayed || reducedMotion,
  }
}

export function introReducer(model: IntroModel, event: IntroEvent): IntroModel {
  switch (event.type) {
    case 'ASSETS_READY':
      return model.state === 'PRELOADING' ? { ...model, state: 'INTRO_PLAYING' } : model
    case 'ASSETS_TIMEOUT':
      return model.state === 'PRELOADING' ? { ...model, state: 'INTRO_PLAYING', fallback: true } : model
    case 'FATAL_ERROR':
      // A failure inside the 3D scene or the video never blocks the visitor.
      return model.state === 'INTRO_PLAYING' || model.state === 'PRELOADING'
        ? { ...model, state: 'INTRO_COMPLETED', skipped: true }
        : model
    case 'SKIP':
      return model.state === 'INTRO_PLAYING' || model.state === 'PRELOADING'
        ? { ...model, state: 'INTRO_COMPLETED', skipped: true }
        : model
    case 'SEQUENCE_END':
      return model.state === 'INTRO_PLAYING' ? { ...model, state: 'INTRO_COMPLETED', skipped: false } : model
    case 'HERO_READY':
      return model.state === 'INTRO_COMPLETED' ? { ...model, state: 'MAIN_EXPERIENCE' } : model
    case 'WATCHDOG':
      return model.state === 'MAIN_EXPERIENCE' ? model : { ...model, state: 'MAIN_EXPERIENCE', skipped: true }
    case 'REPLAY':
      return model.state === 'MAIN_EXPERIENCE'
        ? { state: 'PRELOADING', run: model.run + 1, fallback: false, skipped: false }
        : model
  }
}

/** True while the main content must not be interactive. */
export function isIntroActive(state: IntroState): boolean {
  return state !== 'MAIN_EXPERIENCE'
}
