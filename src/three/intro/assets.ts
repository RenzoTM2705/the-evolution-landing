import { SRGBColorSpace, RepeatWrapping, TextureLoader, type Group, type Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

/** Paths registered in docs/ASSET_SOURCES.md (Poly Haven, CC0). */
const TV_URL = '/models/television_01/Television_01_1k.gltf'
const WALL = {
  map: '/textures/wall/clay_plaster_diff_1k.jpg',
  normal: '/textures/wall/clay_plaster_nor_gl_1k.jpg',
  rough: '/textures/wall/clay_plaster_rough_1k.jpg',
}
/** Timelapse video (produced by the project owner; docs/ASSET_SOURCES.md §1). */
export const TIMELAPSE_SOURCES = [
  { src: '/media/intro/timelapse-720p.webm', type: 'video/webm' },
  { src: '/media/intro/timelapse-720p.mp4', type: 'video/mp4' },
] as const

export interface IntroAssets {
  tv: Group | null
  wall: { map: Texture; normal: Texture; rough: Texture } | null
  /**
   * Playable timelapse, its length in seconds and the element that preloads it
   * (already buffering; the intro shows this same element), or null when missing.
   */
  video: { src: string; seconds: number; element: HTMLVideoElement } | null
}

/**
 * Checks whether a timelapse file exists. The dev server answers missing
 * public files with index.html, so the content type is checked, not the status.
 */
async function probeVideo(): Promise<IntroAssets['video']> {
  const probe = document.createElement('video')
  for (const source of TIMELAPSE_SOURCES) {
    if (!probe.canPlayType(source.type)) continue
    try {
      const res = await fetch(source.src, { method: 'HEAD' })
      if (!res.ok || !res.headers.get('content-type')?.startsWith('video/')) continue
      const seconds = await readDuration(probe, source.src)
      if (seconds) {
        // Keep downloading the whole video while the room plays: no black frames when it starts.
        probe.preload = 'auto'
        probe.load()
        return { src: source.src, seconds, element: probe }
      }
    } catch {
      // Network error: try the next source.
    }
  }
  return null
}

/** Loads only the video's metadata to learn its length (the intro timeline depends on it). */
function readDuration(video: HTMLVideoElement, src: string): Promise<number | null> {
  return new Promise((resolve) => {
    const done = (value: number | null) => {
      video.onloadedmetadata = video.onerror = null
      window.clearTimeout(timer)
      resolve(value)
    }
    const timer = window.setTimeout(() => done(null), 5000)
    video.preload = 'metadata'
    video.muted = true
    video.playsInline = true
    video.onloadedmetadata = () => done(Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null)
    video.onerror = () => done(null)
    video.src = src
  })
}

/**
 * Loads the critical intro assets in parallel. Each failure degrades
 * gracefully (null) instead of rejecting; the caller enforces a timeout.
 */
export async function loadIntroAssets(onProgress: (ratio: number) => void): Promise<IntroAssets> {
  let done = 0
  const total = 5
  const tick = <T,>(p: Promise<T>) =>
    p.finally(() => {
      done += 1
      onProgress(done / total)
    })

  const textures = new TextureLoader()
  const loadTex = (url: string) => textures.loadAsync(url)

  const [tv, map, normal, rough, video] = await Promise.allSettled([
    tick(new GLTFLoader().loadAsync(TV_URL).then((g) => g.scene)),
    tick(loadTex(WALL.map)),
    tick(loadTex(WALL.normal)),
    tick(loadTex(WALL.rough)),
    tick(Promise.all([probeVideo(), document.fonts.ready]).then(([v]) => v)),
  ])

  let wall: IntroAssets['wall'] = null
  if (map.status === 'fulfilled' && normal.status === 'fulfilled' && rough.status === 'fulfilled') {
    map.value.colorSpace = SRGBColorSpace
    for (const t of [map.value, normal.value, rough.value]) {
      t.wrapS = t.wrapT = RepeatWrapping
      t.repeat.set(3, 2)
    }
    wall = { map: map.value, normal: normal.value, rough: rough.value }
  }

  return {
    tv: tv.status === 'fulfilled' ? tv.value : null,
    wall,
    video: video.status === 'fulfilled' ? video.value : null,
  }
}
