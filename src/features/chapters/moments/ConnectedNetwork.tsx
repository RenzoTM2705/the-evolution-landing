import { useRef } from 'react'
import { gsap, MOTION_QUERIES, useScrollMotion } from '../../../animation/gsap'
import { milestonesFor } from '../../../data/milestones'
import { useLocale } from '../../../i18n/useLocale'

/** Node positions (viewBox 1000 × 520), chosen by hand so the network reads left to right in time. */
const POSITIONS: [number, number][] = [
  [160, 330],
  [230, 170],
  [330, 400],
  [470, 250],
  [600, 110],
  [640, 400],
  [800, 270],
  [920, 150],
]

const NODES = milestonesFor('connected').map((m, i) => ({ milestone: m, at: POSITIONS[i] ?? [500, 260] }))

/** Each new node connects to the two closest earlier nodes. */
const LINKS = NODES.flatMap((node, i) =>
  NODES.slice(0, i)
    .map((prev, j) => ({ j, d: Math.hypot(prev.at[0] - node.at[0], prev.at[1] - node.at[1]) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 2)
    .map(({ j }) => ({ from: NODES[j]!.at, to: node.at, step: i })),
)

/**
 * THE CONNECTED WORLD — orchestrated moment (docs/ANIMATION_PLAN.md §4):
 * a network of the chapter's milestones. As the reader scrolls, each node
 * appears in chronological order and its links to earlier nodes are drawn;
 * the network is complete when it reaches the centre of the viewport.
 * No pin. With reduced motion the complete network is shown.
 */
export function ConnectedNetwork() {
  const { pick, locale } = useLocale()
  const root = useRef<HTMLElement>(null)

  useScrollMotion(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_QUERIES.motionOk, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'center center', scrub: true },
        })
        NODES.forEach((_, i) => {
          tl.fromTo(`[data-node="${i}"]`, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, transformOrigin: 'center' }, i)
          const links = root.current!.querySelectorAll<SVGLineElement>(`[data-link-step="${i}"]`)
          links.forEach((line) => {
            const length = line.getTotalLength()
            tl.fromTo(line, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 0.8, ease: 'none' }, i - 0.2)
          })
        })
      })
      return () => mm.revert()
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  )

  return (
    <figure ref={root} className="grid gap-6">
      <svg viewBox="0 0 1000 520" className="w-full overflow-visible" aria-hidden="true">
        {LINKS.map((l, k) => (
          <line
            key={k}
            data-link-step={l.step}
            x1={l.from[0]}
            y1={l.from[1]}
            x2={l.to[0]}
            y2={l.to[1]}
            stroke="var(--accent)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        ))}
        {NODES.map(({ milestone, at }, i) => (
          <g key={milestone.id} data-node={i}>
            <circle cx={at[0]} cy={at[1]} r="7" fill="var(--accent)" />
            <circle cx={at[0]} cy={at[1]} r="18" fill="none" stroke="var(--accent)" strokeOpacity="0.35" />
            <text x={at[0]} y={at[1] - 30} textAnchor="middle" fill="var(--ink)" className="tabular" fontSize="22">
              {pick(milestone.year)}
            </text>
            <text x={at[0]} y={at[1] + 44} textAnchor="middle" fill="var(--muted)" fontSize="17">
              {pick(milestone.title)}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="measure mx-auto text-center text-muted">
        {pick({
          en: 'Each connection builds on the ones before it: from the first handheld phone to fifth-generation networks.',
          es: 'Cada conexión se apoya en las anteriores: del primer teléfono móvil portátil a las redes de quinta generación.',
        })}
      </figcaption>
    </figure>
  )
}
