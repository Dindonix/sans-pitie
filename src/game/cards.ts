import { CARDS, WATER_CARDS } from '../data/cards'
import type { CardDefinition, CardText } from '../types/card'

const cardsById = new Map([...CARDS, ...WATER_CARDS].map((card) => [card.id, card]))

export function hasCard(id: string): boolean {
  return cardsById.has(id)
}

export function getCard(id: string): CardDefinition {
  const card = cardsById.get(id)
  if (!card) throw new Error(`Unknown card: ${id}`)
  return card
}

/** Every text of a card that can name players. */
export function getTexts({ text, outcomes, rule = '', mission = '' }: CardText): string[] {
  return [text, ...outcomes, rule, mission]
}

/** The tests check that a card names the same players in every language. */
export function mentions(card: CardDefinition, placeholder: '{A}' | '{B}'): boolean {
  return getTexts(card.fr).some((text) => text.includes(placeholder))
}
