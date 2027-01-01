import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const styles = StyleSheet.create({
  track: {
    width: 52,
    height: 30,
    flexShrink: 0,
    padding: 3,
    borderRadius: 15,
    backgroundColor: colors.border,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.text,
  },
  checked: {
    transform: [{ translateX: 22 }],
  },
})
