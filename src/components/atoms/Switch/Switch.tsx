import { View } from 'react-native'
import { styles } from './Switch.styles'

type SwitchProps = {
  checked: boolean
  color: string
}

/** Only the drawing: the row that contains it is what the player presses. */
export function Switch({ checked, color }: SwitchProps) {
  return (
    <View style={[styles.track, checked && { backgroundColor: color }]}>
      <View style={[styles.thumb, checked && styles.checked]} />
    </View>
  )
}
