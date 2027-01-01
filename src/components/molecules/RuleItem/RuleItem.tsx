import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Title } from '../../atoms/Title/Title'
import { styles } from './RuleItem.styles'

type RuleItemProps = {
  label: string
  help: string
  remaining: number
  color: string
  /** Called once the help is on screen and has its final size. */
  onExpand: () => void
}

export function RuleItem({ label, help, remaining, color, onExpand }: RuleItemProps) {
  const [expanded, setExpanded] = useState(false)
  const texts = useTexts()

  return (
    <View>
      <Pressable
        style={styles.summary}
        role="button"
        aria-expanded={expanded}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.texts}>
          <Title size={20} color={color}>
            {texts.rule.remaining(remaining)}
          </Title>
          <Text style={styles.label}>{label}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: color }]} aria-hidden>
          <Text style={styles.badgeText}>{expanded ? '×' : '?'}</Text>
        </View>
      </Pressable>
      {expanded && (
        <Text style={styles.help} onLayout={onExpand}>
          {help}
        </Text>
      )}
    </View>
  )
}
