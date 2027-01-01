import { Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'
import { styles } from './SecretReader.styles'

type SecretReaderProps = {
  secret: string
  visible: boolean
  onVisibleChange: (visible: boolean) => void
}

/** Shows the secret only while the button is held, so the others cannot read it. */
export function SecretReader({ secret, visible, onVisibleChange }: SecretReaderProps) {
  const texts = useTexts()
  return (
    <View>
      {visible && <Text style={styles.secret}>{secret}</Text>}
      <Button
        variant="dark"
        label={texts.actions.holdToRead}
        onPressIn={() => onVisibleChange(true)}
        onPressOut={() => onVisibleChange(false)}
      />
    </View>
  )
}
