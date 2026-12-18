import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../animation/gsap'
import { useIntro } from '../../app/providers/introContext'
import { useSound } from '../../app/providers/soundContext'
import { AudioController } from '../../audio/AudioController'
import { ToggleButton } from '../../components/ToggleButton'
import { useLocale } from '../../i18n/useLocale'
import { loadIntroAssets, type IntroAssets } from '../../three/intro/assets'
import { IntroScene } from '../../three/intro/IntroScene'
import { detectQuality } from '../../three/utils/capabilities'
import { buildIntroTimeline } from './introTimeline'
import { StaticNoise } from './StaticNoise'

/** The intro starts in fallback mode if critical assets take longer than this. */
const PRELOAD_TIMEOUT_MS = 8000

/**
 * Cinematic intro: preloader → dark room → interference → camera approach →
 * timelapse → hero (docs/INTRO_STORYBOARD.md). Mounted once per run
 * (`key={run}`), so Replay always starts from a clean scene and timeline.
 */
export function IntroSequence() {
  const { state, fallback, skipped, dispatch } = useIntro()
  const { t } = useLocale()
  const sound = useSound()

  const [progress, setProgress] = useState(0)
  const [assets, setAssets] = useState<IntroAssets | null>(null)
  const [quality] = useState(detectQuality)

  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fallbackRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const timelapseRef = useRef<HTMLDivElement>(null)
  const horizonRef = useRef<HTMLDivElement>(null)
  const videoSlotRef = useRef<HTMLDivElement>(null)
  const endingRef = useRef<HTMLDivElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)

  const use3D = !fallback && quality !== 'none'

  // 1. Preload critical assets (with timeout → fallback mode).
  useEffect(() => {
    if (state !== 'PRELOADING') return
    let cancelled = false
    const timeout = window.setTimeout(() => {
      if (!cancelled) dispatch({ type: 'ASSETS_TIMEOUT' })
    }, PRELOAD_TIMEOUT_MS)

    loadIntroAssets((ratio) => !cancelled && setProgress(ratio))
      .then((loaded) => {
        if (cancelled) return
        setAssets(loaded)
        window.clearTimeout(timeout)
        dispatch({ type: quality === 'none' ? 'ASSETS_TIMEOUT' : 'ASSETS_READY' })
      })
      .catch(() => !cancelled && dispatch({ type: 'ASSETS_TIMEOUT' }))

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [state, quality, dispatch])

  // The preloaded video element (already buffering) is moved into the timelapse layer.
  const preloaded = assets?.video?.element ?? null
  useEffect(() => {
    const slot = videoSlotRef.current
    if (!preloaded || !slot) return
    return mountVideo(slot, preloaded, () => dispatch({ type: 'FATAL_ERROR' }))
  }, [preloaded, dispatch])

  // 2. Play: build the scene (3D or fallback) and the master timeline.
  useEffect(() => {
    if (state !== 'INTRO_PLAYING') return
    const flash = flashRef.current!
    const timelapse = timelapseRef.current!
    const ending = endingRef.current!
    const horizon = horizonRef.current!
    const video = preloaded
    let scene: IntroScene | null = null

    try {
      if (use3D && assets && canvasRef.current) {
        scene = new IntroScene(canvasRef.current, assets, quality)
        scene.start()
      }
    } catch {
      scene?.dispose()
      scene = null
      dispatch({ type: 'FATAL_ERROR' })
      return
    }

    const stage = (scene ? canvasRef.current : fallbackRef.current)!
    const tl = buildIntroTimeline(scene?.params ?? null, {
        stage,
        flash,
        timelapse,
        video,
        videoSeconds: assets?.video?.seconds ?? null,
        ending,
        horizon,
        // Release the WebGL room as soon as the video hides it, not at the hand-over to the page.
        onStageHidden: () => {
          scene?.dispose()
          scene = null
        },
      }, () =>
      dispatch({ type: 'SEQUENCE_END' }),
    )
    if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__intro = { tl, params: scene?.params }

    return () => {
      tl.kill()
      scene?.dispose()
      video?.pause()
      AudioController.silenceLayers(0.4)
    }
  }, [state, use3D, assets, quality, dispatch, preloaded])

  // 3. Completed or skipped: dissolve the overlay into the hero, then hand over.
  useEffect(() => {
    if (state !== 'INTRO_COMPLETED') return
    AudioController.silenceLayers(skipped ? 0.3 : 1)
    const tween = gsap.to(rootRef.current, {
      autoAlpha: 0,
      duration: skipped ? 0.4 : 1,
      ease: 'power1.inOut',
      onComplete: () => dispatch({ type: 'HERO_READY' }),
    })
    return () => {
      tween.kill()
    }
  }, [state, skipped, dispatch])

  // Keyboard: Escape skips; focus starts on the skip control.
  useEffect(() => {
    skipRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dispatch({ type: 'SKIP' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dispatch])

  const video = assets?.video ?? null

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.intro.label}
      className="fixed inset-0 z-[80] overflow-hidden bg-black text-white"
    >
      {/* Stage: WebGL room or 2D fallback static. */}
      <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full ${use3D ? '' : 'hidden'}`} />
      {!use3D && state === 'INTRO_PLAYING' && (
        <div ref={fallbackRef} aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <div className="aspect-[4/3] w-[min(70vw,90vh)] overflow-hidden rounded-[6%] shadow-[0_0_120px_20px_rgba(200,215,255,0.12)]">
            <StaticNoise />
          </div>
        </div>
      )}

      {/* Timelapse: final video if present, otherwise an identified placeholder. */}
      <div ref={timelapseRef} className="invisible absolute inset-0 opacity-0">
        {video ? (
          <div ref={videoSlotRef} className="h-full w-full" />
        ) : (
          <div className="relative grid h-full place-items-center">
            <StaticNoise className="absolute inset-0" opacity={0.08} />
            <div className="relative grid max-w-[34em] gap-4 px-gutter text-center">
              <p className="display text-step-3 uppercase" style={{ '--display-wdth': 100, '--display-wght': 600 } as React.CSSProperties}>
                {t.intro.placeholderTitle}
              </p>
              <p className="text-step-0 text-white/70">{t.intro.placeholderText}</p>
            </div>
          </div>
        )}
      </div>

      <div ref={flashRef} aria-hidden="true" className="invisible absolute inset-0 bg-white opacity-0" />

      {/* Last frame: black with a horizon of light, identical to the hero background. */}
      <div ref={endingRef} aria-hidden="true" className="invisible absolute inset-0 bg-black opacity-0">
        <div ref={horizonRef} className="absolute inset-x-0 top-[78%] h-px bg-white/70 shadow-[0_0_60px_12px] shadow-white/15" />
      </div>

      {/* Preloader */}
      {state === 'PRELOADING' && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="grid w-[min(28rem,70vw)] gap-4">
            <div
              role="progressbar"
              aria-label={t.intro.loading}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="h-px w-full bg-white/15"
            >
              <div
                className="h-px origin-left bg-white transition-transform duration-300"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
            <p className="flex justify-between text-step--1 text-white/60">
              <span>{t.intro.loading}</span>
              <span className="tabular">{Math.round(progress * 100)}%</span>
            </p>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute top-0 right-0 flex gap-2 p-3 [--muted:rgb(255_255_255/0.65)] [--ink:#fff] [--accent:#fff]">
        <ToggleButton pressed={sound.enabled} onClick={sound.toggle}>
          {sound.enabled ? t.nav.soundOn : t.nav.soundOff}
        </ToggleButton>
        <button ref={skipRef} type="button" className="nav-control" onClick={() => dispatch({ type: 'SKIP' })}>
          {t.intro.skip}
          <kbd className="font-serif text-[0.85em] normal-case opacity-60">Esc</kbd>
        </button>
      </div>
    </div>
  )
}

/** Shows a video element created outside React (the preloader's) inside `slot`. Returns the cleanup. */
function mountVideo(slot: HTMLElement, video: HTMLVideoElement, onError: () => void): () => void {
  video.className = 'h-full w-full object-cover'
  video.setAttribute('aria-hidden', 'true')
  video.addEventListener('error', onError)
  slot.append(video)
  return () => {
    video.removeEventListener('error', onError)
    video.pause()
    video.remove()
  }
}
