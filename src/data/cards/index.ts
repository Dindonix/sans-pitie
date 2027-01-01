import type { CardDefinition } from '../../types/card'
import { BREAKS } from './breaks'
import { CHALLENGES } from './challenges'
import { DUELS } from './duels'
import { RULES } from './rules'
import { TRUTHS } from './truths'
import { VOTES } from './votes'

/**
 * The deck. Cards can be added, edited, moved or removed freely: only `id` must stay
 * unique and stable, because saved games refer to it.
 *
 * Placeholders, filled by `formatText`: {A} and {B} are two players other than the reader,
 * {2g} is "2 points", {sips} is "points" and {no sips} is "No points". In the festive mode,
 * points become sips.
 */
export const CARDS: CardDefinition[] = [...VOTES, ...DUELS, ...TRUTHS, ...RULES, ...CHALLENGES]

/** Breaks, dealt in turn instead of a card from the deck: a kind gesture, or water when festive. */
export const BREAK_CARDS: CardDefinition[] = BREAKS
