import { CARDS } from '../../src/data/cards'
import { getCard } from '../../src/game/cards'
import { createGame, goToNext, swapCard } from '../../src/game/game'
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

describe.each(seeds)('breaks (seed %i)', (seed) => {
  const cards = getCards(play(600, seed))
  const positions = cards.flatMap(({ kind }, index) => (kind === 'eau' ? [index + 1] : []))
  const gaps = positions.map((position, index) => position - (positions[index - 1] ?? 0))

  it('come at random, 8 to 20 cards apart', () => {
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(8)
    expect(Math.max(...gaps)).toBeLessThanOrEqual(20)
    expect(new Set(gaps).size).toBeGreaterThan(5)
  })

  it('are never close twice in a row', () => {
    expect(gaps.filter((gap, index) => gap < 12 && gaps[index - 1] < 12)).toEqual([])
  })

  it('differ from the last three', () => {
    const ids = positions.map((position) => cards[position - 1].id)
    expect(ids.filter((id, index) => ids.slice(Math.max(0, index - 3), index).includes(id))).toEqual([])
  })
})

it('never deals two close breaks at the start of a game', () => {
  const random = seededRandom(1)
  const tooClose: string[] = []
  for (let i = 0; i < 200; i++) {
    let game = createGame(NAMES, {}, random)
    while (game.deals.length < 23) game = goToNext(game, random)
    const kinds = getCards(game).map(({ kind }) => kind)
    const first = kinds.indexOf('eau') + 1
    const second = kinds.indexOf('eau', first) + 1
    if (first < 12 && second > 0 && second - first < 12) tooClose.push(`${first}, ${second}`)
  }
  expect(tooClose).toEqual([])
})

it('never turns a swapped card into a break', () => {
  const random = seededRandom(3)
  const game = play(8, 1)
  const before = { ...game, deals: game.deals.map((deal) => ({ ...deal, cardId: 'le-naufrage' })) }
  for (let i = 0; i < 100; i++) {
    const { deals, index } = swapCard(before, random)
    expect(getCard(deals[index].cardId).kind).not.toBe('eau')
  }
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
