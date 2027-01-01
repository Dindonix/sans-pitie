import {
  createGame,
  goToNext,
  goToPrevious,
  restart,
  swapCard,
  updatePlayers,
} from '../../src/game/game'
import { getGameView } from '../../src/game/getGameView'
import type { Game } from '../../src/types/game'
import { gameWith, NAMES, seededRandom, settings } from '../helpers'

const getReader = (game: Game) => getGameView(game, settings).reader

it('gives the phone to each player in turn', () => {
  let game = createGame(NAMES)
  const readers = [getReader(game)]
  for (let i = 0; i < 4; i++) {
    game = goToNext(game)
    readers.push(getReader(game))
  }
  expect(readers).toEqual(['Ada', 'Bob', 'Cleo', 'Dan', 'Ada'])
})

it('never names the reader, nor the same player twice', () => {
  const random = seededRandom(7)
  let game = createGame(NAMES.slice(0, 3), {}, random)
  for (let i = 0; i < 100; i++) game = goToNext(game, random)
  game.deals.forEach(({ readerId, aId, bId }) => {
    expect(new Set([readerId, aId, bId]).size).toBe(3)
  })
})

it('finds the same cards when going back then forward', () => {
  const first = createGame(NAMES)
  const second = goToNext(first)
  const back = goToPrevious(second)
  expect(back.deals).toEqual(second.deals)
  expect(goToNext(back)).toEqual(second)
  expect(goToPrevious(first)).toBe(first)
})

it('swaps the card without changing the reader', () => {
  const game = goToNext(createGame(NAMES))
  const swapped = swapCard(game)
  expect(swapped.index).toBe(game.index)
  expect(swapped.deals[1].cardId).not.toBe(game.deals[1].cardId)
  expect(getReader(swapped)).toBe('Bob')
})

it('restarts at card 1 without the cards already seen', () => {
  const game = goToNext(goToNext(createGame(NAMES)))
  const restarted = restart(game)
  expect(getGameView(restarted, settings).number).toBe(1)
  expect(game.seenCardIds).not.toContain(restarted.deals[0].cardId)
})

describe('updatePlayers', () => {
  const entries = (game: Game) => game.players.map(({ id, name }) => ({ id, name }))

  it('renames a player everywhere, without touching the words of the cards', () => {
    // "le" is also a word of this card.
    const game = gameWith(['le-surnom', 'le-bluff'])
    const renamed = updatePlayers(
      game,
      entries(game).map((entry) => (entry.id === 1 ? { ...entry, name: 'Le' } : entry)),
    )
    const again = updatePlayers(
      renamed,
      entries(renamed).map((entry) => (entry.id === 1 ? { ...entry, name: 'Zoé' } : entry)),
    )
    const { card, rules } = getGameView(again, settings)
    expect(card.text).toMatch(/^Zoé et Cleo, annoncez/)
    expect(rules[0].label).toBe('Le prénom de Zoé est interdit')
    expect(rules[0].help).toMatch(/^Le groupe donne un surnom ridicule à Zoé/)
  })

  it('keeps the card when the player who leaves is not named on it', () => {
    const game = gameWith(['le-naufrage'])
    const updated = updatePlayers(game, entries(game).filter(({ id }) => id !== 1))
    expect(updated.deals).toEqual(game.deals)
  })

  it('changes the card when it names the player who leaves', () => {
    const game = gameWith(['le-bluff'])
    const updated = updatePlayers(game, entries(game).filter(({ id }) => id !== 1))
    expect(updated.deals[0].cardId).not.toBe('le-bluff')
    expect([updated.deals[0].aId, updated.deals[0].bId]).not.toContain(1)
  })

  it('cancels the rule of the player who leaves', () => {
    const game = gameWith(['le-pouce', 'le-naufrage'])
    expect(getGameView(game, settings).rules).toHaveLength(1)
    const updated = updatePlayers(game, entries(game).filter(({ id }) => id !== 1))
    expect(getGameView(updated, settings).rules).toEqual([])
  })

  it('gives the phone to the next player when the reader leaves', () => {
    const game = gameWith(['le-naufrage'])
    const updated = updatePlayers(game, entries(game).filter(({ id }) => id !== 0))
    expect(getReader(updated)).toBe('Bob')
    expect(getReader(goToNext(updated))).toBe('Cleo')
  })

  it('keeps the turn when a player arrives', () => {
    const game = goToNext(createGame(NAMES))
    const updated = updatePlayers(game, [{ id: null, name: 'Eve' }, ...entries(game)])
    expect(getReader(updated)).toBe('Bob')
    expect(getReader(goToNext(updated))).toBe('Cleo')
  })

  it('still names a player who left on the previous cards', () => {
    const game = gameWith(['le-bluff', 'le-naufrage'])
    const updated = updatePlayers(game, entries(game).filter(({ id }) => id !== 1))
    expect(getGameView(goToPrevious(updated), settings).card.text).toMatch(/^Bob et Cleo/)
  })

  it('never reuses the id of a player who left', () => {
    const game = gameWith(['le-naufrage'])
    const without = updatePlayers(game, entries(game).filter(({ id }) => id !== 3))
    const updated = updatePlayers(without, [...entries(without), { id: null, name: 'Eve' }])
    expect(updated.players.at(-1)).toEqual({ id: 4, name: 'Eve' })
  })
})

