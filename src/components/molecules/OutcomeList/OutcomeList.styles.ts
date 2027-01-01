import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  item: {
    paddingVertical: 7,
    borderTopWidth: 2,
    borderTopColor: colors.ink,
  },
  text: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 21,
  },
})
