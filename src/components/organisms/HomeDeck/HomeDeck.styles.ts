import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  deck: {
    maxHeight: 720,
    flexGrow: 1,
    marginHorizontal: 4,
    marginTop: 16,
  },
  back: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    paddingHorizontal: 20,
    borderRadius: 26,
  },
  kind: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 16,
  },
  front: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 18,
    borderRadius: 26,
    backgroundColor: colors.accent,
  },
  name: {
    marginBottom: 'auto',
    marginLeft: -3,
  },
  word: {
    color: colors.ink,
    letterSpacing: -1,
  },
  tagline: {
    marginTop: 16,
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 19,
    lineHeight: 25,
  },
  audience: {
    marginTop: 2,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
  },
})
