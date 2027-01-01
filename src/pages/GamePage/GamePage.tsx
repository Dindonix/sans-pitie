import { useEffect, useRef, useState } from 'react'
import type { ScrollViewInstance } from 'react-native'
import { AlertOverlay } from '../../components/molecules/AlertOverlay/AlertOverlay'
import { EndedRule } from '../../components/molecules/EndedRule/EndedRule'
import { Toast } from '../../components/molecules/Toast/Toast'
import { GameCard } from '../../components/organisms/GameCard/GameCard'
import { GameFooter } from '../../components/organisms/GameFooter/GameFooter'
import { Header } from '../../components/organisms/Header/Header'
import { RulesPanel } from '../../components/organisms/RulesPanel/RulesPanel'
import { GameLayout } from '../../components/templates/GameLayout/GameLayout'
import { formatText } from '../../game/formatText'
import { goToNext, goToPrevious, swapCard } from '../../game/game'
import { getGameView } from '../../game/getGameView'
import { useArrowKeys } from '../../hooks/useArrowKeys'
import { useBackButton } from '../../hooks/useBackButton'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useTexts } from '../../i18n/TextsContext'
import { kindColors } from '../../theme'
import type { Game, Settings } from '../../types/game'
import type { Signal } from '../../types/signal'
import { playSignal, prepareSounds } from '../../utils/signals'
import { GameDialogs, type DialogName } from './GameDialogs'

type GamePageProps = {
  game: Game
  settings: Settings
  onChangeGame: (game: Game) => void
  onChangeSettings: (settings: Settings) => void
  onQuit: () => void
}

export function GamePage(props: GamePageProps) {
  const { game, settings, onChangeGame, onChangeSettings, onQuit } = props
  const texts = useTexts()
  const [dialog, setDialog] = useState<DialogName | null>(null)
  const [alert, setAlert] = useState<Signal | null>(null)
  const [locked, setLocked] = useState(false)
  const [hinting, setHinting] = useState(true)
  const [toastVisible, setToastVisible] = useState(false)
  const scrollRef = useRef<ScrollViewInstance>(null)
  const reducedMotion = useReducedMotion()

  const { number, reader, card, rules, endedRule } = getGameView(game, settings)
  const color = kindColors[card.kind]
  const deal = game.deals[game.index]

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false })
  }, [number])

  function changeCard(next: Game) {
    setHinting(false)
    setToastVisible(next.index > game.index)
    onChangeGame(next)
  }

  const showNext = () => changeCard(goToNext(game))
  const showPrevious = () => changeCard(goToPrevious(game))

  function handleSignal(signal: Signal) {
    playSignal(signal, settings.sound)
    if (signal !== 'picked') setAlert(signal)
  }

  useArrowKeys({
    disabled: locked || dialog !== null || alert !== null,
    onLeft: showPrevious,
    onRight: showNext,
  })

  // While a bomb is lit, the button does nothing. Dialogs handle it themselves.
  useBackButton(locked ? () => {} : onQuit)

  return (
    <>
      <GameLayout
        scrollRef={scrollRef}
        header={<Header reader={reader} locked={locked} onOpenMenu={() => setDialog('options')} />}
        card={
          <GameCard
            // A new card starts from a clean state: timer, draw, answer and position.
            key={`${number}-${deal.cardId}-${deal.aId}-${deal.bId}`}
            card={card}
            number={number}
            playerNames={game.players.map(({ name }) => name)}
            locked={locked}
            paused={dialog !== null}
            hinting={hinting}
            onLockedChange={setLocked}
            onStart={prepareSounds}
            onSignal={handleSignal}
            onSwipe={showNext}
          />
        }
        panel={
          <RulesPanel
            rules={rules}
            endedRule={endedRule}
            color={color}
            onExpand={() => scrollRef.current?.scrollToEnd({ animated: !reducedMotion })}
          />
        }
        footer={
          <GameFooter
            locked={locked}
            canGoBack={game.index > 0}
            canSwap={card.kind !== 'eau'}
            onPrevious={showPrevious}
            onNext={showNext}
            onSwap={() => changeCard(swapCard(game))}
          />
        }
      />
      {toastVisible && endedRule !== undefined && (
        <Toast
          key={number}
          color={color}
          reducedMotion={reducedMotion}
          onDismiss={() => setToastVisible(false)}
        >
          <EndedRule label={endedRule} color={color} />
        </Toast>
      )}
      <GameDialogs
        name={dialog}
        game={game}
        settings={settings}
        color={color}
        onOpen={setDialog}
        onChangeGame={onChangeGame}
        onChangeSettings={onChangeSettings}
        onQuit={onQuit}
      />
      {alert && (
        <AlertOverlay
          title={alert === 'exploded' ? texts.game.explosion : texts.game.timeUp}
          message={
            alert === 'exploded'
              ? formatText(texts.game.explosionText, settings)
              : texts.game.timeUpText
          }
          color={color}
          onDismiss={() => setAlert(null)}
        />
      )}
    </>
  )
}
