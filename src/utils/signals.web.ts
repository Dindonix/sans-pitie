import { Vibration } from 'react-native'
import type { Signal } from '../types/signal'

const VIBRATION_MS = 400

/** Starting frequency, in hertz. The same sounds are in `assets/sounds` for iOS and Android. */
const frequencies: Record<Signal, number> = {
  picked: 660,
  exploded: 220,
  timeUp: 440,
}

let context: AudioContext | undefined

/**
 * Must be called while handling a press: browsers only allow sound after one, and the
 * signals come several seconds later. This is why the web does not use audio files.
 */
export function prepareSounds(): void {
  try {
    context ??= new AudioContext()
    context.resume().catch(() => {})
  } catch {
    // No sound on this browser.
  }
}

export function playSignal(signal: Signal, sound: boolean): void {
  Vibration.vibrate(VIBRATION_MS)
  if (!sound || !context) return

  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const now = context.currentTime
  oscillator.type = 'square'
  oscillator.frequency.setValueAtTime(frequencies[signal], now)
  oscillator.frequency.exponentialRampToValueAtTime(frequencies[signal] / 4, now + 0.6)
  gain.gain.setValueAtTime(0.2, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start()
  oscillator.stop(now + 0.7)
}
