import { Text } from 'react-native'
import { Button } from '../../components/atoms/Button/Button'
import { Title } from '../../components/atoms/Title/Title'
import { SettingRow } from '../../components/molecules/SettingRow/SettingRow'
import { PlayersForm } from '../../components/organisms/PlayersForm/PlayersForm'
import { MenuLayout } from '../../components/templates/MenuLayout/MenuLayout'
import { useBackButton } from '../../hooks/useBackButton'
import { useTexts } from '../../i18n/TextsContext'
import { colors } from '../../theme'
import type { Game, Settings } from '../../types/game'
import { styles } from './SetupPage.styles'

type SetupPageProps = {
  /** The game that the new one replaces. Its players are suggested. */
  game: Game | null
  settings: Settings
  onChangeSettings: (settings: Settings) => void
  onStart: (names: string[]) => void
  onBack: () => void
}

export function SetupPage(props: SetupPageProps) {
  const { game, settings, onChangeSettings, onStart, onBack } = props
  const texts = useTexts()
  useBackButton(onBack)

  return (
    <MenuLayout
      header={<Button variant="back" label={`‹ ${texts.game.previous}`} onPress={onBack} />}
    >
      <Title size={38} role="heading">
        {texts.setup.title}
      </Title>
      <Text style={styles.intro}>{texts.setup.intro}</Text>
      <PlayersForm
        players={game?.players}
        submitLabel={texts.setup.start}
        warning={game ? texts.setup.replaces(game.firstNumber + game.index) : undefined}
        onSubmit={(entries) => onStart(entries.map(({ name }) => name))}
      >
        <SettingRow
          label={texts.options.festive}
          hint={texts.options.festiveHint}
          checked={settings.festive}
          color={colors.accent}
          onChange={(festive) => onChangeSettings({ ...settings, festive })}
        />
      </PlayersForm>
    </MenuLayout>
  )
}
