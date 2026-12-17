import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../../a11y/useReducedMotion'
import { gsap, useScrollMotion } from '../../../animation/gsap'
import { ERAS } from '../../../data/eras'
import { useLocale } from '../../../i18n/useLocale'
import { detectQuality } from '../../../three/utils/capabilities'
import type { NeuralField } from '../../../three/neural/NeuralField'
import { FIELD, keyOrder, NETWORK } from './neuralLayout'

const PIN_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
const KEYS = NETWORK.nodes.slice(0, NETWORK.keyCount)

/**
 * THE INTELLIGENCE ERA — orchestrated moment (docs/ANIMATION_PLAN.md §4).
 * The visualisation is the chronology: each milestone (1943 → 2024) is a node
 * that switches on in order while the section is pinned, and the network of
 * neurons around it grows with it. The violet glow rises with its density.
 *
 * WebGL on desktop-class devices only; everywhere else (mobile, no WebGL,
 * reduced motion) the same network is drawn complete as a static SVG.
 * The canvas is created within 1.5 viewports and released beyond that.
 */
export function IntelligenceNetwork() {
  const reduced = useReducedMotion()
  const [capable] = useState(() => window.matchMedia('(min-width: 768px)').matches && detectQuality() === 'high')
  return capable && !reduced ? <LiveNetwork /> : <StaticNetwork />
}

function Caption() {
  const { pick } = useLocale()
  return (
    <figcaption className="measure mx-auto text-center text-muted">
      {pick({
        en: 'Each point of light is a milestone, from the artificial neuron of 1943 to the Nobel Prizes of 2024. The network grows with them.',
        es: 'Cada punto de luz es un hito, de la neurona artificial de 1943 a los Premios Nobel de 2024. La red crece con ellos.',
      })}
    </figcaption>
  )
}

function LiveNetwork() {
  const { pick, locale } = useLocale()
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<NeuralField | null>(null)
  const progress = useRef(0)
  const [current, setCurrent] = useState(-1)

  // Create the WebGL field near the viewport, release it far away; animate only while visible.
  useEffect(() => {
    const el = root.current!
    let cancelled = false
    let visible = false

    const create = async () => {
      if (field.current || !canvas.current) return
      const { NeuralField } = await import('../../../three/neural/NeuralField')
      if (cancelled || field.current || !canvas.current) return
      const { accent, ink } = ERAS.intelligence.palette
      field.current = new NeuralField(canvas.current, FIELD, NETWORK.nodes, NETWORK.links, { accent, ink })
      field.current.setProgress(progress.current)
      if (visible) field.current.play()
    }
    const release = () => {
      field.current?.dispose()
      field.current = null
    }

    const near = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? void create() : release()), {
      rootMargin: '150% 0px',
    })
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      if (visible) field.current?.play()
      else field.current?.pause()
    })
    const resize = new ResizeObserver(() => field.current?.resize())
    near.observe(el)
    onScreen.observe(el)
    if (canvas.current) resize.observe(canvas.current)

    return () => {
      cancelled = true
      near.disconnect()
      onScreen.disconnect()
      resize.disconnect()
      release()
    }
  }, [])

  useScrollMotion(
    () => {
      const mm = gsap.matchMedia()
      mm.add(PIN_QUERY, () => {
        const labels = gsap.utils.toArray<HTMLElement>('[data-key-label]')
        const glow = root.current!.querySelector<HTMLElement>('[data-glow]')
        const apply = (p: number) => {
          progress.current = p
          field.current?.setProgress(p)
          let last = -1
          labels.forEach((label, i) => {
            const on = p >= keyOrder(i)
            label.style.opacity = on ? '1' : '0'
            if (on) last = i
          })
          if (glow) glow.style.opacity = String(0.15 + p * 0.6)
          setCurrent(last)
        }
        gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * 2.5}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => apply(self.progress),
            onRefresh: (self) => apply(self.progress),
          },
        })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  )

  const milestone = current >= 0 ? KEYS[current]?.milestone : undefined

  return (
    <figure ref={root} className="grid min-h-[100svh] content-center gap-6">
      <div className="relative aspect-[1000/520] w-full">
        <div
          data-glow
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.15] [background:radial-gradient(farthest-side,color-mix(in_oklab,var(--accent)_45%,transparent),transparent)]"
        />
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
        {KEYS.map((node) => (
          <span
            key={node.milestone!.id}
            data-key-label
            aria-hidden="true"
            className="tabular pointer-events-none absolute -translate-x-1/2 -translate-y-[calc(100%+1rem)] text-step--1 text-ink opacity-0 transition-opacity duration-300"
            style={{ left: `${(node.x / FIELD.w) * 100}%`, top: `${(node.y / FIELD.h) * 100}%` }}
          >
            {pick(node.milestone!.year)}
          </span>
        ))}
      </div>
      {/* Fixed height: the line changes while pinned and must never move what follows. */}
      <p aria-hidden="true" className="grid h-32 content-start justify-items-center gap-1 overflow-hidden text-center">
        <span className="tabular text-step-1 text-accent">{milestone ? pick(milestone.year) : '\u00a0'}</span>
        <span className="measure text-step-1 text-ink">{milestone ? pick(milestone.title) : '\u00a0'}</span>
      </p>
      <Caption />
    </figure>
  )
}

function StaticNetwork() {
  const { pick } = useLocale()
  const { nodes, links } = NETWORK
  return (
    <figure className="grid gap-6">
      <svg viewBox={`0 0 ${FIELD.w} ${FIELD.h}`} className="w-full overflow-visible" aria-hidden="true">
        <g stroke="var(--accent)" strokeOpacity="0.3" strokeWidth="1">
          {links.map((l, i) => (
            <line key={i} x1={nodes[l.a]!.x} y1={nodes[l.a]!.y} x2={nodes[l.b]!.x} y2={nodes[l.b]!.y} />
          ))}
        </g>
        {nodes.map((n, i) =>
          n.milestone ? (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r="9" fill="var(--ink)" />
              <circle cx={n.x} cy={n.y} r="20" fill="none" stroke="var(--accent)" strokeOpacity="0.6" />
              <text x={n.x} y={n.y - 30} textAnchor="middle" fill="var(--ink)" fontSize="22" className="tabular">
                {pick(n.milestone.year)}
              </text>
            </g>
          ) : (
            <circle key={i} cx={n.x} cy={n.y} r="3" fill="var(--accent)" fillOpacity="0.7" />
          ),
        )}
      </svg>
      <Caption />
    </figure>
  )
}
