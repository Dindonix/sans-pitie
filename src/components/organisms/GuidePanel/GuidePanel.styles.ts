import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  panel: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 14,
  },
  number: {
    width: 22,
    color: colors.accent,
    textAlign: 'center',
  },
  heading: {
    marginTop: 12,
  },
  text: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
  },
  term: {
    fontFamily: fonts.bold,
  },
  card: {
    width: 22,
    height: 31,
    marginTop: 7,
    borderRadius: 5,
  },
  close: {
    marginTop: 12,
  },
})
