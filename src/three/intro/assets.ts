import { SRGBColorSpace, RepeatWrapping, TextureLoader, type Group, type Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

/** Paths registered in docs/ASSET_SOURCES.md (Poly Haven, CC0). */
const TV_URL = '/models/television_01/Television_01_1k.gltf'
const WALL = {
  map: '/textures/wall/clay_plaster_diff_1k.jpg',
  normal: '/textures/wall/clay_plaster_nor_gl_1k.jpg',
  rough: '/textures/wall/clay_plaster_rough_1k.jpg',
}
/** Final timelapse video (produced externally). Not in the repo yet. */
export const TIMELAPSE_SOURCES = [
  { src: '/media/intro/timelapse-1080p.webm', type: 'video/webm' },
  { src: '/media/intro/timelapse-1080p.mp4', type: 'video/mp4' },
] as const

export interface IntroAssets {
  tv: Group | null
  wall: { map: Texture; normal: Texture; rough: Texture } | null
  /** URL of a playable timelapse, or null when the final video does not exist yet. */
  video: string | null
}

/**
 * Checks whether a timelapse file exists. The dev server answers missing
 * public files with index.html, so the content type is checked, not the status.
 */
async function probeVideo(): Promise<string | null> {
  const probe = document.createElement('video')
  for (const source of TIMELAPSE_SOURCES) {
    if (!probe.canPlayType(source.type)) continue
    try {
      const res = await fetch(source.src, { method: 'HEAD' })
      if (res.ok && res.headers.get('content-type')?.startsWith('video/')) return source.src
    } catch {
      // Network error: try the next source.
    }
  }
  return null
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
