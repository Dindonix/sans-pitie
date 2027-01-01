import AsyncStorage from '@react-native-async-storage/async-storage'
import { act, fireEvent, render, screen, userEvent } from '@testing-library/react-native'
import App from '../../src/App'
import type { Game } from '../../src/types/game'
import { gameWith, settings } from '../helpers'

const KEY = 'sans-pitie-v3'

beforeEach(async () => {
  jest.useFakeTimers()
  await AsyncStorage.clear()
})

afterEach(() => jest.useRealTimers())

const press = (name: string) => userEvent.press(screen.getByRole('button', { name }))

/** Opens the app on the last of the given cards, as if the game had been saved there. */
async function openOn(...cardIds: string[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify({ game: gameWith(cardIds), settings }))
  await render(<App />)
  await screen.findByText(/à partir de 3 joueurs/)
  await press('Reprendre la partie')
}

const advance = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)))

describe('menu', () => {
  async function openMenu(game: Game | null = null) {
    await AsyncStorage.setItem(KEY, JSON.stringify({ game, settings }))
    await render(<App />)
    await screen.findByText(/à partir de 3 joueurs/)
  }

  it('asks for the players, then deals the first card', async () => {
    await openMenu()
    expect(screen.queryByText('Reprendre la partie')).toBeNull()
    await press('Nouvelle partie')
    await press("C'est parti")
    expect(screen.getByText('Il faut au moins 3 joueurs.')).toBeOnTheScreen()

    await userEvent.type(screen.getByLabelText('Prénom 1'), 'Ada')
    await userEvent.type(screen.getByLabelText('Prénom 2'), 'Bob')
    await userEvent.type(screen.getByLabelText('Prénom 3'), 'Cleo')
    await press("C'est parti")

    expect(screen.getByLabelText('Carte 1')).toBeOnTheScreen()
    expect(screen.getByText('Ada')).toBeOnTheScreen()
  })

  it('adds a field when the last name is submitted', async () => {
    await openMenu()
    await press('Nouvelle partie')
    await userEvent.type(screen.getByLabelText('Prénom 3'), 'Cleo', { submitEditing: true })
    expect(screen.getByLabelText('Prénom 4')).toBeOnTheScreen()
  })

  it('resumes the game, and comes back to the menu', async () => {
    await openMenu(gameWith(['le-naufrage', 'le-futur']))
    expect(screen.getByText('Carte 2, avec Ada, Bob, Cleo, Dan')).toBeOnTheScreen()
    await press('Reprendre la partie')
    expect(screen.getByText('Le futur')).toBeOnTheScreen()
    await press('Options')
    await press('Retour au menu')
    expect(screen.getByText('Reprendre la partie')).toBeOnTheScreen()
  })

  it('suggests the same players for a new game, and warns that it replaces the other', async () => {
    await openMenu(gameWith(['le-naufrage', 'le-futur']))
    await press('Nouvelle partie')
    expect(screen.getByText(/à la carte 2, sera remplacée/)).toBeOnTheScreen()
    expect(screen.getByDisplayValue('Dan')).toBeOnTheScreen()
    await press("C'est parti")
    expect(screen.getByLabelText('Carte 1')).toBeOnTheScreen()
  })

  it('explains how to play', async () => {
    await openMenu()
    await press('Comment jouer')
    expect(screen.getByText(/Tu choisis qui prend/)).toBeOnTheScreen()
    await press('Compris')
    expect(screen.queryByText(/Tu choisis qui prend/)).toBeNull()

    await press('Comment jouer')
    await press('Fermer')
    expect(screen.queryByText(/Tu choisis qui prend/)).toBeNull()
  })

  it('switches the whole app to English, and remembers it', async () => {
    await openMenu(gameWith(['le-naufrage']))
    await userEvent.press(screen.getByRole('radio', { name: 'English' }))
    await press('Resume game')
    expect(screen.getByText('Shipwrecked')).toBeOnTheScreen()
    expect(screen.getByText('The most pointed at takes 3 sips')).toBeOnTheScreen()
    expect(screen.getByText('Phone to')).toBeOnTheScreen()
    const saved = JSON.parse((await AsyncStorage.getItem(KEY)) ?? '')
    expect(saved.settings.language).toBe('en')
  })
})

describe('game', () => {
  it('goes to the next card and back, and saves the game', async () => {
    await openOn('le-bluff')
    expect(screen.getByText(/^Bob et Cleo, annoncez/)).toBeOnTheScreen()

    await press('Suivant')
    expect(screen.getByLabelText('Carte 2')).toBeOnTheScreen()
    expect(JSON.parse((await AsyncStorage.getItem(KEY)) ?? '').game.index).toBe(1)

    await press('Retour')
    expect(screen.getByText(/^Bob et Cleo, annoncez/)).toBeOnTheScreen()
  })

  it('shows the rule in progress and explains it', async () => {
    await openOn('le-garde-du-corps', 'le-naufrage')
    expect(screen.getByText('Encore 4 cartes')).toBeOnTheScreen()
    await userEvent.press(screen.getByText('Bob protège Cleo'))
    expect(screen.getByText(/Cleo prend 1 gorgée\.$/)).toBeOnTheScreen()
  })

  it('switches between the festive mode and points', async () => {
    await openOn('le-naufrage')
    expect(screen.getByText('Le plus désigné prend 3 gorgées')).toBeOnTheScreen()
    await press('Options')
    expect(screen.getByText(/Personne ne conduit après/)).toBeOnTheScreen()
    await userEvent.press(screen.getByRole('switch', { name: /^Mode festif/ }))
    expect(screen.queryByText(/alcool/)).toBeNull()
    await press('Reprendre')
    expect(screen.getByText('Le plus désigné prend 3 points')).toBeOnTheScreen()
  })

  it('offers water on a break of the festive mode, and a kind gesture otherwise', async () => {
    await openOn('treve')
    expect(screen.getByText(/verre d'eau/)).toBeOnTheScreen()
    await press('Options')
    await userEvent.press(screen.getByRole('switch', { name: /^Mode festif/ }))
    await press('Reprendre')
    expect(screen.queryByText(/eau/)).toBeNull()
    expect(screen.getByText('Compliments')).toBeOnTheScreen()
  })

  it('changes the language in the middle of a game', async () => {
    await openOn('le-garde-du-corps', 'le-naufrage')
    await press('Options')
    await userEvent.press(screen.getByRole('radio', { name: 'English' }))
    await press('Resume')
    expect(screen.getByText('Shipwrecked')).toBeOnTheScreen()
    expect(screen.getByText('Bob protects Cleo')).toBeOnTheScreen()
  })

  it('says how long a rule applies', async () => {
    await openOn('le-garde-du-corps')
    expect(screen.getByText('Valable pendant les 4 prochaines cartes')).toBeOnTheScreen()
  })

  it('asks for a confirmation before restarting', async () => {
    await openOn('le-naufrage', 'le-futur')
    await press('Options')
    await press('Rejouer avec les mêmes joueurs')
    expect(screen.getByText('Options')).toBeOnTheScreen()
    await press('Toucher encore pour confirmer')
    expect(screen.queryByText('Options')).toBeNull()
    expect(screen.getByLabelText('Carte 1')).toBeOnTheScreen()
  })

  it('renames a player from the options', async () => {
    await openOn('le-bluff')
    await press('Options')
    await press('Changer les joueurs')
    const field = screen.getByDisplayValue('Bob')
    await userEvent.clear(field)
    await userEvent.type(field, 'Zoé')
    await press('Valider')
    expect(screen.getByText(/^Zoé et Cleo, annoncez/)).toBeOnTheScreen()
  })
})

describe('card actions', () => {
  it('locks the game while the bomb is lit, until it explodes', async () => {
    await openOn('la-bombe')
    await press('Allumer la mèche')
    expect(screen.queryByRole('button', { name: 'Suivant' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Options' })).toBeNull()

    await advance(25_000)
    expect(screen.getByText('Boum !')).toBeOnTheScreen()
    // Too soon: the phone may still be changing hands.
    await userEvent.press(screen.getByText('Boum !'))
    expect(screen.getByText('Boum !')).toBeOnTheScreen()
    await advance(1_000)
    await userEvent.press(screen.getByText('Boum !'))
    expect(screen.queryByText('Boum !')).toBeNull()
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeOnTheScreen()
  })

  it('runs the timer, and stops it while the options are open', async () => {
    await openOn('alphabet')
    await press('Lancer le chrono : 30 s')
    await advance(10_000)
    await press('Options')
    await advance(60_000)
    expect(screen.queryByText('Stop !')).toBeNull()
    await press('Reprendre')

    await press('Relancer : 30 s')
    await advance(31_000)
    expect(screen.getByText('Stop !')).toBeOnTheScreen()
  })

  it('draws a player', async () => {
    await openOn('balle-perdue')
    await press('Tirer au sort')
    await advance(3_000)
    expect(screen.getByRole('button', { name: /^(Ada|Bob|Cleo|Dan)$/ })).toBeOnTheScreen()
  })

  it('reveals the answer on demand', async () => {
    await openOn('vrai-ou-faux')
    expect(screen.queryByText(/^Vrai\. Le fer/)).toBeNull()
    await press('Voir la réponse')
    expect(screen.getByText(/^Vrai\. Le fer/)).toBeOnTheScreen()
  })

  it('shows the secret mission only while the button is held', async () => {
    await openOn('mission-secrete')
    const button = screen.getByRole('button', { name: 'Maintenir pour lire en secret' })
    expect(screen.queryByText(/^Pose une question banale à Bob/)).toBeNull()

    await fireEvent(button, 'pressIn')
    expect(screen.getByText(/^Pose une question banale à Bob/)).toBeOnTheScreen()
    expect(screen.queryByText(/^Ne lis pas la suite/)).toBeNull()

    await fireEvent(button, 'pressOut')
    expect(screen.queryByText(/^Pose une question banale à Bob/)).toBeNull()
  })
})
