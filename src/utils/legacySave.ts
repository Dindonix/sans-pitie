import { Platform } from 'react-native'

const LEGACY_KEY = 'sans-pitie-v2'

/** The first version of the game only existed on the web. */
export function readLegacySave(): string | null {
  return Platform.OS === 'web' ? window.localStorage.getItem(LEGACY_KEY) : null
}
