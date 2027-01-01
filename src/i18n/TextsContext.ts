import { createContext, useContext } from 'react'
import type { Language } from '../types/language'
import { en } from './en'
import { fr } from './fr'
import type { Texts } from './texts'

export const TEXTS: Record<Language, Texts> = { fr, en }

export const TextsContext = createContext<Texts>(fr)

/** The texts of the interface, in the language chosen by the players. */
export function useTexts(): Texts {
  return useContext(TextsContext)
}
