import { CARDS, WATER_CARDS } from '../data/cards'
import type { CardDefinition } from '../types/card'
import type { Game, Random } from '../types/game'
import { getCard } from './cards'
import { getRules } from './rules'

const WATER_EVERY = 8
/** Under this number of available cards, the oldest ones come back in the deck. */
const MIN_POOL = 6
const SEEN_KEPT = 40

type Draw = {
  card: CardDefinition
  seenCardIds: string[]
}

/** Draws the card for position `game.index`, whether or not there is already one there. */
export function drawCard(game: Game, random: Random): Draw {
  const number = game.firstNumber + game.index
  if (number % WATER_EVERY === 0) {
    const card = WATER_CARDS[(number / WATER_EVERY) % WATER_CARDS.length]
    return { card, seenCardIds: game.seenCardIds }
  }

  // The card being replaced must not count, nor its rule.
  const otherRules = getRules(game).filter(({ start }) => start !== number)
  const ruleIsActive = otherRules.some(({ end }) => end >= number)
  const ruleIsRecent = otherRules.some(({ end }) => end >= number - 3)
  const past = game.deals.slice(0, game.index).map(({ cardId }) => getCard(cardId))
  const last = (count: number) => past.slice(-count)

  // Two rules never overlap, and a card comes back only once the deck runs out.
  const getPool = (seen: string[]) =>
    CARDS.filter(({ id, ruleDuration }) => !seen.includes(id) && !(ruleDuration && ruleIsActive))

  let seenCardIds = game.seenCardIds
  let pool = getPool(seenCardIds)
  if (pool.length < MIN_POOL) {
    seenCardIds = seenCardIds.slice(-SEEN_KEPT)
    pool = getPool(seenCardIds)
  }

  // Wishes, most important first. One that would leave no card is ignored.
  const wishes: ((card: CardDefinition) => boolean)[] = [
    ({ fr }) => !last(15).some((card) => card.fr.title === fr.title),
    ({ kind }) => !last(1).some((card) => card.kind === kind),
    ({ action }) => !action || !last(3).some((card) => card.action),
    ({ action }) => !action || !last(9).some((card) => card.action === action),
    ({ kind }) => !last(2).some((card) => card.kind === kind),
    ({ ruleDuration }) => !ruleDuration || !ruleIsRecent,
    ({ timer }) => !timer || !last(1).some((card) => card.timer),
  ]
  for (const wish of wishes) {
    const preferred = pool.filter(wish)
    if (preferred.length > 0) pool = preferred
  }

  const card = pool[Math.floor(random() * pool.length)]
  return { card, seenCardIds: [...seenCardIds, card.id] }
}
