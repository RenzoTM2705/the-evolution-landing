import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  LineSegments,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three'
import type { FieldLink, FieldNode } from '../../features/chapters/moments/neuralLayout'

const POINT_VERTEX = /* glsl */ `
attribute float aOrder;
attribute float aSize;
attribute float aKey;
attribute float aPhase;
uniform float uProgress;
uniform float uTime;
uniform float uScale;
varying float vAlpha;
varying float vKey;
void main() {
  float on = smoothstep(aOrder - 0.012, aOrder + 0.012, uProgress);
  float pulse = 1.0 + 0.18 * sin(uTime * 2.0 + aPhase * 7.0);
  vec3 p = position;
  p.xy += vec2(sin(uTime * 0.4 + aPhase), cos(uTime * 0.33 + aPhase * 1.3)) * 3.0 * (1.0 - aKey);
  vAlpha = mix(0.07, 1.0, on);
  vKey = aKey;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * mix(0.6, pulse, on) * uScale;
}
`

const POINT_FRAGMENT = /* glsl */ `
uniform vec3 uAccent;
uniform vec3 uInk;
varying float vAlpha;
varying float vKey;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float glow = smoothstep(0.5, 0.0, d);
  vec3 color = mix(uAccent, uInk, vKey * smoothstep(0.22, 0.05, d));
  gl_FragColor = vec4(color, glow * glow * vAlpha);
}
`

const LINE_VERTEX = /* glsl */ `
attribute float aOrder;
attribute float aPhase;
attribute float aDrift;
uniform float uProgress;
uniform float uTime;
varying float vAlpha;
void main() {
  vec3 p = position;
  p.xy += vec2(sin(uTime * 0.4 + aPhase), cos(uTime * 0.33 + aPhase * 1.3)) * 3.0 * aDrift;
  vAlpha = smoothstep(aOrder, aOrder + 0.035, uProgress) * 0.4;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const LINE_FRAGMENT = /* glsl */ `
uniform vec3 uAccent;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(uAccent, vAlpha);
}
`

/**
 * THE INTELLIGENCE ERA — NeuralField (docs/ANIMATION_PLAN.md §4).
 * Points + LineSegments whose activation is driven by one uniform (scroll
 * progress), so scrubbing back and forth costs nothing on the CPU.
 * Orthographic camera over the layout's 1000 × 520 box (y down in the layout).
 */
export class NeuralField {
  private readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera: OrthographicCamera
  private readonly uniforms = {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uScale: { value: 1 },
    uAccent: { value: new Color() },
    uInk: { value: new Color() },
  }
  private readonly geometries: BufferGeometry[] = []
  private readonly materials: ShaderMaterial[] = []
  private raf = 0
  private start = performance.now()
  private readonly canvas: HTMLCanvasElement

  constructor(
    canvas: HTMLCanvasElement,
    field: { w: number; h: number },
    nodes: FieldNode[],
    links: FieldLink[],
    colors: { accent: string; ink: string },
  ) {
    this.canvas = canvas
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.camera = new OrthographicCamera(0, field.w, field.h, 0, -10, 10)
    this.uniforms.uAccent.value.set(colors.accent)
    this.uniforms.uInk.value.set(colors.ink)

    const toWorld = (n: FieldNode) => [n.x, field.h - n.y, 0] as const
    const phase = (i: number) => (i * 0.618) % 6.283

    // Points
    const pos: number[] = []
    const order: number[] = []
    const size: number[] = []
    const key: number[] = []
    const phases: number[] = []
    nodes.forEach((n, i) => {
      pos.push(...toWorld(n))
      order.push(n.order)
      size.push(n.milestone ? 34 : 12)
      key.push(n.milestone ? 1 : 0)
      phases.push(phase(i))
    })
    const pointGeometry = new BufferGeometry()
    pointGeometry.setAttribute('position', new Float32BufferAttribute(pos, 3))
    pointGeometry.setAttribute('aOrder', new Float32BufferAttribute(order, 1))
    pointGeometry.setAttribute('aSize', new Float32BufferAttribute(size, 1))
    pointGeometry.setAttribute('aKey', new Float32BufferAttribute(key, 1))
    pointGeometry.setAttribute('aPhase', new Float32BufferAttribute(phases, 1))
    const pointMaterial = new ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    })

    // Links: both vertices carry the link's order and their node's drift phase.
    const lpos: number[] = []
    const lorder: number[] = []
    const lphase: number[] = []
    const ldrift: number[] = []
    for (const link of links) {
      for (const idx of [link.a, link.b]) {
        const n = nodes[idx]!
        lpos.push(...toWorld(n))
        lorder.push(link.order)
        lphase.push(phase(idx))
        ldrift.push(n.milestone ? 0 : 1)
      }
    }
    const lineGeometry = new BufferGeometry()
    lineGeometry.setAttribute('position', new Float32BufferAttribute(lpos, 3))
    lineGeometry.setAttribute('aOrder', new Float32BufferAttribute(lorder, 1))
    lineGeometry.setAttribute('aPhase', new Float32BufferAttribute(lphase, 1))
    lineGeometry.setAttribute('aDrift', new Float32BufferAttribute(ldrift, 1))
    const lineMaterial = new ShaderMaterial({
      vertexShader: LINE_VERTEX,
      fragmentShader: LINE_FRAGMENT,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    })

    this.scene.add(new LineSegments(lineGeometry, lineMaterial), new Points(pointGeometry, pointMaterial))
    this.geometries.push(pointGeometry, lineGeometry)
    this.materials.push(pointMaterial, lineMaterial)
    this.resize()
  }

  setProgress(progress: number) {
    this.uniforms.uProgress.value = progress
    if (!this.raf) this.render()
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas
    if (!clientWidth || !clientHeight) return
    this.renderer.setSize(clientWidth, clientHeight, false)
    // Point sizes are in layout units; convert to device pixels.
    this.uniforms.uScale.value = (clientWidth / 1000) * this.renderer.getPixelRatio()
    this.render()
  }

  /** Runs the idle animation (pulse and drift) while the field is on screen. */
  play() {
    if (this.raf) return
    const tick = () => {
      this.raf = requestAnimationFrame(tick)
      this.render()
    }
    this.raf = requestAnimationFrame(tick)
  }

  pause() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  private render() {
    this.uniforms.uTime.value = (performance.now() - this.start) / 1000
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.pause()
    for (const g of this.geometries) g.dispose()
    for (const m of this.materials) m.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}
