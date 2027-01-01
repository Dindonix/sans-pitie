import { getGameView } from '../../src/game/getGameView'
import { goToNext, swapCard } from '../../src/game/game'
import { gameWith, settings } from '../helpers'

// "Le garde du corps" lasts 4 cards.
const filler = ['le-naufrage', 'le-futur', 'le-patron', 'le-mytho', 'tele-realite']
const viewAfter = (count: number) =>
  getGameView(gameWith(['le-garde-du-corps', ...filler.slice(0, count)]), settings)

it('does not list the rule on the card that starts it', () => {
  expect(viewAfter(0).rules).toEqual([])
})

it('counts down the cards of the rule', () => {
  expect(viewAfter(1).rules).toMatchObject([{ label: 'Bob protège Cleo', remaining: 4 }])
  expect(viewAfter(4).rules).toMatchObject([{ remaining: 1 }])
})

it('announces the end of the rule once', () => {
  expect(viewAfter(4).endedRule).toBeUndefined()
  expect(viewAfter(5)).toMatchObject({ rules: [], endedRule: 'Bob protège Cleo' })
  expect(getGameView(goToNext(gameWith(['le-garde-du-corps', ...filler])), settings).endedRule)
    .toBeUndefined()
})

it('removes the rule when its card is swapped', () => {
  const swapped = swapCard(gameWith(['le-garde-du-corps']))
  const { rules } = getGameView(goToNext(swapped), settings)
  expect(rules.map(({ label }) => label)).not.toContain('Bob protège Cleo')
})
