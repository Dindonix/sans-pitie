import { Pressable, Text } from 'react-native'
import { Switch } from '../../atoms/Switch/Switch'
import { styles } from './SettingRow.styles'

type SettingRowProps = {
  label: string
  checked: boolean
  color: string
  onChange: (checked: boolean) => void
}

export function SettingRow({ label, checked, color, onChange }: SettingRowProps) {
  return (
    <Pressable
      style={styles.row}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onPress={() => onChange(!checked)}
    >
      <Text style={styles.label}>{label}</Text>
      <Switch checked={checked} color={color} />
    </Pressable>
  )
}
