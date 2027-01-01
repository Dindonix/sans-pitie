import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  menu: {
    gap: 8,
    marginTop: 22,
  },
  progress: {
    marginBottom: 8,
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
})
