import { LEGACY_CARD_IDS } from '../data/legacyCardIds'
import type { Deal, Game, Player, Settings } from '../types/game'
import { LANGUAGES, type Language } from '../types/language'
import { hasCard } from './cards'
import { createGame } from './game'
import { validatePlayers } from './validatePlayers'

export type SavedState = {
  /** Null until the players are known. */
  game: Game | null
  settings: Settings
}

export function createState(language: Language): SavedState {
  return { game: null, settings: { language, festive: false, sound: true } }
}

type Json = Record<string, unknown>

const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null
const isIndex = (value: unknown): value is number => Number.isInteger(value) && Number(value) >= 0
const isList = <T>(value: unknown, isItem: (item: unknown) => item is T): value is T[] =>
  Array.isArray(value) && value.every(isItem)
const isString = (value: unknown): value is string => typeof value === 'string'
const isPlayer = (value: unknown): value is Player =>
  isObject(value) && isIndex(value.id) && isString(value.name)
const isDeal = (value: unknown): value is Deal =>
  isObject(value) &&
  isString(value.cardId) &&
  // A card can have been removed from the deck since the game was saved.
  hasCard(value.cardId) &&
  [value.readerId, value.aId, value.bId].every(isIndex)

function isGame(value: unknown): value is Game {
  return (
    isObject(value) &&
    isList(value.players, isPlayer) &&
    validatePlayers(value.players.map(({ name }) => name)) === null &&
    isList(value.formerPlayers, isPlayer) &&
    isIndex(value.firstNumber) &&
    isList(value.deals, isDeal) &&
    isIndex(value.index) &&
    value.index < value.deals.length &&
    isList(value.seenCardIds, isString)
  )
}

function parse(text: string | null): unknown {
  try {
    return text === null ? null : JSON.parse(text)
  } catch {
    return null
  }
}

/** Reads a save. The parts that cannot be used are replaced by those of a new state. */
export function parseSavedState(text: string | null, language: Language): SavedState | null {
  const data = parse(text)
  if (!isObject(data)) return null
  const settings = isObject(data.settings) ? data.settings : {}
  return {
    game: isGame(data.game) ? data.game : null,
    settings: {
      language: LANGUAGES.find((known) => known === settings.language) ?? language,
      festive: settings.festive === true,
      sound: settings.sound !== false,
    },
  }
}

/**
 * Reads a save of the first version of the game. It kept texts instead of card ids, so the
 * game goes on at the same number with a new card, and without the rule in progress.
 * This version was only in French, and counted sips unless told otherwise: points are the rule now.
 */
export function parseLegacyState(text: string | null): SavedState | null {
  const data = parse(text)
  if (!isObject(data) || !isList(data.players, isString)) return null
  const settings: Settings = { language: 'fr', festive: false, sound: data.mute !== true }

  // The first version saved a game with these names before asking for the real ones.
  const isPlaceholder = data.players.every((name, index) => name === `Joueur ${index + 1}`)
  if (isPlaceholder || validatePlayers(data.players) !== null) return { game: null, settings }

  const first = isIndex(data.first) ? data.first : 1
  const firstNumber = Math.max(1, first + (isIndex(data.i) ? data.i : 0))
  const seenCardIds = (isList(data.seen, isIndex) ? data.seen : []).flatMap(
    (position) => LEGACY_CARD_IDS[position] ?? [],
  )
  return { game: createGame(data.players, { firstNumber, seenCardIds }), settings }
}
