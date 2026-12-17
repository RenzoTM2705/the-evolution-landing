import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  Fog,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import type { QualityTier } from '../utils/capabilities'
import { disposeObject } from '../utils/disposeObject'
import type { IntroAssets } from './assets'
import { staticFragment, staticVertex } from './staticShader'

/** Values animated by the intro timeline (GSAP tweens this plain object). */
export interface IntroParams {
  /** Room light reveal, 0–1. */
  reveal: number
  /** CRT power, 0–1 (drives the power-on collapse and the screen light). */
  power: number
  /** Static brightness, 0–1. */
  intensity: number
  /** Camera travel towards the screen, 0–1. */
  travel: number
}

// Layout in metres. The wall is the z = 0 plane; the TV stands on a wall bracket.
const TV_BASE_Y = 1.2
const TV_Z = 0.3
/** Screen of Television_01, measured on the model (front face, +z). */
const SCREEN = { x: -0.055, y: TV_BASE_Y + 0.235, z: TV_Z + 0.205, w: 0.37, h: 0.29 }

export class IntroScene {
  readonly params: IntroParams = { reveal: 0, power: 0, intensity: 0, travel: 0 }

  private renderer: WebGLRenderer
  private scene = new Scene()
  private camera = new PerspectiveCamera(35, 1, 0.01, 30)
  private screenMaterial: ShaderMaterial
  private ambient = new AmbientLight(0x9aa6b8, 0)
  private moon = new DirectionalLight(0x8ea4c8, 0)
  private screenLight = new PointLight(0xd8e4ff, 0, 4, 2)
  private dust: Points | null = null
  private path: CatmullRomCurve3
  private lookFrom = new Vector3(0, TV_BASE_Y + 0.22, TV_Z)
  private lookTo = new Vector3(SCREEN.x, SCREEN.y, SCREEN.z)
  private lookAt = new Vector3()
  private startTime = performance.now()
  private onResize = () => this.resize()

  constructor(canvas: HTMLCanvasElement, assets: IntroAssets, quality: Exclude<QualityTier, 'none'>) {
    this.renderer = new WebGLRenderer({ canvas, antialias: quality === 'high', powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality === 'high' ? 1.75 : 1.25))
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.1
    this.renderer.setClearColor(0x000000, 1)

    this.scene.background = new Color(0x000000)
    this.scene.fog = new Fog(0x000000, 2.5, 7)

    this.buildRoom(assets)
    this.screenMaterial = this.buildScreen()
    if (quality === 'high') this.dust = this.buildDust()

    this.moon.position.set(-3, 3.5, 2.5)
    this.moon.target.position.set(0, 1.2, 0)
    this.screenLight.position.set(SCREEN.x, SCREEN.y, SCREEN.z + 0.25)
    this.scene.add(this.ambient, this.moon, this.moon.target, this.screenLight)

    // Camera path: a slow approach from a slightly low, off-centre position.
    this.path = new CatmullRomCurve3([
      new Vector3(0.55, 1.3, 3.6),
      new Vector3(0.32, 1.38, 2.2),
      new Vector3(0.05, SCREEN.y, 1.05),
      new Vector3(SCREEN.x, SCREEN.y, SCREEN.z + 0.2),
    ])

    this.resize()
    window.addEventListener('resize', this.onResize)
  }

  start(): void {
    this.startTime = performance.now()
    this.renderer.setAnimationLoop(() => this.frame())
  }

  stop(): void {
    this.renderer.setAnimationLoop(null)
  }

  dispose(): void {
    this.stop()
    window.removeEventListener('resize', this.onResize)
    disposeObject(this.scene)
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }

  private frame(): void {
    const t = (performance.now() - this.startTime) / 1000
    const { reveal, power, intensity, travel } = this.params

    // Lights.
    const flicker = 0.85 + 0.15 * Math.sin(t * 47) * Math.sin(t * 13.3)
    this.ambient.intensity = 0.05 * reveal
    this.moon.intensity = 0.45 * reveal
    this.screenLight.intensity = power * intensity * 2.6 * flicker

    // Screen shader.
    const u = this.screenMaterial.uniforms
    u.uTime!.value = t
    u.uPower!.value = power
    u.uIntensity!.value = intensity

    // Camera: travel along the path with a gentle hand-held drift that fades as it approaches.
    const drift = 1 - travel
    const pos = this.path.getPointAt(travel)
    pos.x += Math.sin(t * 0.35) * 0.03 * drift
    pos.y += Math.sin(t * 0.5) * 0.015 * drift
    this.camera.position.copy(pos)
    const eased = travel * travel * (3 - 2 * travel)
    this.lookAt.copy(this.lookFrom).lerp(this.lookTo, eased)
    this.camera.lookAt(this.lookAt)

    if (this.dust) {
      this.dust.rotation.y = t * 0.01
      ;(this.dust.material as PointsMaterial).opacity = 0.25 * reveal + 0.35 * power * intensity
    }

    this.renderer.render(this.scene, this.camera)
  }

  private resize(): void {
    const w = window.innerWidth
    const h = window.innerHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // Keep the TV comfortably framed on portrait screens.
    this.camera.fov = w / h < 1 ? 50 : 35
    this.camera.updateProjectionMatrix()
  }

  private buildRoom(assets: IntroAssets): void {
    const wallMaterial = new MeshStandardMaterial({ color: 0x8a8479, roughness: 1 })
    if (assets.wall) {
      wallMaterial.map = assets.wall.map
      wallMaterial.normalMap = assets.wall.normal
      wallMaterial.roughnessMap = assets.wall.rough
      wallMaterial.normalScale = new Vector2(1.2, 1.2)
    }
    const wall = new Mesh(new PlaneGeometry(9, 5), wallMaterial)
    wall.position.set(0, 2.2, 0)

    const floor = new Mesh(new PlaneGeometry(9, 8), new MeshStandardMaterial({ color: 0x1a1714, roughness: 0.9 }))
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0, 4)

    // Wall bracket: a shelf on two supports (primitive geometry, no external asset).
    const metal = new MeshStandardMaterial({ color: 0x2b2b2b, roughness: 0.6, metalness: 0.6 })
    const shelf = new Mesh(new BoxGeometry(0.72, 0.03, 0.56), metal)
    shelf.position.set(0, TV_BASE_Y - 0.015, 0.28)
    const armGeo = new BoxGeometry(0.025, 0.22, 0.025)
    const armL = new Mesh(armGeo, metal)
    armL.position.set(-0.28, TV_BASE_Y - 0.13, 0.04)
    const armR = armL.clone()
    armR.position.x = 0.28
    const braceGeo = new BoxGeometry(0.02, 0.02, 0.5)
    const braceL = new Mesh(braceGeo, metal)
    braceL.position.set(-0.28, TV_BASE_Y - 0.12, 0.25)
    braceL.rotation.x = 0.42
    const braceR = braceL.clone()
    braceR.position.x = 0.28

    this.scene.add(wall, floor, shelf, armL, armR, braceL, braceR)

    if (assets.tv) {
      assets.tv.position.set(0, TV_BASE_Y, TV_Z)
      this.scene.add(assets.tv)
    } else {
      // Model unavailable: a simple dark cabinet keeps the composition intact.
      const cabinet = new Mesh(new BoxGeometry(0.6, 0.46, 0.46), new MeshStandardMaterial({ color: 0x2a2018, roughness: 0.7 }))
      cabinet.position.set(0, TV_BASE_Y + 0.23, TV_Z)
      this.scene.add(cabinet)
    }
  }

  private buildScreen(): ShaderMaterial {
    const material = new ShaderMaterial({
      vertexShader: staticVertex,
      fragmentShader: staticFragment,
      uniforms: {
        uTime: { value: 0 },
        uPower: { value: 0 },
        uIntensity: { value: 0 },
        uResolution: { value: new Vector2(320, 240) },
      },
      toneMapped: false,
    })
    const screen = new Mesh(new PlaneGeometry(SCREEN.w, SCREEN.h), material)
    screen.position.set(SCREEN.x, SCREEN.y, SCREEN.z)
    this.scene.add(screen)
    return material
  }

  private buildDust(): Points {
    const count = 300
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 3
      positions[i * 3 + 1] = 0.6 + Math.random() * 2
      positions[i * 3 + 2] = 0.3 + Math.random() * 2.6
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    const material = new PointsMaterial({
      color: 0xcfd8e6,
      size: 0.006,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    })
    const points = new Points(geometry, material)
    this.scene.add(points)
    return points
  }
}
