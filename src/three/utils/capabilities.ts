export type QualityTier = 'high' | 'medium' | 'none'

/** Detects WebGL support and picks a quality tier (docs/TECHNICAL_ARCHITECTURE.md §7). */
export function detectQuality(): QualityTier {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    if (!gl) return 'none'
    // Release the probe context immediately.
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    return 'none'
  }

  const smallScreen = window.matchMedia('(max-width: 767px)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4
  const nav = navigator as Navigator & { deviceMemory?: number }
  const lowMemory = (nav.deviceMemory ?? 8) <= 4

  return smallScreen || coarse || lowCores || lowMemory ? 'medium' : 'high'
}
