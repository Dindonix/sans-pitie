import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  createState,
  parseLegacyState,
  parseSavedState,
  type SavedState,
} from '../game/savedState'
import { detectLanguage } from './detectLanguage'
import { readLegacySave } from './legacySave'

// The game was first called "Sans pitié": a new key would lose the saved games.
const KEY = 'sans-pitie-v3'

/** The game must stay playable when the storage is full, blocked or damaged. */
export async function loadState(): Promise<SavedState> {
  const language = detectLanguage()
  try {
    const saved = parseSavedState(await AsyncStorage.getItem(KEY), language)
    return saved ?? parseLegacyState(readLegacySave()) ?? createState(language)
  } catch {
    return createState(language)
  }
}

export async function saveState(state: SavedState): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Nothing to do: the game goes on, without being saved.
  }
}
