import type { Language } from './language'

export type Player = {
  id: number
  name: string
}

/** A card given to a reader. Players are stored by id, so renaming one updates every text. */
export type Deal = {
  cardId: string
  readerId: number
  /** Players standing for {A} and {B} in the texts of the card. */
  aId: number
  bId: number
}

export type Game = {
  players: Player[]
  /** Players who left, still named on the cards already played. */
  formerPlayers: Player[]
  /** Number of the first card in `deals`. */
  firstNumber: number
  deals: Deal[]
  /** Position in `deals` of the card on screen. */
  index: number
  /** Cards already drawn, oldest first, kept from one game to the next. */
  seenCardIds: string[]
}

export type Settings = {
  language: Language
  /** Counts points instead of sips. */
  alcoholFree: boolean
  sound: boolean
}

/** A name typed in the players form. `id` is null for a new player. */
export type PlayerEntry = {
  id: number | null
  name: string
}

/** Returns a number in [0, 1[, like Math.random. */
export type Random = () => number
