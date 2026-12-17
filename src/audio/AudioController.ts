/**
 * Audio controller (docs/TECHNICAL_ARCHITECTURE.md §8).
 *
 * All intro sounds are synthesised with the Web Audio API (no audio files):
 * room tone, CRT hum and whine, analog static and a pass-through whoosh.
 *
 * Browsers block audio until a user gesture, so nothing is created until
 * `unlock()` runs inside a click. The intro sets *target levels* for each
 * layer at any time; if sound is enabled later, playback starts from the
 * current targets, so turning sound on mid-intro just works.
 */

type Layer = 'room' | 'hum' | 'static'

const MASTER_LEVEL = 0.9
const RAMP = 0.2

class AudioControllerImpl {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private layers = new Map<Layer, GainNode>()
  private sources: AudioScheduledSourceNode[] = []
  private targets: Record<Layer, number> = { room: 0, hum: 0, static: 0 }
  private enabled = false

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return
      if (document.hidden) void this.ctx.suspend()
      else if (this.enabled) void this.ctx.resume()
    })
  }

  /** Must be called from a user gesture (click / key press). */
  unlock(): void {
    if (!this.ctx) {
      const Ctor = window.AudioContext
      if (!Ctor) return
      this.ctx = new Ctor()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0
      this.master.connect(this.ctx.destination)
      this.buildLayers()
    }
    void this.ctx.resume()
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled
    if (enabled) this.unlock()
    if (!this.ctx || !this.master) return
    const now = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(now)
    this.master.gain.setTargetAtTime(enabled ? MASTER_LEVEL : 0, now, RAMP / 3)
  }

  /** Set the target level of a layer (0–1), with a smooth ramp. */
  setLayer(layer: Layer, level: number, seconds = 0.6): void {
    this.targets[layer] = level
    const node = this.layers.get(layer)
    if (!this.ctx || !node) return
    const now = this.ctx.currentTime
    node.gain.cancelScheduledValues(now)
    node.gain.setTargetAtTime(level, now, Math.max(seconds, 0.01) / 3)
  }

  /** Short percussive click (CRT power switch). */
  click(): void {
    if (!this.ctx || !this.master) return
    const ctx = this.ctx
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.004))
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const gain = ctx.createGain()
    gain.gain.value = 0.5
    src.connect(gain).connect(this.master)
    src.start()
  }

  /** Filtered noise sweep: the camera passing through the screen. */
  whoosh(duration = 0.7): void {
    if (!this.ctx || !this.master) return
    const ctx = this.ctx
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer(duration + 0.1)
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 0.8
    const now = ctx.currentTime
    filter.frequency.setValueAtTime(300, now)
    filter.frequency.exponentialRampToValueAtTime(5000, now + duration)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.35, now + duration * 0.6)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    src.connect(filter).connect(gain).connect(this.master)
    src.start()
    src.stop(now + duration + 0.1)
  }

  /** Fade every layer out (end of intro, skip, replay reset). */
  silenceLayers(seconds = 0.8): void {
    for (const layer of ['room', 'hum', 'static'] as Layer[]) this.setLayer(layer, 0, seconds)
  }

  private buildLayers(): void {
    const ctx = this.ctx!
    const master = this.master!

    const makeLayer = (layer: Layer) => {
      const g = ctx.createGain()
      g.gain.value = this.targets[layer]
      g.connect(master)
      this.layers.set(layer, g)
      return g
    }

    // Room tone: very low, dark filtered noise.
    const room = ctx.createBufferSource()
    room.buffer = this.noiseBuffer(4)
    room.loop = true
    const roomFilter = ctx.createBiquadFilter()
    roomFilter.type = 'lowpass'
    roomFilter.frequency.value = 180
    room.connect(roomFilter).connect(makeLayer('room'))

    // CRT: mains hum plus the faint high whine of a flyback transformer.
    const humLayer = makeLayer('hum')
    const hum = ctx.createOscillator()
    hum.frequency.value = 50
    const humGain = ctx.createGain()
    humGain.gain.value = 0.25
    hum.connect(humGain).connect(humLayer)
    const whine = ctx.createOscillator()
    whine.frequency.value = 15_734
    const whineGain = ctx.createGain()
    whineGain.gain.value = 0.015
    whine.connect(whineGain).connect(humLayer)

    // Analog static: white noise band-limited like a TV speaker.
    const stat = ctx.createBufferSource()
    stat.buffer = this.noiseBuffer(3)
    stat.loop = true
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 400
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 6500
    const statGain = ctx.createGain()
    statGain.gain.value = 0.35
    stat.connect(hp).connect(lp).connect(statGain).connect(makeLayer('static'))

    this.sources = [room, hum, whine, stat]
    for (const s of this.sources) s.start()
  }

  private noiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    return buffer
  }
}

export const AudioController = new AudioControllerImpl()
