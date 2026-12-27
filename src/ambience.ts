type Levels = [mountain: number, coast: number, forest: number]

function createSoundscape() {
  const context = new AudioContext({ latencyHint: 'playback' })
  const output = context.createGain()
  output.gain.value = 0
  output.connect(context.destination)
  const mix = new Map<AudioParam, Levels>()

  // Keep the slow swells running independently of the scene crossfade.
  function layer(source: AudioNode, levels: Levels, rate: number, depth: number) {
    const volume = context.createGain()
    const swell = context.createGain()
    const modulation = context.createOscillator()
    const amount = context.createGain()
    modulation.frequency.value = rate
    amount.gain.value = depth
    modulation.connect(amount).connect(swell.gain)
    modulation.start()
    source.connect(swell).connect(volume).connect(output)
    volume.gain.value = 0
    mix.set(volume.gain, levels)
  }

  const noise = context.createBuffer(2, 22050 * 11, 22050)
  for (let channel = 0; channel < noise.numberOfChannels; channel++) {
    const samples = noise.getChannelData(channel)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  }
  const air = context.createBufferSource()
  air.buffer = noise
  air.loop = true
  const wind = context.createBiquadFilter()
  wind.type = 'lowpass'
  wind.frequency.value = 430
  wind.Q.value = -5
  const spray = context.createBiquadFilter()
  spray.type = 'bandpass'
  spray.frequency.value = 1150
  spray.Q.value = 0.85
  layer(air.connect(wind), [0.12, 0.1, 0.055], 0.047, 0.4)
  layer(air.connect(spray), [0.009, 0.067, 0.005], 0.105, 0.83)
  air.start()

  function tone(hz: number, levels: Levels, rate: number) {
    const note = context.createOscillator()
    note.frequency.value = hz
    layer(note, levels, rate, 0.6)
    note.start()
  }
  // Shared D and A let the upper voices change without bending the pitch.
  tone(146.83, [0.012, 0.009, 0.01], 0.027)
  tone(220, [0.008, 0.006, 0.008], 0.041)
  tone(293.66, [0.003, 0.005, 0], 0.062)
  tone(329.63, [0.004, 0, 0.005], 0.033)
  tone(369.99, [0, 0.002, 0.004], 0.051)

  return {
    context,
    volume: output.gain,
    blend(scene: number) {
      for (const [gain, levels] of mix) {
        gain.setTargetAtTime(levels[scene] ?? levels[0], context.currentTime, 0.55)
      }
    },
  }
}

export class Ambience {
  private sound: ReturnType<typeof createSoundscape> | undefined
  private scene = 0
  private enabled = false
  private pauseTimer?: number

  setScene(scene: number) {
    this.scene = scene
    this.sound?.blend(scene)
  }

  async setEnabled(enabled: boolean): Promise<void> {
    if (enabled && !this.sound) {
      this.sound = createSoundscape()
      this.sound.blend(this.scene)
      document.addEventListener('visibilitychange', this.onVisibility)
    }
    this.enabled = enabled
    await this.sync()
  }

  private onVisibility = () => {
    void this.sync()
  }

  private async sync() {
    const audio = this.sound
    if (!audio) return
    const { context, volume } = audio
    window.clearTimeout(this.pauseTimer)
    if (this.enabled && !document.hidden) {
      volume.setTargetAtTime(1, context.currentTime, 0.2)
      await context.resume()
    } else {
      volume.setTargetAtTime(0, context.currentTime, 0.045)
      this.pauseTimer = window.setTimeout(() => void context.suspend(), 350)
    }
  }

  dispose() {
    document.removeEventListener('visibilitychange', this.onVisibility)
    window.clearTimeout(this.pauseTimer)
    if (!this.sound) return
    const { context, volume } = this.sound
    volume.setTargetAtTime(0, context.currentTime, 0.01)
    window.setTimeout(() => void context.close(), 80)
    this.sound = undefined
    this.enabled = false
  }
}
