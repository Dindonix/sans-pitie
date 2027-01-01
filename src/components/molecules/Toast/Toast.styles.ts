import { StyleSheet } from 'react-native'
import { colors, MAX_WIDTH } from '../../../theme'

export const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    zIndex: 5,
    width: '92%',
    maxWidth: MAX_WIDTH - 28,
    alignSelf: 'center',
    borderWidth: 2,
    borderRadius: 16,
    backgroundColor: colors.raised,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
})
