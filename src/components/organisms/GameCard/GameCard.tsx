import { useState } from 'react'
import { Animated, Text, useWindowDimensions, View } from 'react-native'
import { useCardAnimation } from '../../../hooks/useCardAnimation'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { useSwipeLeft } from '../../../hooks/useSwipeLeft'
import { useTexts } from '../../../i18n/TextsContext'
import { kindColors } from '../../../theme'
import type { CardView } from '../../../types/card'
import type { Signal } from '../../../types/signal'
import { clamp } from '../../../utils/clamp'
import { SwipeIcon } from '../../atoms/Icon/icons'
import { Title } from '../../atoms/Title/Title'
import { Countdown } from '../../molecules/Countdown/Countdown'
import { OutcomeList } from '../../molecules/OutcomeList/OutcomeList'
import { CardButton } from './CardButton'
import { styles } from './GameCard.styles'

type GameCardProps = {
  card: CardView
  number: number
  playerNames: string[]
  /** True while a bomb is lit: the card shakes and cannot be swiped. */
  locked: boolean
  paused: boolean
  hinting: boolean
  onLockedChange: (locked: boolean) => void
  onStart: () => void
  onSignal: (signal: Signal) => void
  onSwipe: () => void
}

export function GameCard(props: GameCardProps) {
  const { card, number, playerNames, locked, paused, hinting } = props
  const { onLockedChange, onStart, onSignal, onSwipe } = props
  const [secretVisible, setSecretVisible] = useState(false)
  const texts = useTexts()
  const window = useWindowDimensions()
  const reducedMotion = useReducedMotion()
  const transform = useCardAnimation({ shaking: locked, hinting, reducedMotion })
  const { x, panHandlers } = useSwipeLeft({
    disabled: locked || secretVisible,
    reducedMotion,
    onSwipe,
  })
  const tilt = x.interpolate({ inputRange: [-400, 0], outputRange: ['-18deg', '0deg'] })

  return (
    <Animated.View
      {...panHandlers}
      style={[
        styles.card,
        { backgroundColor: kindColors[card.kind] },
        { transform: [{ translateX: x }, { rotate: tilt }, ...transform] },
      ]}
    >
      <View style={styles.hint} aria-hidden>
        <SwipeIcon />
      </View>
      <Title
        // Small screens keep their room for the text.
        size={clamp(84, (window.height - 300) * 0.31, 190)}
        style={styles.number}
        aria-label={texts.game.card(number)}
      >
        {number}
      </Title>
      <Text style={styles.kind}>{texts.kinds[card.kind].label}</Text>
      <Title size={clamp(36, window.width * 0.106, 54)} style={styles.title} role="heading">
        {card.title}
      </Title>
      {!secretVisible && (
        <>
          <Text style={styles.text}>{card.text}</Text>
          {card.ruleDuration !== undefined && (
            <Text style={[styles.text, styles.duration]}>
              {texts.rule.duration(card.ruleDuration)}
            </Text>
          )}
          <OutcomeList outcomes={card.outcomes} />
        </>
      )}
      <View style={styles.actions}>
        {card.timer !== undefined && (
          <Countdown
            seconds={card.timer}
            paused={paused}
            onStart={onStart}
            onEnd={() => onSignal('timeUp')}
          />
        )}
        {card.action && (
          <CardButton
            action={card.action}
            playerNames={playerNames}
            secretVisible={secretVisible}
            onSecretVisibleChange={setSecretVisible}
            onLockedChange={onLockedChange}
            onStart={onStart}
            onSignal={onSignal}
          />
        )}
      </View>
    </Animated.View>
  )
}
