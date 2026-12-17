import type { EraId } from '../../../data/eras'
import { ComponentAssembly } from './ComponentAssembly'
import { ConnectedNetwork } from './ConnectedNetwork'
import { CrtSequence } from './CrtSequence'
import { IntelligenceNetwork } from './IntelligenceNetwork'

/**
 * The orchestrated moment of each chapter (docs/ANIMATION_PLAN.md §4).
 * THE ORIGIN's moment is its horizontal chronology (HorizontalChronology);
 * WHAT COMES NEXT? closes in the Closing component.
 */
export function ChapterMoment({ chapter }: { chapter: EraId }) {
  switch (chapter) {
    case 'machines':
      return <ComponentAssembly />
    case 'digital':
      return <CrtSequence />
    case 'connected':
      return <ConnectedNetwork />
    case 'intelligence':
      return <IntelligenceNetwork />
    default:
      return null
  }
}
