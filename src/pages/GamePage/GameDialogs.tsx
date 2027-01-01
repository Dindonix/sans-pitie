import { Dialog } from '../../components/organisms/Dialog/Dialog'
import { GuidePanel } from '../../components/organisms/GuidePanel/GuidePanel'
import { OptionsPanel } from '../../components/organisms/OptionsPanel/OptionsPanel'
import { PlayersForm } from '../../components/organisms/PlayersForm/PlayersForm'
import { restart, updatePlayers } from '../../game/game'
import { useTexts } from '../../i18n/TextsContext'
import type { Game, Settings } from '../../types/game'

export type DialogName = 'options' | 'players' | 'guide'

type GameDialogsProps = {
  name: DialogName | null
  game: Game
  settings: Settings
  color: string
  onOpen: (name: DialogName | null) => void
  onChangeGame: (game: Game) => void
  onChangeSettings: (settings: Settings) => void
  onQuit: () => void
}

/** One dialog whose content changes: iOS cannot open a modal while another one closes. */
export function GameDialogs(props: GameDialogsProps) {
  const { name, game, settings, color, onOpen, onChangeGame, onChangeSettings, onQuit } = props
  const texts = useTexts()
  const titles: Record<DialogName, string> = {
    options: texts.options.title,
    players: texts.setup.title,
    guide: texts.home.howToPlay,
  }
  const close = () => onOpen(null)

  if (!name) return null
  return (
    // The key scrolls back to the top when the content changes.
    <Dialog key={name} title={titles[name]} onClose={close}>
      {name === 'options' && (
        <OptionsPanel
          settings={settings}
          color={color}
          onChangeSettings={onChangeSettings}
          onEditPlayers={() => onOpen('players')}
          onOpenGuide={() => onOpen('guide')}
          onRestart={() => {
            onChangeGame(restart(game))
            close()
          }}
          onQuit={onQuit}
          onClose={close}
        />
      )}
      {name === 'players' && (
        <PlayersForm
          players={game.players}
          submitLabel={texts.players.save}
          onSubmit={(entries) => {
            onChangeGame(updatePlayers(game, entries))
            close()
          }}
          onCancel={close}
        />
      )}
      {name === 'guide' && <GuidePanel onClose={close} />}
    </Dialog>
  )
}
