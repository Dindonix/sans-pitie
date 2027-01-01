import { validatePlayers } from '../../src/game/validatePlayers'

it('asks for at least 3 different names', () => {
  expect(validatePlayers(['Ada', 'Bob'])).toBe('tooFew')
  expect(validatePlayers(['Ada', 'Bob', 'ada'])).toBe('duplicate')
  expect(validatePlayers(['Ada', 'Bob', 'Cleo'])).toBeNull()
})
