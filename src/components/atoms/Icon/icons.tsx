import Svg, { Circle, Path } from 'react-native-svg'
import { colors } from '../../../theme'

export function MenuIcon() {
  return (
    <Svg width={6} height={26} viewBox="0 0 6 26" fill={colors.text} aria-hidden>
      <Circle cx={3} cy={3} r={3} />
      <Circle cx={3} cy={13} r={3} />
      <Circle cx={3} cy={23} r={3} />
    </Svg>
  )
}

export function CloseIcon() {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      stroke={colors.text}
      strokeWidth={3.5}
      strokeLinecap="round"
      aria-hidden
    >
      <Path d="M3 3L17 17M17 3L3 17" />
    </Svg>
  )
}

/** Three chevrons pointing in the direction of the swipe. */
export function SwipeIcon() {
  return (
    <Svg
      width={52}
      height={30}
      viewBox="0 0 52 30"
      fill="none"
      stroke={colors.ink}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <Path d="M48 4L37 15L48 26" opacity={0.3} />
      <Path d="M32 4L21 15L32 26" opacity={0.6} />
      <Path d="M16 4L5 15L16 26" />
    </Svg>
  )
}
