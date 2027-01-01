import type { Language } from '../types/language'

/** The language of the device, before the player chooses one. */
export function detectLanguage(): Language {
  return Intl.DateTimeFormat().resolvedOptions().locale.startsWith('fr') ? 'fr' : 'en'
}
