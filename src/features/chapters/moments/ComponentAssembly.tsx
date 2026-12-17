import { useRef } from 'react'
import { gsap, useScrollMotion } from '../../../animation/gsap'
import type { Localized } from '../../../i18n/types'
import { useLocale } from '../../../i18n/useLocale'

/** Pinned on tablet and desktop with motion; static grid otherwise (same query as the CSS). */
const PIN_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

interface Stage {
  name: Localized
  year: string
  art: React.ReactNode
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, vectorEffect: 'non-scaling-stroke' as const }

/** Original line drawings (no external assets). Years from docs/HISTORY_RESEARCH.md. */
const STAGES: Stage[] = [
  {
    name: { en: 'Vacuum tube', es: 'Válvula de vacío' },
    year: '1946',
    art: (
      <g {...stroke}>
        <path d="M70 170 V70 a30 30 0 0 1 60 0 V170 Z" />
        <path d="M85 150 V95 l15 -15 l15 15 V150" />
        <path d="M80 110 h40 M80 125 h40" opacity="0.6" />
        <path d="M65 170 h70 v12 h-70 Z" />
        <path d="M80 182 v14 M93 182 v14 M107 182 v14 M120 182 v14" />
      </g>
    ),
  },
  {
    name: { en: 'Transistor', es: 'Transistor' },
    year: '1947',
    art: (
      <g {...stroke}>
        <ellipse cx="100" cy="80" rx="36" ry="12" />
        <path d="M64 80 v40 a36 12 0 0 0 72 0 v-40" />
        <path d="M82 132 v62 M100 134 v62 M118 132 v62" />
      </g>
    ),
  },
  {
    name: { en: 'Integrated circuit', es: 'Circuito integrado' },
    year: '1958–1959',
    art: (
      <g {...stroke}>
        <rect x="55" y="60" width="90" height="80" rx="4" />
        <path d="M70 140 v18 M90 140 v18 M110 140 v18 M130 140 v18 M70 60 v-18 M90 60 v-18 M110 60 v-18 M130 60 v-18" />
        <path d="M75 85 h20 v30 h30 M80 100 h40" opacity="0.6" />
        <circle cx="66" cy="70" r="3" />
      </g>
    ),
  },
  {
    name: { en: 'Microprocessor', es: 'Microprocesador' },
    year: '1971',
    art: (
      <g {...stroke}>
        <rect x="50" y="40" width="100" height="120" rx="4" />
        <rect x="72" y="68" width="56" height="64" />
        <path d="M72 84 h56 M72 100 h56 M72 116 h56 M86 68 v64 M100 68 v64 M114 68 v64" opacity="0.6" />
        {[52, 68, 84, 100, 116, 132, 148].map((y) => (
          <path key={y} d={`M50 ${y} h-14 M150 ${y} h14`} />
        ))}
      </g>
    ),
  },
]

/**
 * THE MACHINES — orchestrated moment (docs/ANIMATION_PLAN.md §4): component
 * assembly. Each component shrinks to a speck while the next one grows around
 * it: vacuum tube → transistor → integrated circuit → microprocessor.
 */
export function ComponentAssembly() {
  const { pick, locale } = useLocale()
  const root = useRef<HTMLDivElement>(null)

  useScrollMotion(
    () => {
      const mm = gsap.matchMedia()
      mm.add(PIN_QUERY, () => {
        const stages = gsap.utils.toArray<HTMLElement>('[data-stage]')
        gsap.set(stages.slice(1), { autoAlpha: 0, scale: 2.4 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * 2.4}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        stages.forEach((stage, i) => {
          const next = stages[i + 1]
          if (!next) return
          const art = stage.querySelector('svg')
          const label = stage.querySelector('[data-stage-label]')
          tl.to(art, { scale: 0.12, duration: 1 }, i * 1.2 + 0.3)
            .to(label, { autoAlpha: 0, y: -12, duration: 0.4 }, i * 1.2 + 0.3)
            .to(stage, { autoAlpha: 0, duration: 0.3 }, i * 1.2 + 1)
            .to(next, { autoAlpha: 1, scale: 1, duration: 1 }, i * 1.2 + 0.6)
        })
        tl.to({}, { duration: 0.3 })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <figure ref={root} className="component-assembly">
      <div className="component-assembly__stages">
        {STAGES.map((stage) => (
          <div key={stage.year} data-stage className="component-assembly__stage grid justify-items-center gap-6 text-accent">
            <svg viewBox="0 0 200 220" aria-hidden="true" className="w-[min(46vw,19rem)] overflow-visible">
              {stage.art}
            </svg>
            <p data-stage-label className="grid justify-items-center gap-1 text-center">
              <span className="tabular text-step-1">{stage.year}</span>
              <span className="text-step-0 text-ink">{pick(stage.name)}</span>
            </p>
          </div>
        ))}
      </div>
      <figcaption className="measure mx-auto text-center text-muted">
        {pick({
          en: 'Vacuum tube, transistor, integrated circuit, microprocessor: each step fitted the work of the previous one into far less space.',
          es: 'Válvula, transistor, circuito integrado, microprocesador: cada paso hizo el trabajo del anterior en mucho menos espacio.',
        })}
      </figcaption>
    </figure>
  )
}
