import { Pressable, Text, type PressableProps } from 'react-native'
import { styles, variants } from './Button.styles'

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string
  /** `next` is the main button of the game, `result` shows what a draw gave. */
  variant?: keyof typeof variants
  /** Keeps the place of the button while it cannot be used. */
  hidden?: boolean
}

export function Button({ label, variant = 'quiet', hidden = false, ...props }: ButtonProps) {
  const { container, text } = variants[variant]
  return (
    <Pressable
      role="button"
      {...props}
      disabled={hidden || props.disabled}
      aria-hidden={hidden}
      style={({ pressed }) => [
        styles.button,
        container,
        pressed && styles.pressed,
        hidden && styles.hidden,
      ]}
    >
      <Text style={[styles.text, text]}>{label}</Text>
    </Pressable>
  )
}
