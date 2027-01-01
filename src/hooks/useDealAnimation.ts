import { useEffect, useState } from 'react'
import { Animated, Dimensions, Easing } from 'react-native'
import { nativeDriver } from '../utils/animation'
import { useReducedMotion } from './useReducedMotion'

const DURATION = 320
const DELAY = 60

/** Deals cards one after the other from the bottom of the screen. Returns their offsets. */
export function useDealAnimation(count: number): Animated.Value[] {
  const reducedMotion = useReducedMotion()
  const [offsets] = useState(() => {
    const { height } = Dimensions.get('window')
    return Array.from({ length: count }, () => new Animated.Value(height))
  })

  useEffect(() => {
    if (reducedMotion) {
      for (const offset of offsets) offset.setValue(0)
      return
    }
    const animation = Animated.stagger(
      DELAY,
      offsets.map((offset) =>
        Animated.timing(offset, {
          toValue: 0,
          duration: DURATION,
          easing: Easing.bezier(0.2, 0.9, 0.3, 1),
          useNativeDriver: nativeDriver,
        }),
      ),
    )
    animation.start()
    return () => animation.stop()
  }, [offsets, reducedMotion])

  return offsets
}
