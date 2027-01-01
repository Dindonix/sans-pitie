import { useEffect, useState, type ReactNode } from 'react'
import { Animated, Easing, Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useLatest } from '../../../hooks/useLatest'
import { nativeDriver } from '../../../utils/animation'
import { styles } from './Toast.styles'

const DURATION_MS = 3500

type ToastProps = {
  color: string
  reducedMotion: boolean
  onDismiss: () => void
  children: ReactNode
}

/** Comes down from the top of the screen, then leaves by itself or when pressed. */
export function Toast({ color, reducedMotion, onDismiss, children }: ToastProps) {
  const { top } = useSafeAreaInsets()
  const latestOnDismiss = useLatest(onDismiss)
  const [y] = useState(() => new Animated.Value(reducedMotion ? 0 : -160))

  useEffect(() => {
    Animated.timing(y, {
      toValue: 0,
      duration: reducedMotion ? 0 : 280,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: nativeDriver,
    }).start()
    const timeout = setTimeout(() => latestOnDismiss.current(), DURATION_MS)
    return () => clearTimeout(timeout)
  }, [y, reducedMotion, latestOnDismiss])

  return (
    <Animated.View
      // The same message is already announced under the card.
      aria-hidden
      style={[styles.toast, { top: top + 10, borderColor: color, transform: [{ translateY: y }] }]}
    >
      <Pressable style={styles.content} tabIndex={-1} onPress={onDismiss}>
        {children}
      </Pressable>
    </Animated.View>
  )
}
