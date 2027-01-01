import { StyleSheet } from 'react-native'
import { colors, fonts } from '../../../theme'

export const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  text: {
    color: colors.text,
    fontFamily: fonts.bold,
    fontSize: 17,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  hidden: {
    opacity: 0,
  },
})

const containers = StyleSheet.create({
  primary: { minHeight: 56, backgroundColor: colors.text },
  secondary: { minHeight: 56, borderWidth: 2, borderColor: colors.border },
  back: { alignItems: 'flex-start', marginLeft: -14 },
  next: { flex: 1, minHeight: 60, borderRadius: 16, backgroundColor: colors.text },
  dark: { backgroundColor: colors.ink },
  result: { backgroundColor: colors.text },
  quiet: {},
  side: { paddingHorizontal: 10 },
  row: {
    minHeight: 54,
    alignItems: 'flex-start',
    paddingHorizontal: 0,
    borderRadius: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
})

const texts = StyleSheet.create({
  primary: { color: colors.ink },
  secondary: {},
  back: { color: '#d5ccda' },
  next: { color: colors.ink, fontFamily: fonts.display, fontSize: 25, lineHeight: 32 },
  dark: {},
  result: { color: colors.ink, fontFamily: fonts.display, fontSize: 24, lineHeight: 30 },
  quiet: {},
  side: { color: '#d5ccda', fontSize: 15 },
  row: { fontSize: 18, textAlign: 'left' },
})

export const variants = {
  primary: { container: containers.primary, text: texts.primary },
  secondary: { container: containers.secondary, text: texts.secondary },
  back: { container: containers.back, text: texts.back },
  next: { container: containers.next, text: texts.next },
  dark: { container: containers.dark, text: texts.dark },
  result: { container: containers.result, text: texts.result },
  quiet: { container: containers.quiet, text: texts.quiet },
  side: { container: containers.side, text: texts.side },
  row: { container: containers.row, text: texts.row },
}
