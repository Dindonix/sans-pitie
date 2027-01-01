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
      <View style={styles.row}>
        <Button
          variant="next"
          label={progress ? texts.home.resume : texts.home.newGame}
          onPress={progress ? onResume : onNewGame}
        />
      </View>
      {progress && (
        <Text style={styles.progress} numberOfLines={1}>
          {texts.home.progress(progress.number, progress.playerNames.join(', '))}
        </Text>
      )}
      <View style={[styles.row, styles.others]}>
        {progress && <Button label={texts.home.newGame} onPress={onNewGame} />}
        <Button label={texts.home.howToPlay} onPress={onOpenGuide} />
      </View>
    </View>
  )
}
