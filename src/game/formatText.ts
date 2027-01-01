import type { Settings } from '../types/game'
import type { Language } from '../types/language'

type Units = {
  one: string
  many: string
  none: string
}

const sips: Record<Language, Units> = {
  fr: { one: 'gorgée', many: 'gorgées', none: 'Aucune gorgée' },
  en: { one: 'sip', many: 'sips', none: 'No sips' },
}

const points: Record<Language, Units> = {
  fr: { one: 'point', many: 'points', none: 'Aucun point' },
  en: { one: 'point', many: 'points', none: 'No points' },
}

const PLACEHOLDER = /\{(?:(A|B)|(\d+)g|(sips)|(no sips))\}/g

/** Fills the placeholders of a card text. They are described in `data/cards`. */
export function formatText(
  text: string,
  { language, alcoholFree }: Settings,
  { a, b }: { a: string; b: string } = { a: '', b: '' },
): string {
  const units = (alcoholFree ? points : sips)[language]
  return text.replace(PLACEHOLDER, (_match, player, count, some) => {
    if (player) return player === 'A' ? a : b
    if (count) return `${count} ${Number(count) > 1 ? units.many : units.one}`
    if (!some) return units.none
    return language === 'fr' ? `des ${units.many}` : units.many
  })
}
