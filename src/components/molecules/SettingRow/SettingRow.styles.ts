import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  row: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  texts: {
    flex: 1,
  },
  hint: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 21,
  },
  label: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
})
