import { CARDS, BREAK_CARDS } from '../data/cards'
import type { CardDefinition, CardText } from '../types/card'
import type { Settings } from '../types/game'

const cardsById = new Map([...CARDS, ...BREAK_CARDS].map((card) => [card.id, card]))

export function hasCard(id: string): boolean {
  return cardsById.has(id)
}

export function getCard(id: string): CardDefinition {
  const card = cardsById.get(id)
  if (!card) throw new Error(`Unknown card: ${id}`)
  return card
}

/** The texts of a card for the language and the mode of the game. */
export function getCardText(card: CardDefinition, { language, festive }: Settings): CardText {
  return ((festive && card.festive) || card)[language]
}

/** Every text of a card that can name players. */
export function getTexts({ text, outcomes, rule = '', mission = '' }: CardText): string[] {
  return [text, ...outcomes, rule, mission]
}

/** The tests check that a card names the same players in every language. */
export function mentions(card: CardDefinition, placeholder: '{A}' | '{B}'): boolean {
  return getTexts(card.fr).some((text) => text.includes(placeholder))
}
