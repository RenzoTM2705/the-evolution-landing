/**
 * Era palettes and display-type axes. Single source of truth for the
 * chromatic evolution (see docs/DESIGN_SYSTEM.md §2–3).
 * Every ink/muted/accent pair meets WCAG AA against its background.
 */

export type EraId = 'origin' | 'machines' | 'digital' | 'connected' | 'intelligence' | 'next'

export interface EraPalette {
  bg: string
  ink: string
  muted: string
  accent: string
}

export interface Era {
  id: EraId
  palette: EraPalette
  /** Anybody variable font axes for headlines in this era. */
  display: { wdth: number; wght: number }
  /** Film grain intensity (0–1): more texture in the past, none in the future. */
  grain: number
}

export const ERAS: Record<EraId, Era> = {
  origin: {
    id: 'origin',
    palette: { bg: '#14100B', ink: '#E8DCC4', muted: '#A8977A', accent: '#B98A57' },
    display: { wdth: 55, wght: 850 },
    grain: 0.22,
  },
  machines: {
    id: 'machines',
    palette: { bg: '#111417', ink: '#E9EEF2', muted: '#9097A0', accent: '#7E9AB2' },
    display: { wdth: 75, wght: 750 },
    grain: 0.14,
  },
  digital: {
    id: 'digital',
    palette: { bg: '#060A18', ink: '#DDE6FF', muted: '#8593B8', accent: '#4D86FF' },
    display: { wdth: 100, wght: 600 },
    grain: 0.08,
  },
  connected: {
    id: 'connected',
    palette: { bg: '#03121A', ink: '#D9F6FA', muted: '#86AAB6', accent: '#3FD5E8' },
    display: { wdth: 115, wght: 450 },
    grain: 0.04,
  },
  intelligence: {
    id: 'intelligence',
    palette: { bg: '#0A0720', ink: '#ECE8FF', muted: '#9C95C8', accent: '#9B74FF' },
    display: { wdth: 130, wght: 300 },
    grain: 0.02,
  },
  next: {
    id: 'next',
    palette: { bg: '#000000', ink: '#FFFFFF', muted: '#8C8C8C', accent: '#D4D4D4' },
    display: { wdth: 150, wght: 150 },
    grain: 0,
  },
}

/** CSS custom properties for an era, ready for GSAP or inline styles. */
export function eraVars(era: Era): Record<string, string | number> {
  return {
    '--bg': era.palette.bg,
    '--ink': era.palette.ink,
    '--muted': era.palette.muted,
    '--accent': era.palette.accent,
    '--grain-opacity': era.grain,
  }
}
