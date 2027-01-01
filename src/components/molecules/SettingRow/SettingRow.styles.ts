import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  row: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 18,
  },
})
