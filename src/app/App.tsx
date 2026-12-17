import { LocaleProvider } from '../i18n/LocaleProvider'
import { Experience } from './Experience'
import { IntroProvider } from './providers/IntroProvider'
import { ScrollProvider } from './providers/ScrollProvider'
import { SoundProvider } from './providers/SoundProvider'

/** Application shell. */
export function App() {
  return (
    <LocaleProvider>
      <SoundProvider>
        <IntroProvider>
          <ScrollProvider>
            <Experience />
          </ScrollProvider>
        </IntroProvider>
      </SoundProvider>
    </LocaleProvider>
  )
}
