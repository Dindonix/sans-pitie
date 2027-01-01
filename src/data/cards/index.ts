import type { CardDefinition } from '../../types/card'
import { CHALLENGES } from './challenges'
import { DUELS } from './duels'
import { RULES } from './rules'
import { TRUTHS } from './truths'
import { VOTES } from './votes'
import { WATER } from './water'

/**
 * The deck. Cards can be added, edited, moved or removed freely: only `id` must stay
 * unique and stable, because saved games refer to it.
 *
 * Placeholders, filled by `formatText`: {A} and {B} are two players other than the reader,
 * {2g} is "2 sips", {sips} is "sips" and {no sips} is "No sips". In the alcohol-free mode,
 * sips become points.
 */
export const CARDS: CardDefinition[] = [...VOTES, ...DUELS, ...TRUTHS, ...RULES, ...CHALLENGES]

/** Water breaks, dealt in turn instead of a card from the deck. */
export const WATER_CARDS: CardDefinition[] = WATER
