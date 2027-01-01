import { MIN_PLAYERS } from '../game/validatePlayers'
import type { Texts } from './texts'

export const en: Texts = {
  home: {
    tagline: 'One phone to pass around, merciless cards.',
    audience: 'For adults, with or without alcohol.',
    resume: 'Resume game',
    progress: (number, names) => `Card ${number}, with ${names}`,
    newGame: 'New game',
    howToPlay: 'How to play',
  },
  setup: {
    title: "Who's playing?",
    intro:
      'Enter the names in order around the table, going left. The phone will follow that order.',
    start: "Let's go",
    replaces: (number) => `The current game, at card ${number}, will be replaced.`,
  },
  players: {
    name: (position) => `Name ${position}`,
    add: 'Add a player',
    remove: 'Remove',
    removeName: (name) => `Remove ${name}`,
    save: 'Save',
    errors: {
      tooFew: `You need at least ${MIN_PLAYERS} players.`,
      duplicate: 'Two players have the same name.',
    },
  },
  game: {
    phoneTo: 'Phone to',
    card: (number) => `Card ${number}`,
    next: 'Next',
    previous: 'Back',
    swap: 'Swap',
    continue: 'Tap to continue',
    explosion: 'Boom!',
    explosionText: 'Whoever holds the phone takes {2g}',
    timeUp: 'Stop!',
    timeUpText: 'Time is up',
  },
  rule: {
    duration: (cards) => `Applies for the next ${cards} cards`,
    remaining: (cards) => (cards === 1 ? 'Last card' : `${cards} cards left`),
    ended: 'Rule over',
  },
  actions: {
    pickPlayer: 'Pick someone',
    light: 'Light the fuse',
    lightAgain: 'Light it again',
    lit: 'Tick, tock… pass it on!',
    holdToRead: 'Hold to read in secret',
    reveal: 'Show the answer',
    startTimer: (seconds) => `Start the timer: ${seconds} s`,
    restartTimer: (seconds) => `Restart: ${seconds} s`,
    stopTimer: (seconds) => `${seconds} s, tap to stop`,
  },
  options: {
    title: 'Options',
    language: 'Language',
    alcoholFree: 'Alcohol-free, with points',
    sound: 'Sounds',
    editPlayers: 'Change players',
    restart: 'Play again with the same players',
    confirm: 'Tap again to confirm',
    quit: 'Back to menu',
    close: 'Resume',
    cancel: 'Cancel',
    safety:
      'Anyone can skip a card or play without alcohol. Nobody drives afterwards. If someone cannot be woken up or has trouble breathing: lay them on their side, stay with them and call the emergency services (112 in Europe).',
  },
  guide: {
    steps: [
      'The name at the top of the screen says who holds the phone. That person reads the card out loud.',
      'Play the card, then apply the consequences written at the bottom.',
      'Swipe the card left or tap Next, then pass the phone.',
    ],
    vocabularyTitle: 'The words',
    vocabulary: [
      { term: 'Take', text: 'You drink, or you get points in alcohol-free mode.' },
      { term: 'Give out', text: 'You choose who takes, one person or several.' },
      { term: 'The most pointed at', text: 'The person most people point at. In a tie, everyone tied.' },
      { term: 'Swap', text: "Don't like a card? Replace it, with no penalty." },
    ],
    alcoholFree: 'Without alcohol, keep track of your points: at the end, the lowest score wins.',
    kindsTitle: 'The cards',
    close: 'Got it',
  },
  kinds: {
    vote: { label: 'Vote', help: 'The whole group votes, or luck picks someone.' },
    duel: { label: 'Duel', help: 'Two players face off.' },
    verite: { label: 'Truth', help: 'An awkward question, or a secret mission.' },
    regle: { label: 'Rule', help: 'It applies for several cards and stays on screen at the bottom.' },
    defi: { label: 'Challenge', help: 'A test, alone or all together.' },
    eau: { label: 'Break', help: 'Every 8 cards, everyone drinks water.' },
  },
}
