import type { Deal, Game, Player, PlayerEntry, Random } from '../types/game'
import { getCard, mentions } from './cards'
import { drawCard } from './drawCard'

const RECENT_DEALS = 6

/** Chooses {A} and {B}, favouring the players least named on the last cards. */
function pickPlayers(game: Game, readerId: number, random: Random): [number, number] {
  const recent = game.deals.slice(Math.max(0, game.index - RECENT_DEALS), game.index)
  const countMentions = (id: number) =>
    recent.filter(({ cardId, aId, bId }) => {
      const card = getCard(cardId)
      return (aId === id && mentions(card, '{A}')) || (bId === id && mentions(card, '{B}'))
    }).length

  const [first, second] = game.players
    .filter(({ id }) => id !== readerId)
    .map(({ id }) => ({ id, score: countMentions(id) + random() * 0.9 }))
    .sort((left, right) => left.score - right.score)
  return random() < 0.5 ? [second.id, first.id] : [first.id, second.id]
}

/** Puts a new card at position `game.index`. */
function deal(game: Game, readerId: number, random: Random): Game {
  const { card, seenCardIds } = drawCard(game, random)
  const [aId, bId] = pickPlayers(game, readerId, random)
  const deals: Deal[] = [...game.deals]
  deals[game.index] = { cardId: card.id, readerId, aId, bId }
  return { ...game, deals, seenCardIds }
}

type CreateGameOptions = {
  seenCardIds?: string[]
  firstNumber?: number
}

export function createGame(
  names: string[],
  { seenCardIds = [], firstNumber = 1 }: CreateGameOptions = {},
  random: Random = Math.random,
): Game {
  const players = names.map((name, id) => ({ id, name }))
  const game = { players, formerPlayers: [], firstNumber, deals: [], index: 0, seenCardIds }
  const reader = players[(firstNumber - 1) % players.length]
  return deal(game, reader.id, random)
}

export function goToNext(game: Game, random: Random = Math.random): Game {
  const next = { ...game, index: game.index + 1 }
  if (next.index < game.deals.length) return next

  const { readerId } = game.deals[game.index]
  const position = game.players.findIndex(({ id }) => id === readerId)
  return deal(next, game.players[(position + 1) % game.players.length].id, random)
}

export function goToPrevious(game: Game): Game {
  return game.index > 0 ? { ...game, index: game.index - 1 } : game
}

export function swapCard(game: Game, random: Random = Math.random): Game {
  return deal(game, game.deals[game.index].readerId, random)
}

/** Starts again with the same players. Cards already seen stay out of the deck. */
export function restart(game: Game, random: Random = Math.random): Game {
  const names = game.players.map(({ name }) => name)
  return createGame(names, { seenCardIds: game.seenCardIds }, random)
}

/** Applies the players form. The card on screen changes only if it names someone who left. */
export function updatePlayers(
  game: Game,
  entries: PlayerEntry[],
  random: Random = Math.random,
): Game {
  const everyone = [...game.players, ...game.formerPlayers]
  let nextId = Math.max(...everyone.map(({ id }) => id)) + 1
  const players: Player[] = entries.map(({ id, name }) => ({ id: id ?? nextId++, name }))
  const isPlaying = (id: number) => players.some((player) => player.id === id)

  const updated: Game = {
    ...game,
    players,
    formerPlayers: everyone.filter(({ id }) => !isPlaying(id)),
    // Going back then forward again would show cards dealt to the previous players.
    deals: game.deals.slice(0, game.index + 1),
  }

  const { cardId, readerId, aId, bId } = game.deals[game.index]
  if (!isPlaying(readerId)) {
    const position = game.players.findIndex(({ id }) => id === readerId)
    const following = [...game.players.slice(position), ...game.players.slice(0, position)]
    const reader = following.find(({ id }) => isPlaying(id)) ?? players[0]
    return deal(updated, reader.id, random)
  }

  const card = getCard(cardId)
  const namesSomeoneWhoLeft =
    (mentions(card, '{A}') && !isPlaying(aId)) || (mentions(card, '{B}') && !isPlaying(bId))
  return namesSomeoneWhoLeft ? deal(updated, readerId, random) : updated
}
