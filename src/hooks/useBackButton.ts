import { useEffect } from 'react'
import { BackHandler } from 'react-native'
import { useLatest } from './useLatest'

/** Handles the back button of Android. Without a callback, it leaves the app as usual. */
export function useBackButton(onBack: (() => void) | undefined) {
  const latest = useLatest(onBack)

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      latest.current?.()
      return latest.current !== undefined
    })
    return () => subscription.remove()
  }, [latest])
}
