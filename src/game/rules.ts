import type { Deal, Game } from '../types/game'
import { getCard, mentions } from './cards'

export type PlacedRule = {
  deal: Deal
  /** Number of the card that started the rule. */
  start: number
  /** Number of the last card the rule applies to. */
  end: number
}

/**
 * Rules started by the cards of the game. They are computed from the cards, never stored:
 * swapping a card or removing a player therefore removes their rule too.
 */
export function getRules({ deals, firstNumber, players }: Game): PlacedRule[] {
  const isPlaying = (id: number) => players.some((player) => player.id === id)

  return deals.flatMap((deal, index) => {
    const card = getCard(deal.cardId)
    if (card.ruleDuration === undefined) return []
    if (mentions(card, '{A}') && !isPlaying(deal.aId)) return []
    if (mentions(card, '{B}') && !isPlaying(deal.bId)) return []
    const start = firstNumber + index
    return [{ deal, start, end: start + card.ruleDuration }]
  })
}

/** Rules to follow during card `number`, except the one this card starts. */
export function getActiveRules(game: Game, number: number): PlacedRule[] {
  return getRules(game).filter(({ start, end }) => start < number && end >= number)
}

/** The rule that stopped just before card `number`. */
export function getEndedRule(game: Game, number: number): PlacedRule | undefined {
  return getRules(game).find(({ end }) => end === number - 1)
}
