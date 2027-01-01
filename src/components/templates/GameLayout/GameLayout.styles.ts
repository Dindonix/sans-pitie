import { StyleSheet } from 'react-native'
import { colors, MAX_WIDTH } from '../../../theme'

export const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.ink,
    overflow: 'hidden',
  },
  scroll: {
    flex: 1,
  },
  column: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: 14,
  },
})
