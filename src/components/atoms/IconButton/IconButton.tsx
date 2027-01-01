import type { ReactNode } from 'react'
import { Pressable } from 'react-native'
import { styles } from './IconButton.styles'

type IconButtonProps = {
  label: string
  icon: ReactNode
  onPress: () => void
}

export function IconButton({ label, icon, onPress }: IconButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      role="button"
      aria-label={label}
      onPress={onPress}
    >
      {icon}
    </Pressable>
  )
}
