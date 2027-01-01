import { Platform, StyleSheet, type ViewStyle } from 'react-native'
import { colors, fonts } from '../../../theme'

// Leaves the vertical gestures to the browser, which would otherwise cancel the swipe.
const webGestures = Platform.OS === 'web' ? ({ touchAction: 'pan-y' } as ViewStyle) : {}

export const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 26,
    userSelect: 'none',
    ...webGestures,
  },
  hint: {
    position: 'absolute',
    top: 22,
    right: 18,
  },
  number: {
    marginTop: -14,
    marginBottom: 'auto',
    marginLeft: -4,
    color: colors.ink,
    letterSpacing: -4,
  },
  title: {
    marginBottom: 6,
    color: colors.ink,
  },
  kind: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  duration: {
    fontFamily: fonts.bold,
  },
  text: {
    marginBottom: 10,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 25,
  },
  actions: {
    gap: 10,
    marginTop: 10,
  },
})
