import { View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'
import { styles } from './GameFooter.styles'

type GameFooterProps = {
  /** Hides every button while the phone is passed around. */
  locked: boolean
  canGoBack: boolean
  canSwap: boolean
  onPrevious: () => void
  onNext: () => void
  onSwap: () => void
}

export function GameFooter(props: GameFooterProps) {
  const { locked, canGoBack, canSwap, onPrevious, onNext, onSwap } = props
  const texts = useTexts()
  return (
    <View style={styles.footer}>
      <Button variant="side" label={texts.game.previous} hidden={locked || !canGoBack} onPress={onPrevious} />
      <Button variant="next" label={texts.game.next} hidden={locked} onPress={onNext} />
      <Button variant="side" label={texts.game.swap} hidden={locked || !canSwap} onPress={onSwap} />
    </View>
  )
}
