export const MIN_PLAYERS = 3

export type PlayersError = 'tooFew' | 'duplicate'

/** Returns null when the names are valid. */
export function validatePlayers(names: string[]): PlayersError | null {
  if (names.length < MIN_PLAYERS) return 'tooFew'
  const unique = new Set(names.map((name) => name.toLocaleLowerCase()))
  return unique.size < names.length ? 'duplicate' : null
}
