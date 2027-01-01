import { CARDS, BREAK_CARDS } from '../../src/data/cards'
import { LEGACY_CARD_IDS } from '../../src/data/legacyCardIds'
import { getTexts, hasCard } from '../../src/game/cards'
import { formatText } from '../../src/game/formatText'
import type { CardDefinition, CardText } from '../../src/types/card'
import { LANGUAGES } from '../../src/types/language'
import { settings } from '../helpers'

/** The festive texts are checked like those of any other card. */
const festiveCards = BREAK_CARDS.flatMap((card) => (card.festive ? [{ ...card, ...card.festive }] : []))
const allCards = [...CARDS, ...BREAK_CARDS, ...festiveCards]

/** The ids of the cards that break a condition, to name them when a test fails. */
const findInvalid = (isValid: (card: CardDefinition) => boolean) =>
  allCards.filter((card) => !isValid(card)).map(({ id }) => id)

it('gives every card a unique id', () => {
  expect(new Set([...CARDS, ...BREAK_CARDS].map(({ id }) => id)).size).toBe(
    CARDS.length + BREAK_CARDS.length,
  )
})

it('still knows the order of the cards of the first version', () => {
  expect(LEGACY_CARD_IDS).toHaveLength(141)
  expect(LEGACY_CARD_IDS[0]).toBe('le-naufrage')
  expect(LEGACY_CARD_IDS.some(hasCard)).toBe(true)
})

it('names the same players in every language', () => {
  const getPlayers = (text: CardText) =>
    ['{A}', '{B}'].filter((player) => getTexts(text).some((part) => part.includes(player)))
  expect(findInvalid(({ fr, en }) => `${getPlayers(fr)}` === `${getPlayers(en)}`)).toEqual([])
})

it('gives the same amounts in every language', () => {
  const getAmounts = ({ outcomes }: CardText) =>
    outcomes.map((outcome) => `${outcome.match(/\{\d+g\}/g)}`).join()
  expect(findInvalid(({ fr, en }) => getAmounts(fr) === getAmounts(en))).toEqual([])
})

describe.each(LANGUAGES)('in %s', (language) => {
  it('only mentions drinks on the breaks of the festive mode', () => {
    const drinks = /\beau\b|trinqu|alcool|\bwater\b|cheers|alcohol/i
    const invalid = [...CARDS, ...BREAK_CARDS].filter((card) =>
      getTexts(card[language]).some((text) => drinks.test(text)),
    )
    expect(invalid.map(({ id }) => id)).toEqual([])
    expect(BREAK_CARDS.every(({ festive }) => festive !== undefined)).toBe(true)
  })

  it('has the texts that its rule and its action need', () => {
    const invalid = findInvalid((card) => {
      const { rule, mission, answer, draw } = card[language]
      return (
        (card.kind === 'regle') === (card.ruleDuration !== undefined) &&
        (card.ruleDuration !== undefined) === (rule !== undefined) &&
        (card.action === 'secret') === (mission !== undefined) &&
        (card.action === 'reveal') === (answer !== undefined) &&
        (card.action === 'pickOption') === (draw !== undefined && draw.options.length > 1)
      )
    })
    expect(invalid).toEqual([])
  })

  it('only uses known placeholders', () => {
    const invalid = findInvalid((card) =>
      getTexts(card[language]).every(
        (text) => !/[{}]/.test(formatText(text, { ...settings, language }, { a: 'Ada', b: 'Bob' })),
      ),
    )
    expect(invalid).toEqual([])
  })

  it('writes every amount as a placeholder, to count points or sips', () => {
    const invalid = findInvalid((card) =>
      getTexts(card[language]).every((text) => !/gorgée|\bsips?\b(?!\})/.test(text)),
    )
    expect(invalid).toEqual([])
  })

  it('says who takes or gives out each amount', () => {
    const verbs = /(pren|distribu|take|give)[^:/]*\{\d+g\}/
    const invalid = findInvalid((card) =>
      card[language].outcomes.every((outcome) => !outcome.includes('g}') || verbs.test(outcome)),
    )
    expect(invalid).toEqual([])
  })
})
