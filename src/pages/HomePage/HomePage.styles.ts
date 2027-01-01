import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../theme'

export const styles = StyleSheet.create({
  language: {
    marginLeft: 'auto',
  },
  stack: {
    minHeight: 320,
    maxHeight: 520,
    flexGrow: 1,
    marginTop: 20,
  },
  card: {
    flexGrow: 1,
    padding: 22,
    borderRadius: 26,
    backgroundColor: colors.accent,
  },
  name: {
    marginBottom: 'auto',
    marginLeft: -3,
    color: colors.ink,
    lineHeight: 104,
    letterSpacing: -1,
  },
  tagline: {
    marginTop: 20,
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 21,
    lineHeight: 28,
  },
  audience: {
    marginTop: 4,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
  },
})
