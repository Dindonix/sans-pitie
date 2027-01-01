import { useState } from 'react'
import { Modal, Pressable, Text } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Title } from '../../atoms/Title/Title'
import { styles } from './AlertOverlay.styles'

/** The phone is being passed or held: an accidental touch must not hide the message. */
const LOCK_MS = 800

type AlertOverlayProps = {
  title: string
  message: string
  color: string
  onDismiss: () => void
}

export function AlertOverlay({ title, message, color, onDismiss }: AlertOverlayProps) {
  const [shownAt] = useState(() => Date.now())
  const texts = useTexts()

  function handleDismiss() {
    if (Date.now() - shownAt > LOCK_MS) onDismiss()
  }

  return (
    <Modal statusBarTranslucent navigationBarTranslucent onRequestClose={handleDismiss}>
      <Pressable
        style={[styles.overlay, { backgroundColor: color }]}
        role="button"
        onPress={handleDismiss}
      >
        <Title size={110} style={styles.title} adjustsFontSizeToFit numberOfLines={1}>
          {title}
        </Title>
        <Text style={styles.message}>{message}</Text>
        <Text style={styles.hint}>{texts.game.continue}</Text>
      </Pressable>
    </Modal>
  )
}
