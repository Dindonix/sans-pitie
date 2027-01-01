import { useTexts } from '../../../i18n/TextsContext'
import type { CardAction } from '../../../types/card'
import type { Signal } from '../../../types/signal'
import { AnswerReveal } from '../../molecules/AnswerReveal/AnswerReveal'
import { Bomb } from '../../molecules/Bomb/Bomb'
import { RandomPicker } from '../../molecules/RandomPicker/RandomPicker'
import { SecretReader } from '../../molecules/SecretReader/SecretReader'

type CardButtonProps = {
  action: CardAction
  playerNames: string[]
  secretVisible: boolean
  onSecretVisibleChange: (visible: boolean) => void
  onLockedChange: (locked: boolean) => void
  onStart: () => void
  onSignal: (signal: Signal) => void
}

/** The molecule that goes with the action of a card. */
export function CardButton({ action, ...props }: CardButtonProps) {
  const texts = useTexts()
  switch (action.type) {
    case 'pickPlayer':
      return (
        <RandomPicker
          label={texts.actions.pickPlayer}
          options={props.playerNames}
          onStart={props.onStart}
          onPicked={() => props.onSignal('picked')}
        />
      )
    case 'pickOption':
      return (
        <RandomPicker
          label={action.label}
          options={action.options}
          onStart={props.onStart}
          onPicked={() => props.onSignal('picked')}
        />
      )
    case 'bomb':
      return (
        <Bomb
          onStart={props.onStart}
          onLitChange={props.onLockedChange}
          onExplode={() => props.onSignal('exploded')}
        />
      )
    case 'secret':
      return (
        <SecretReader
          secret={action.mission}
          visible={props.secretVisible}
          onVisibleChange={props.onSecretVisibleChange}
        />
      )
    case 'reveal':
      return <AnswerReveal answer={action.answer} />
  }
}
