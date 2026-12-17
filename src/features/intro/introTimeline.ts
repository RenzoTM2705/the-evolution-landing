import { gsap } from '../../animation/gsap'
import { AudioController } from '../../audio/AudioController'
import type { IntroParams } from '../../three/intro/IntroScene'

export interface IntroLayers {
  /** WebGL canvas (3D mode) or 2D static block (fallback mode). */
  stage: HTMLElement
  flash: HTMLElement
  timelapse: HTMLElement
  video: HTMLVideoElement | null
  ending: HTMLElement
}

/** Duration of the timelapse segment (docs/INTRO_STORYBOARD.md §4). */
const TIMELAPSE_SECONDS = 6

/**
 * Master intro timeline (docs/INTRO_STORYBOARD.md §1). Built fresh for every
 * run so Replay never inherits state from a previous run.
 * `params` is null in fallback mode (no 3D scene).
 */
export function buildIntroTimeline(params: IntroParams | null, layers: IntroLayers, onComplete: () => void) {
  const tl = gsap.timeline({ onComplete })
  const { stage, flash, timelapse, video, ending } = layers

  gsap.set([flash, timelapse, ending], { autoAlpha: 0 })
  gsap.set(stage, { autoAlpha: 1 })

  let throughScreenAt: number

  if (params) {
    // 0 – 1.2 s: black. 1.2 – 4 s: the dark room appears.
    tl.call(() => AudioController.setLayer('room', 0.5, 2), [], 1.2)
    tl.to(params, { reveal: 1, duration: 2.8, ease: 'power2.inOut' }, 1.2)

    // 4 s: the TV switches on (click, hum, static).
    tl.call(
      () => {
        AudioController.click()
        AudioController.setLayer('hum', 0.35, 0.3)
        AudioController.setLayer('static', 0.35, 0.4)
      },
      [],
      4,
    )
    tl.to(params, { power: 1, duration: 0.7, ease: 'power2.out' }, 4)
    tl.to(params, { intensity: 1, duration: 0.6, ease: 'power1.out' }, 4.1)

    // 6.4 – 10 s: the camera approaches the screen.
    tl.call(() => AudioController.setLayer('static', 0.7, 3), [], 6.5)
    tl.to(params, { travel: 1, duration: 3.6, ease: 'expo.inOut' }, 6.4)
    throughScreenAt = 9.9
  } else {
    // Fallback: static fills a centred "screen", then expands.
    gsap.set(stage, { autoAlpha: 0, scale: 0.6 })
    tl.call(
      () => {
        AudioController.click()
        AudioController.setLayer('static', 0.5, 0.4)
      },
      [],
      0.8,
    )
    tl.to(stage, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, 0.8)
    tl.to(stage, { scale: 1.15, duration: 2.6, ease: 'expo.inOut' }, 1)
    throughScreenAt = 3.5
  }

  // Through the screen: flash, whoosh, the static resolves into the timelapse.
  const t0 = throughScreenAt
  tl.call(() => AudioController.whoosh(0.7), [], t0)
  tl.to(flash, { autoAlpha: 1, duration: 0.25, ease: 'power2.in' }, t0)
  tl.set(stage, { autoAlpha: 0 }, t0 + 0.25)
  tl.set(timelapse, { autoAlpha: 1 }, t0 + 0.25)
  tl.call(
    () => {
      AudioController.setLayer('hum', 0, 0.3)
      AudioController.setLayer('static', 0, 0.5)
      if (video) {
        video.currentTime = 0
        void video.play().catch(() => undefined)
      }
    },
    [],
    t0 + 0.25,
  )
  tl.to(flash, { autoAlpha: 0, duration: 0.45, ease: 'power2.out' }, t0 + 0.3)

  // Timelapse, then the last frame: black with a horizon of light (the hero's background).
  const t1 = t0 + 0.7 + TIMELAPSE_SECONDS
  tl.to(ending, { autoAlpha: 1, duration: 0.8, ease: 'power1.inOut' }, t1)
  tl.call(() => AudioController.silenceLayers(1.2), [], t1)
  tl.to({}, { duration: 0.4 }, t1 + 0.8)

  return tl
}
