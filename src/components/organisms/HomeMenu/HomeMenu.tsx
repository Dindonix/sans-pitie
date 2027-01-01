import { Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'
import { styles } from './HomeMenu.styles'

type HomeMenuProps = {
  /** The game to resume, if there is one. */
  progress?: { number: number; playerNames: string[] }
  onResume: () => void
  onNewGame: () => void
  onOpenGuide: () => void
}

export function HomeMenu({ progress, onResume, onNewGame, onOpenGuide }: HomeMenuProps) {
  const texts = useTexts()
  return (
    <View style={styles.menu}>
      {progress && (
        <>
          <Button variant="primary" label={texts.home.resume} onPress={onResume} />
          <Text style={styles.progress} numberOfLines={2}>
            {texts.game.card(progress.number)} · {progress.playerNames.join(', ')}
          </Text>
        </>
      )}
      <Button
        variant={progress ? 'secondary' : 'primary'}
        label={texts.home.newGame}
        onPress={onNewGame}
      />
      <Button label={texts.home.howToPlay} onPress={onOpenGuide} />
    </View>
  )
}
