import { LocaleProvider } from '../i18n/LocaleProvider'
import { Experience } from './Experience'
import { ScrollProvider } from './providers/ScrollProvider'
import { SoundProvider } from './providers/SoundProvider'

/** Application shell. IntroProvider and AudioController join in Phase 2. */
export function App() {
  return (
    <LocaleProvider>
      <SoundProvider>
        <ScrollProvider>
          <Experience />
        </ScrollProvider>
      </SoundProvider>
    </LocaleProvider>
  )
}
