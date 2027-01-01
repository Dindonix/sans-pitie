import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  menu: {
    marginTop: 22,
  },
  row: {
    flexDirection: 'row',
  },
  others: {
    justifyContent: 'space-evenly',
    marginTop: 6,
  },
  progress: {
    marginTop: 8,
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
  },
})
