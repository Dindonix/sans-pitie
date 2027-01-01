import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  label: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
    textDecorationLine: 'line-through',
  },
})
