import { milestonesFor, type Milestone } from '../../../data/milestones'

/**
 * Layout of THE INTELLIGENCE ERA network, shared by the WebGL field and its
 * static SVG equivalent. Coordinates use a 1000 × 520 box, y pointing down.
 *
 * Key nodes are the chapter's milestones, left to right in time. Background
 * "neurons" are seeded (deterministic) and switch on around the milestone
 * closest in time, so the network grows with the history.
 */
export const FIELD = { w: 1000, h: 520 } as const

export interface FieldNode {
  x: number
  y: number
  /** Scroll progress (0–1) at which the node switches on. */
  order: number
  milestone?: Milestone
}

export interface FieldLink {
  a: number
  b: number
  order: number
}

function seeded(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const KEY = milestonesFor('intelligence')
const LAST = Math.max(1, KEY.length - 1)
/** Key node i switches on at this progress; the tail leaves time to read the last one. */
export const keyOrder = (i: number) => 0.03 + (i / LAST) * 0.85

function build() {
  const rand = seeded(1943)
  const nodes: FieldNode[] = KEY.map((milestone, i) => ({
    x: 80 + (840 * i) / LAST,
    y: 260 + Math.sin(i * 1.9) * 150,
    order: keyOrder(i),
    milestone,
  }))
  const keyCount = nodes.length

  for (let i = 0; i < 260; i++) {
    const x = 30 + rand() * 940
    const y = 40 + rand() * 440
    const t = (x - 80) / 840
    nodes.push({ x, y, order: Math.min(0.92, Math.max(0, 0.03 + t * 0.85 + (rand() - 0.5) * 0.08)) })
  }

  const links: FieldLink[] = []
  nodes.forEach((node, i) => {
    const nearest = nodes
      .map((other, j) => ({ j, d: Math.hypot(other.x - node.x, other.y - node.y) }))
      .filter(({ j, d }) => j !== i && nodes[j]!.order < node.order && d < 140)
      .sort((p, q) => p.d - q.d)
      .slice(0, i < keyCount ? 4 : 2)
    for (const { j } of nearest) links.push({ a: j, b: i, order: node.order })
    if (i > 0 && i < keyCount) links.push({ a: i - 1, b: i, order: node.order })
  })

  return { nodes, links, keyCount }
}

export const NETWORK = build()
