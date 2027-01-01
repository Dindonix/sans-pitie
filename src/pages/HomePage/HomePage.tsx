import { useState } from 'react'
import { Text, View } from 'react-native'
import { Title } from '../../components/atoms/Title/Title'
import { CardStack } from '../../components/molecules/CardStack/CardStack'
import { LanguageSwitch } from '../../components/molecules/LanguageSwitch/LanguageSwitch'
import { Dialog } from '../../components/organisms/Dialog/Dialog'
import { GuidePanel } from '../../components/organisms/GuidePanel/GuidePanel'
import { HomeMenu } from '../../components/organisms/HomeMenu/HomeMenu'
import { MenuLayout } from '../../components/templates/MenuLayout/MenuLayout'
import { useTexts } from '../../i18n/TextsContext'
import type { Game, Settings } from '../../types/game'
import { styles } from './HomePage.styles'

type HomePageProps = {
  game: Game | null
  settings: Settings
  onChangeSettings: (settings: Settings) => void
  onResume: () => void
  onNewGame: () => void
}

export function HomePage(props: HomePageProps) {
  const { game, settings, onChangeSettings, onResume, onNewGame } = props
  const texts = useTexts()
  const [guideOpen, setGuideOpen] = useState(false)
  const closeGuide = () => setGuideOpen(false)

  return (
    <MenuLayout
      header={
        <View style={styles.language}>
          <LanguageSwitch
            language={settings.language}
            onChange={(language) => onChangeSettings({ ...settings, language })}
          />
        </View>
      }
    >
      <CardStack style={styles.stack}>
        <View style={styles.card}>
          {/* The name of the game is the same in every language. */}
          <Title size={92} style={styles.name} role="heading" aria-label="Sans pitié">
            {'Sans\npitié'}
          </Title>
          <Text style={styles.tagline}>{texts.home.tagline}</Text>
          <Text style={styles.audience}>{texts.home.audience}</Text>
        </View>
      </CardStack>
      <HomeMenu
        progress={
          game
            ? {
                number: game.firstNumber + game.index,
                playerNames: game.players.map(({ name }) => name),
              }
            : undefined
        }
        onResume={onResume}
        onNewGame={onNewGame}
        onOpenGuide={() => setGuideOpen(true)}
      />
      {guideOpen && (
        <Dialog title={texts.home.howToPlay} onClose={closeGuide}>
          <GuidePanel onClose={closeGuide} />
        </Dialog>
      )}
    </MenuLayout>
  )
}
