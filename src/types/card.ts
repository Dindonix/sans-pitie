import type { Language } from './language'

export type CardKind = 'vote' | 'duel' | 'verite' | 'regle' | 'defi' | 'eau'

/** The texts of a card in one language. They can contain placeholders, see `data/cards`. */
export type CardText = {
  title: string
  text: string
  outcomes: string[]
  /** Reminder shown while the rule applies. Goes with `ruleDuration`. */
  rule?: string
  /** Goes with the `secret` action. */
  mission?: string
  /** Goes with the `reveal` action. */
  answer?: string
  /** Goes with the `pickOption` action. */
  draw?: { label: string; options: string[] }
}

/** A card of the deck, in every language. */
export type CardDefinition = {
  id: string
  kind: CardKind
  /** Seconds. */
  timer?: number
  /** Number of cards, after this one, during which its rule applies. */
  ruleDuration?: number
  /** What the button at the bottom of the card does. */
  action?: 'pickPlayer' | 'pickOption' | 'bomb' | 'secret' | 'reveal'
  /** Texts that replace the others in the festive mode. */
  festive?: Record<Language, CardText>
} & Record<Language, CardText>

export type CardAction =
  | { type: 'pickPlayer' }
  | { type: 'pickOption'; label: string; options: string[] }
  | { type: 'bomb' }
  | { type: 'secret'; mission: string }
  | { type: 'reveal'; answer: string }

/** A card ready to be displayed: in one language, with the names of the players. */
export type CardView = {
  kind: CardKind
  title: string
  text: string
  outcomes: string[]
  timer?: number
  ruleDuration?: number
  action?: CardAction
}
