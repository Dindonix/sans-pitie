import { formatText } from '../../src/game/formatText'
import type { Settings } from '../../src/types/game'
import { settings } from '../helpers'

const format = (text: string, changes: Partial<Settings> = {}) =>
  formatText(text, { ...settings, ...changes }, { a: 'Ada', b: 'Bob' })

it('names the players', () => {
  expect(format('{A} contre {B}, puis {A}')).toBe('Ada contre Bob, puis Ada')
})

it.each([
  ['fr', false, '1 gorgée, 3 gorgées, des gorgées, Aucune gorgée'],
  ['fr', true, '1 point, 3 points, des points, Aucun point'],
  ['en', false, '1 sip, 3 sips, sips, No sips'],
  ['en', true, '1 point, 3 points, points, No points'],
] as const)('writes the amounts (%s, alcohol-free: %s)', (language, alcoholFree, expected) => {
  expect(format('{1g}, {3g}, {sips}, {no sips}', { language, alcoholFree })).toBe(expected)
})

it('does not interpret special characters in names', () => {
  expect(formatText('{A} et {B}', settings, { a: '$&', b: '{A}' })).toBe('$& et {A}')
})
