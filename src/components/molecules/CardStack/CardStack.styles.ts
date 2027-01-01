import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const styles = StyleSheet.create({
  stack: {
    marginHorizontal: 4,
    marginTop: 8,
    marginBottom: 6,
  },
  blank: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 26,
  },
  back: {
    backgroundColor: colors.raised,
    transform: [{ rotate: '2.2deg' }],
  },
  middle: {
    backgroundColor: colors.border,
    transform: [{ rotate: '-1.4deg' }],
  },
})
