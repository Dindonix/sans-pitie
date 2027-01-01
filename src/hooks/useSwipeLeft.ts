import { useEffect, useState } from 'react'
import { Animated, PanResponder, useWindowDimensions } from 'react-native'
import { nativeDriver } from '../utils/animation'
import { useLatest } from './useLatest'

const START_DISTANCE = 10
const SWIPE_DISTANCE = 80

type SwipeOptions = {
  disabled: boolean
  reducedMotion: boolean
  onSwipe: () => void
}

/** Makes an element follow the finger to the left, and leave the screen past a distance. */
export function useSwipeLeft(options: SwipeOptions) {
  const { width } = useWindowDimensions()
  const latest = useLatest({ ...options, width })
  const [x] = useState(() => new Animated.Value(0))

  const [responder] = useState(() => {
    const reset = () =>
      Animated.timing(x, { toValue: 0, duration: 120, useNativeDriver: nativeDriver }).start()

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_event, { dx, dy }) =>
        !latest.current.disabled && dx < -START_DISTANCE && Math.abs(dx) > Math.abs(dy),
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_event, { dx }) => x.setValue(Math.min(0, dx)),
      onPanResponderTerminate: reset,
      onPanResponderRelease: (_event, { dx }) => {
        const { reducedMotion, width: distance, onSwipe } = latest.current
        if (dx > -SWIPE_DISTANCE) return reset()
        if (reducedMotion) return onSwipe()
        Animated.timing(x, {
          toValue: -1.2 * distance,
          duration: 160,
          useNativeDriver: nativeDriver,
        }).start(({ finished }) => {
          if (finished) latest.current.onSwipe()
        })
      },
    })
  })

  // The card may be changed by a button while it leaves: the swipe must not change it again.
  useEffect(() => () => x.stopAnimation(), [x])

  return { x, panHandlers: responder.panHandlers }
}
