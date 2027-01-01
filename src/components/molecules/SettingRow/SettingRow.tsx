import { Pressable, Text, View } from 'react-native'
import { Switch } from '../../atoms/Switch/Switch'
import { styles } from './SettingRow.styles'

type SettingRowProps = {
  label: string
  /** Explains the setting, in smaller letters under the label. */
  hint?: string
  checked: boolean
  color: string
  onChange: (checked: boolean) => void
}

export function SettingRow({ label, hint, checked, color, onChange }: SettingRowProps) {
  return (
    <Pressable
      style={styles.row}
      role="switch"
      aria-checked={checked}
      aria-label={hint ? `${label} ${hint}` : label}
      onPress={() => onChange(!checked)}
    >
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        {hint !== undefined && <Text style={styles.hint}>{hint}</Text>}
      </View>
      <Switch checked={checked} color={color} />
    </Pressable>
  )
}
