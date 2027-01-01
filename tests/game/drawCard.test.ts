import { CARDS } from '../../src/data/cards'
import { getCard } from '../../src/game/cards'
import { createGame, goToNext } from '../../src/game/game'
import { getRules } from '../../src/game/rules'
import type { Game } from '../../src/types/game'
import { NAMES, seededRandom } from '../helpers'

function play(count: number, seed: number): Game {
  const random = seededRandom(seed)
  let game = createGame(NAMES, {}, random)
  while (game.deals.length < count) game = goToNext(game, random)
  return game
}

const seeds = [1, 2, 3, 4, 5]
const getCards = (game: Game) => game.deals.map(({ cardId }) => getCard(cardId))

it.each(seeds)('deals a break every 8 cards, and only then (seed %i)', (seed) => {
  getCards(play(80, seed)).forEach((card, index) => {
    expect(card.kind === 'eau').toBe((index + 1) % 8 === 0)
  })
})

it.each(seeds)('does not repeat a card before the deck runs out (seed %i)', (seed) => {
  const ids = getCards(play(120, seed))
    .filter(({ kind }) => kind !== 'eau')
    .map(({ id }) => id)
  expect(new Set(ids).size).toBe(ids.length)
})

it.each(seeds)('never deals two cards of the same kind in a row (seed %i)', (seed) => {
  const kinds = getCards(play(60, seed)).map(({ kind }) => kind)
  expect(kinds.filter((kind, index) => kind === kinds[index - 1])).toEqual([])
})

it.each(seeds)('never applies two rules at once (seed %i)', (seed) => {
  const rules = getRules(play(300, seed))
  expect(rules.length).toBeGreaterThan(1)
  rules.slice(1).forEach(({ start }, index) => expect(start).toBeGreaterThan(rules[index].end))
})

it('goes on once every card has been seen', () => {
  const seenCardIds = CARDS.map(({ id }) => id)
  const game = createGame(NAMES, { seenCardIds }, seededRandom(1))
  expect(seenCardIds.slice(-40)).not.toContain(game.deals[0].cardId)
  expect(game.seenCardIds).toHaveLength(41)
})
