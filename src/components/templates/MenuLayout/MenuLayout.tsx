import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { styles } from './MenuLayout.styles'

type MenuLayoutProps = {
  header: ReactNode
  children: ReactNode
}

/** A narrow column that scrolls, for the screens outside the game. */
export function MenuLayout({ header, children }: MenuLayoutProps) {
  const { top, bottom } = useSafeAreaInsets()
  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: top + 10, paddingBottom: bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>{header}</View>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
