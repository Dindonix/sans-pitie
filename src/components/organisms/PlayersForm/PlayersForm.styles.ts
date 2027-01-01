import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  add: {
    alignItems: 'flex-start',
    marginLeft: -10,
    marginTop: 4,
  },
  actions: {
    gap: 8,
    marginTop: 16,
  },
  error: {
    color: colors.error,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 22,
  },
  warning: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 21,
  },
})
