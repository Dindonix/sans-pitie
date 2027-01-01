import { Platform } from 'react-native'

/** The native driver does not exist on the web, where asking for it logs a warning. */
export const nativeDriver = Platform.OS !== 'web'
