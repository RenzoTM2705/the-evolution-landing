import { gsap } from '../../animation/gsap'
import { AudioController } from '../../audio/AudioController'
import type { IntroParams } from '../../three/intro/IntroScene'

export interface IntroLayers {
  /** WebGL canvas (3D mode) or 2D static block (fallback mode). */
  stage: HTMLElement
  flash: HTMLElement
  timelapse: HTMLElement
  video: HTMLVideoElement | null
  /** Length of the video in seconds (read while preloading). */
  videoSeconds: number | null
  ending: HTMLElement
  /** Horizon line of the last frame, moved from the video's height to the hero's. */
  horizon: HTMLElement
  /** Called once the timelapse covers the screen: the stage behind it is no longer seen. */
  onStageHidden?: () => void
}

/** Length of the timelapse when the video's metadata is not known (or there is no video). */
const FALLBACK_TIMELAPSE_SECONDS = 6

/**
 * Master intro timeline (docs/INTRO_STORYBOARD.md §1). Built fresh for every
 * run so Replay never inherits state from a previous run.
 * `params` is null in fallback mode (no 3D scene).
 */
export function buildIntroTimeline(params: IntroParams | null, layers: IntroLayers, onComplete: () => void) {
  const tl = gsap.timeline({ onComplete })
  const { stage, flash, timelapse, video, videoSeconds, ending, horizon, onStageHidden } = layers
  const timelapseSeconds = video && videoSeconds ? videoSeconds : FALLBACK_TIMELAPSE_SECONDS

  gsap.set([flash, timelapse, ending], { autoAlpha: 0 })
  gsap.set(stage, { autoAlpha: 1 })

  let throughScreenAt: number

  if (params) {
    // 0 – 0.3 s: black. 0.3 – 2 s: the dark room appears.
    tl.call(() => AudioController.setLayer('room', 0.5, 1.5), [], 0.3)
    tl.to(params, { reveal: 1, duration: 1.7, ease: 'power2.inOut' }, 0.3)

    // 2 s: the TV switches on (click, hum, static).
    tl.call(
      () => {
        AudioController.click()
        AudioController.setLayer('hum', 0.35, 0.3)
        AudioController.setLayer('static', 0.35, 0.4)
      },
      [],
      2,
    )
    tl.to(params, { power: 1, duration: 0.6, ease: 'power2.out' }, 2)
    tl.to(params, { intensity: 1, duration: 0.5, ease: 'power1.out' }, 2.1)

    // 3.4 – 6.4 s: the camera approaches the screen.
    tl.call(() => AudioController.setLayer('static', 0.7, 2.5), [], 3.4)
    tl.to(params, { travel: 1, duration: 3, ease: 'expo.inOut' }, 3.4)
    throughScreenAt = 6.3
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
  // Stop drawing the room behind the video (it would keep the GPU busy for the whole timelapse).
  if (onStageHidden) tl.call(onStageHidden, [], t0 + 0.8)

  // The video ends on a horizon of light at mid-height. The last frame dissolves into the
  // same line drawn in HTML, which then settles at the hero's horizon (top 78%).
  const t1 = t0 + 0.25 + timelapseSeconds - 0.35
  gsap.set(horizon, { top: '50%' })
  tl.to(ending, { autoAlpha: 1, duration: 0.35, ease: 'power1.in' }, t1)
  tl.call(() => AudioController.silenceLayers(1.2), [], t1)
  tl.to(horizon, { top: '78%', duration: 1.4, ease: 'expo.inOut' }, t1 + 0.45)
  tl.to({}, { duration: 0.2 }, t1 + 1.85)

  return tl
}
