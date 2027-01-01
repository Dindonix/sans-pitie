import type { ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { styles } from './CardStack.styles'

type CardStackProps = ViewProps & {
  children: ReactNode
}

/** Two blank cards, slightly turned, behind the one given as children. */
export function CardStack({ children, style, ...props }: CardStackProps) {
  return (
    <View {...props} style={[styles.stack, style]}>
      <View style={[styles.blank, styles.back]} />
      <View style={[styles.blank, styles.middle]} />
      {children}
    </View>
  )
}
