import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    padding: 24,
  },
  title: {
    color: colors.ink,
    textAlign: 'center',
  },
  message: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 21,
    lineHeight: 30,
    textAlign: 'center',
  },
  hint: {
    marginTop: 20,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 16,
  },
})
