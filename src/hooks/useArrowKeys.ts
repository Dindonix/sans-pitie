import { useEffect } from 'react'
import { Platform } from 'react-native'
import { useLatest } from './useLatest'

type ArrowKeysOptions = {
  disabled: boolean
  onLeft: () => void
  onRight: () => void
}

/** Keyboard navigation, on the web only. */
export function useArrowKeys(options: ArrowKeysOptions) {
  const latest = useLatest(options)

  useEffect(() => {
    if (Platform.OS !== 'web') return
    function handleKeyDown({ key }: KeyboardEvent) {
      const { disabled, onLeft, onRight } = latest.current
      if (disabled) return
      if (key === 'ArrowLeft') onLeft()
      if (key === 'ArrowRight') onRight()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [latest])
}
