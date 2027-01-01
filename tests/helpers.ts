import { createGame } from '../src/game/game'
import type { Deal, Game, Random, Settings } from '../src/types/game'

export const settings: Settings = { language: 'fr', alcoholFree: false, sound: true }

export const NAMES = ['Ada', 'Bob', 'Cleo', 'Dan']

/** The same numbers at every run, so that a failing test can be reproduced. */
export function seededRandom(seed: number): Random {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 2 ** 32
    return state / 2 ** 32
  }
}

/** A game showing the last of the given cards. {A} is Bob and {B} is Cleo, unless specified. */
export function gameWith(cardIds: string[], deal: Partial<Deal> = {}): Game {
  return {
    ...createGame(NAMES),
    deals: cardIds.map((cardId) => ({ cardId, readerId: 0, aId: 1, bId: 2, ...deal })),
    index: cardIds.length - 1,
    seenCardIds: cardIds,
  }
}
