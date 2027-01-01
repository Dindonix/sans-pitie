import { useEffect } from 'react'
import { Platform } from 'react-native'
import type { Language } from '../types/language'

/** Tells the browser and the screen readers in which language to read the page. */
export function useDocumentLanguage(language: Language | undefined) {
  useEffect(() => {
    if (Platform.OS === 'web' && language) document.documentElement.lang = language
  }, [language])
}
