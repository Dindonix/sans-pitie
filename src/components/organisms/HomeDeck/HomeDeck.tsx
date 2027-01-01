import { Animated, Text, useWindowDimensions, View } from 'react-native'
import { useDealAnimation } from '../../../hooks/useDealAnimation'
import { useTexts } from '../../../i18n/TextsContext'
import { kindColors } from '../../../theme'
import type { CardKind } from '../../../types/card'
import { clamp } from '../../../utils/clamp'
import { Title } from '../../atoms/Title/Title'
import { styles } from './HomeDeck.styles'

/** From the back of the deck to the front. The card with the title has the color of the votes. */
const backCards: { kind: CardKind; tilt: string }[] = [
  { kind: 'eau', tilt: '1.1deg' },
  { kind: 'regle', tilt: '-0.8deg' },
  { kind: 'defi', tilt: '0.7deg' },
  { kind: 'verite', tilt: '-1deg' },
  { kind: 'duel', tilt: '0.8deg' },
]

const MAX_WIDTH = 480
/** The margins and paddings on both sides of the title. */
const SIDES = 84
/** Width of the longest line of the title, for a font size of 1. */
const TITLE_RATIO = 1.9

type HomeDeckProps = {
  /** Height that the rest of the screen needs, to fit without scrolling. */
  reservedHeight: number
}

/** The whole deck: each kind of card shows its color and its name behind the title. */
export function HomeDeck({ reservedHeight }: HomeDeckProps) {
  const texts = useTexts()
  const window = useWindowDimensions()
  const deal = useDealAnimation(backCards.length + 1)

  const strip = clamp(26, window.height * 0.042, 38)
  const fullWidthSize = (Math.min(window.width, MAX_WIDTH) - SIDES) / TITLE_RATIO
  const freeHeight = window.height - reservedHeight - strip * backCards.length
  const titleSize = clamp(68, freeHeight / 2.16, fullWidthSize)

  return (
    <View style={[styles.deck, { paddingTop: strip * backCards.length }]}>
      {backCards.map(({ kind, tilt }, index) => (
        <Animated.View
          key={kind}
          aria-hidden
          style={[
            styles.back,
            { top: strip * index, backgroundColor: kindColors[kind] },
            { transform: [{ translateY: deal[index] }, { rotate: tilt }] },
          ]}
        >
          <Text style={[styles.kind, { lineHeight: strip }]}>{texts.kinds[kind].label}</Text>
        </Animated.View>
      ))}
      <Animated.View
        style={[styles.front, { transform: [{ translateY: deal[backCards.length] }] }]}
      >
        {/* The name of the game is the same in every language. */}
        <Title
          size={titleSize}
          style={[styles.name, { lineHeight: titleSize * 1.08 }]}
          role="heading"
          aria-label="Sans pitié"
        >
          {'Sans\npitié'}
        </Title>
        <Text style={styles.tagline}>{texts.home.tagline}</Text>
        <Text style={styles.audience}>{texts.home.audience}</Text>
      </Animated.View>
    </View>
  )
}
