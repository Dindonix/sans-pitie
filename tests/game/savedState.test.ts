import { createGame, goToNext } from '../../src/game/game'
import { getGameView } from '../../src/game/getGameView'
import { createState, parseLegacyState, parseSavedState } from '../../src/game/savedState'
import { NAMES } from '../helpers'

const settings = { language: 'fr', festive: true, sound: false }

describe('parseSavedState', () => {
  it('reads what was saved', () => {
    const state = { game: goToNext(createGame(NAMES)), settings }
    expect(parseSavedState(JSON.stringify(state), 'en')).toEqual(state)
  })

  it('ignores a missing or unreadable save', () => {
    expect(parseSavedState(null, 'en')).toBeNull()
    expect(parseSavedState('{oops', 'en')).toBeNull()
    expect(parseSavedState('3', 'en')).toBeNull()
  })

  it('uses the language of the device when none was chosen', () => {
    const saved = JSON.stringify({ game: null, settings: { language: 'xx' } })
    expect(parseSavedState(saved, 'en')?.settings.language).toBe('en')
  })

  it('counts points unless the festive mode was chosen', () => {
    const saved = JSON.stringify({ game: null, settings: { language: 'fr', alcoholFree: false } })
    expect(parseSavedState(saved, 'fr')?.settings.festive).toBe(false)
    expect(createState('fr').settings.festive).toBe(false)
  })

  it.each([
    ['a card that no longer exists', { deals: [{ cardId: 'gone', readerId: 0, aId: 1, bId: 2 }] }],
    ['an index out of the cards', { index: 12 }],
    ['too few players', { players: [{ id: 0, name: 'Ada' }] }],
  ])('drops a game with %s, but keeps the settings', (_reason, damage) => {
    const game = { ...createGame(NAMES), ...damage }
    expect(parseSavedState(JSON.stringify({ game, settings }), 'en')).toEqual({ game: null, settings })
  })
})

describe('parseLegacyState', () => {
  const legacy = { v: 2, players: NAMES, soft: true, mute: true, first: 1, i: 9, seen: [0, 3, 999] }

  it('goes on with the same players, number, settings and seen cards', () => {
    const state = parseLegacyState(JSON.stringify(legacy))
    if (!state?.game) throw new Error('The game is lost')
    expect(state.settings).toEqual({ ...settings, festive: false })
    expect(state.game.players.map(({ name }) => name)).toEqual(NAMES)
    expect(getGameView(state.game, state.settings)).toMatchObject({ number: 10, reader: 'Bob' })
    expect(state.game.seenCardIds.slice(0, 2)).toEqual(['le-naufrage', 'le-mytho'])
  })

  it('asks for the players when the first version had not', () => {
    const players = ['Joueur 1', 'Joueur 2', 'Joueur 3']
    expect(parseLegacyState(JSON.stringify({ ...legacy, players }))?.game).toBeNull()
  })

  it('ignores anything else', () => {
    expect(parseLegacyState(null)).toBeNull()
    expect(parseLegacyState('{"players":3}')).toBeNull()
  })
})
