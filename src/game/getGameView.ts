import type { CardAction, CardDefinition, CardText, CardView } from '../types/card'
import type { Deal, Game, Settings } from '../types/game'
import { getCard, getCardText } from './cards'
import { formatText } from './formatText'
import { getActiveRules, getEndedRule, type PlacedRule } from './rules'

export type RuleView = {
  /** Number of the card that started the rule. */
  id: number
  label: string
  help: string
  /** Cards left, including the one on screen. */
  remaining: number
}

export type GameView = {
  number: number
  reader: string
  card: CardView
  rules: RuleView[]
  endedRule?: string
}

function getAction(
  action: CardDefinition['action'],
  { draw = { label: '', options: [] }, mission = '', answer = '' }: CardText,
  format: (text: string) => string,
): CardAction | undefined {
  switch (action) {
    case 'pickOption':
      return { type: action, ...draw }
    case 'secret':
      return { type: action, mission: format(mission) }
    case 'reveal':
      return { type: action, answer }
    case undefined:
      return undefined
    default:
      return { type: action }
  }
}

/** Everything the page displays, ready to be read by the players. */
export function getGameView(game: Game, settings: Settings): GameView {
  const number = game.firstNumber + game.index
  const deal = game.deals[game.index]

  const getName = (id: number) =>
    [...game.players, ...game.formerPlayers].find((player) => player.id === id)?.name ?? ''
  const formatFor =
    ({ aId, bId }: Deal) =>
    (text: string) =>
      formatText(text, settings, { a: getName(aId), b: getName(bId) })

  function getCardView(source: Deal): CardView {
    const definition = getCard(source.cardId)
    const { kind, timer, ruleDuration, action } = definition
    const text = getCardText(definition, settings)
    const format = formatFor(source)
    return {
      kind,
      timer,
      ruleDuration,
      title: text.title,
      text: format(text.text),
      outcomes: text.outcomes.map(format),
      action: getAction(action, text, format),
    }
  }

  const getLabel = ({ deal: source }: PlacedRule) =>
    formatFor(source)(getCardText(getCard(source.cardId), settings).rule ?? '')

  function getRuleView(rule: PlacedRule): RuleView {
    const { text, outcomes } = getCardView(rule.deal)
    return {
      id: rule.start,
      label: getLabel(rule),
      help: `${text} ${outcomes.join('. ')}.`,
      remaining: rule.end - number + 1,
    }
  }

  const ended = getEndedRule(game, number)
  return {
    number,
    reader: getName(deal.readerId),
    card: getCardView(deal),
    rules: getActiveRules(game, number).map(getRuleView),
    endedRule: ended && getLabel(ended),
  }
}
