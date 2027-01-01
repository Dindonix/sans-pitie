import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.ink,
    overflow: 'hidden',
  },
  content: {
    width: '100%',
    maxWidth: 480,
    flexGrow: 1,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  header: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
  },
})
