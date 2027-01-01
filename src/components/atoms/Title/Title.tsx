import { Text, type TextProps } from 'react-native'
import { styles } from './Title.styles'

type TitleProps = TextProps & {
  size: number
  color?: string
}

/** Text in the display font, whose tall letters need their own line height. */
export function Title({ size, color, style, ...props }: TitleProps) {
  return (
    <Text
      {...props}
      style={[styles.title, { fontSize: size, lineHeight: size * 1.2 }, color && { color }, style]}
    />
  )
}
