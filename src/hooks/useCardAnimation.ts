import { useEffect, useState } from 'react'
import { Animated, Easing } from 'react-native'
import { nativeDriver } from '../utils/animation'

type CardAnimationOptions = {
  shaking: boolean
  /** Moves the card to the left twice, to show that it can be swiped. */
  hinting: boolean
  reducedMotion: boolean
}

function move(value: Animated.Value, toValue: number, duration: number) {
  return Animated.timing(value, { toValue, duration, useNativeDriver: nativeDriver })
}

/** Movements of the card when it is dealt, when it hints at the swipe and when it shakes. */
export function useCardAnimation({ shaking, hinting, reducedMotion }: CardAnimationOptions) {
  const [dealt] = useState(() => new Animated.Value(0))
  const [hint] = useState(() => new Animated.Value(0))
  const [shake] = useState(() => new Animated.Value(0))

  useEffect(() => {
    if (reducedMotion) {
      dealt.setValue(1)
      return
    }
    const animation = Animated.timing(dealt, {
      toValue: 1,
      duration: 240,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: nativeDriver,
    })
    animation.start()
    return () => animation.stop()
  }, [dealt, reducedMotion])

  useEffect(() => {
    if (!hinting || reducedMotion) return
    const nudge = Animated.sequence([move(hint, 1, 400), move(hint, 0, 400)])
    const animation = Animated.sequence([
      Animated.delay(700),
      Animated.loop(nudge, { iterations: 2 }),
    ])
    animation.start()
    return () => {
      animation.stop()
      hint.setValue(0)
    }
  }, [hint, hinting, reducedMotion])

  useEffect(() => {
    if (!shaking || reducedMotion) return
    const animation = Animated.loop(
      Animated.sequence([move(shake, -1, 125), move(shake, 1, 250), move(shake, 0, 125)]),
    )
    animation.start()
    return () => {
      animation.stop()
      shake.setValue(0)
    }
  }, [shake, shaking, reducedMotion])

  return [
    { translateY: dealt.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) },
    { scale: dealt.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) },
    { rotate: dealt.interpolate({ inputRange: [0, 1], outputRange: ['3deg', '0deg'] }) },
    { translateX: hint.interpolate({ inputRange: [0, 1], outputRange: [0, -26] }) },
    { rotate: shake.interpolate({ inputRange: [-1, 1], outputRange: ['-0.8deg', '0.8deg'] }) },
  ]
}
