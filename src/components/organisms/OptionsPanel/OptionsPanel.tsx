import { useState } from 'react'
import { Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import type { Settings } from '../../../types/game'
import { Button } from '../../atoms/Button/Button'
import { LanguageSwitch } from '../../molecules/LanguageSwitch/LanguageSwitch'
import { SettingRow } from '../../molecules/SettingRow/SettingRow'
import { styles } from './OptionsPanel.styles'

type OptionsPanelProps = {
  settings: Settings
  color: string
  onChangeSettings: (settings: Settings) => void
  onEditPlayers: () => void
  onOpenGuide: () => void
  onRestart: () => void
  onQuit: () => void
  onClose: () => void
}

export function OptionsPanel(props: OptionsPanelProps) {
  const { settings, color, onChangeSettings, onEditPlayers, onOpenGuide } = props
  const { onRestart, onQuit, onClose } = props
  const texts = useTexts()
  const [confirming, setConfirming] = useState(false)

  return (
    <View>
      <View style={styles.language}>
        <Text style={styles.label}>{texts.options.language}</Text>
        <LanguageSwitch
          language={settings.language}
          onChange={(language) => onChangeSettings({ ...settings, language })}
        />
      </View>
      <SettingRow
        label={texts.options.festive}
        hint={texts.options.festiveHint}
        checked={settings.festive}
        color={color}
        onChange={(festive) => onChangeSettings({ ...settings, festive })}
      />
      <SettingRow
        label={texts.options.sound}
        checked={settings.sound}
        color={color}
        onChange={(sound) => onChangeSettings({ ...settings, sound })}
      />
      <Button variant="row" label={texts.options.editPlayers} onPress={onEditPlayers} />
      <Button variant="row" label={texts.home.howToPlay} onPress={onOpenGuide} />
      <Button
        variant="row"
        label={confirming ? texts.options.confirm : texts.options.restart}
        onPress={confirming ? onRestart : () => setConfirming(true)}
      />
      <Button variant="row" label={texts.options.quit} onPress={onQuit} />
      <View style={styles.close}>
        <Button variant="primary" label={texts.options.close} onPress={onClose} />
      </View>
      <Text style={styles.help}>{settings.festive ? texts.options.safety : texts.options.skip}</Text>
    </View>
  )
}
