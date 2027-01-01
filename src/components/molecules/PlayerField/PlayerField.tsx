import type { Ref } from 'react'
import { View, type TextInputInstance } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'
import { TextField } from '../../atoms/TextField/TextField'
import { styles } from './PlayerField.styles'

const MAX_LENGTH = 18

type PlayerFieldProps = {
  position: number
  name: string
  autoFocus: boolean
  removable: boolean
  inputRef: Ref<TextInputInstance>
  onChange: (name: string) => void
  onRemove: () => void
  onSubmit: () => void
}

export function PlayerField(props: PlayerFieldProps) {
  const { position, name, autoFocus, removable, inputRef, onChange, onRemove, onSubmit } = props
  const texts = useTexts()
  return (
    <View style={styles.row}>
      <TextField
        ref={inputRef}
        label={texts.players.name(position)}
        value={name}
        maxLength={MAX_LENGTH}
        autoFocus={autoFocus}
        autoCapitalize="words"
        returnKeyType="next"
        submitBehavior="submit"
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
      />
      <Button
        variant="side"
        label={texts.players.remove}
        aria-label={name ? texts.players.removeName(name) : texts.players.remove}
        hidden={!removable}
        onPress={onRemove}
      />
    </View>
  )
}
