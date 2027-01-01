import { BREAK_CARDS } from '../data/cards'
import type { CardDefinition } from '../types/card'
import type { Game, Random } from '../types/game'
import { getCard } from './cards'

/** Number of cards from one break to the next. */
const MIN_GAP = 8
const MAX_GAP = 20
/** After a gap shorter than this one, the next gap is at least this long. */
const COMFORTABLE_GAP = 12
/** A break comes back only after this number of other ones. */
const RECENT_BREAKS = 3

const isBreak = (cardId: string) => getCard(cardId).kind === 'eau'

/** Decides whether the card at position `game.index` is a break. */
export function isBreakDue(game: Game, random: Random): boolean {
  // Replacing a card must not turn it into a break, nor a break into another card.
  const current = game.deals[game.index]
  if (current) return isBreak(current.cardId)

  // The first gap is counted from the start of the game, as if a break came just before.
  const breaks = game.deals.flatMap(({ cardId }, index) => (isBreak(cardId) ? [index] : []))
  const [last, previous = -Infinity] = [-1, ...breaks].reverse()
  const gap = game.index - last
  const minGap = last - previous < COMFORTABLE_GAP ? COMFORTABLE_GAP : MIN_GAP
  if (gap < minGap) return false

  // One chance out of the gaps still possible: all of them are equally likely.
  return random() * (MAX_GAP - gap + 1) < 1
}

export function drawBreak(game: Game, random: Random): CardDefinition {
  const recent = game.deals
    .slice(0, game.index)
    .map(({ cardId }) => cardId)
    .filter(isBreak)
    .slice(-RECENT_BREAKS)
  const pool = BREAK_CARDS.filter(({ id }) => !recent.includes(id))
  return pool[Math.floor(random() * pool.length)]
}
