import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: colors.backdrop,
  },
  dialog: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '92%',
    borderRadius: 26,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 22,
  },
  title: {
    marginBottom: 14,
  },
})
