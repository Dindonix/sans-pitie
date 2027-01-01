import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio'
import { Vibration } from 'react-native'
import type { Signal } from '../types/signal'

const VIBRATION_MS = 400

const sources: Record<Signal, number> = {
  picked: require('../../assets/sounds/picked.wav'),
  exploded: require('../../assets/sounds/exploded.wav'),
  timeUp: require('../../assets/sounds/timeUp.wav'),
}

let players: Record<Signal, AudioPlayer> | undefined

/** Loads the sounds ahead, so that they start on time. See `signals.web.ts` for the web. */
export function prepareSounds(): void {
  if (players) return
  // The sounds of the game must not stop the music of the party.
  setAudioModeAsync({ interruptionMode: 'mixWithOthers' }).catch(() => {})
  players = {
    picked: createAudioPlayer(sources.picked),
    exploded: createAudioPlayer(sources.exploded),
    timeUp: createAudioPlayer(sources.timeUp),
  }
}

export function playSignal(signal: Signal, sound: boolean): void {
  Vibration.vibrate(VIBRATION_MS)
  const player = players?.[signal]
  if (!sound || !player) return
  player.seekTo(0).catch(() => {})
  player.play()
}
