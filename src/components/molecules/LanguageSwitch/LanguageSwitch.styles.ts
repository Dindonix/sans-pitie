import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 23,
    backgroundColor: colors.border,
  },
  option: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  checked: {
    backgroundColor: colors.text,
  },
  text: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 15,
  },
  checkedText: {
    color: colors.ink,
  },
})
