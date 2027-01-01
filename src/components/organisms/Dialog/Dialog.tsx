import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Modal, Platform, ScrollView, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { CloseIcon } from '../../atoms/Icon/icons'
import { IconButton } from '../../atoms/IconButton/IconButton'
import { Title } from '../../atoms/Title/Title'
import { styles } from './Dialog.styles'

type DialogProps = {
  title: string
  onClose: () => void
  children: ReactNode
}

/** The title and the cross stay in place while the content scrolls. */
export function Dialog({ title, onClose, children }: DialogProps) {
  const texts = useTexts()
  return (
    <Modal transparent statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.dialog} role="dialog" aria-label={title}>
          {/* On the web, a modal focuses its first button. It has to be this one: a button
              lower in the content would make the dialog open already scrolled. */}
          <View style={styles.header}>
            <Title size={38} style={styles.title} role="heading">
              {title}
            </Title>
            <IconButton label={texts.dialog.close} icon={<CloseIcon />} onPress={onClose} />
          </View>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  )
}
