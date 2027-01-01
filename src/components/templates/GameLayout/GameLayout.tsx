import { useState, type ReactNode, type Ref } from 'react'
import { ScrollView, View, type ScrollViewInstance } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { CardStack } from '../../molecules/CardStack/CardStack'
import { styles } from './GameLayout.styles'

const MIN_CARD_HEIGHT = 340
/** Height kept under the card for the rules. */
const PANEL_HEIGHT = 64

type GameLayoutProps = {
  header: ReactNode
  card: ReactNode
  panel: ReactNode
  footer: ReactNode
  scrollRef: Ref<ScrollViewInstance>
}

/** The card fills the screen between the header and the footer, over two blank cards. */
export function GameLayout({ header, card, panel, footer, scrollRef }: GameLayoutProps) {
  const { top, bottom } = useSafeAreaInsets()
  const [height, setHeight] = useState(0)
  const cardHeight = Math.max(MIN_CARD_HEIGHT, height - PANEL_HEIGHT)

  return (
    <View style={[styles.page, { paddingTop: top + 10, paddingBottom: bottom + 4 }]}>
      <View style={styles.column}>{header}</View>
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.column}
        showsVerticalScrollIndicator={false}
        onLayout={({ nativeEvent }) => setHeight(nativeEvent.layout.height)}
      >
        <CardStack style={{ minHeight: cardHeight }} aria-live="polite">
          {card}
        </CardStack>
        {panel}
      </ScrollView>
      <View style={styles.column}>{footer}</View>
    </View>
  )
}
