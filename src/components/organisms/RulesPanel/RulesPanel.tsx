import { View } from 'react-native'
import type { RuleView } from '../../../game/getGameView'
import { EndedRule } from '../../molecules/EndedRule/EndedRule'
import { RuleItem } from '../../molecules/RuleItem/RuleItem'
import { styles } from './RulesPanel.styles'

type RulesPanelProps = {
  rules: RuleView[]
  endedRule?: string
  color: string
  onExpand: () => void
}

export function RulesPanel({ rules, endedRule, color, onExpand }: RulesPanelProps) {
  return (
    <View style={styles.panel}>
      {rules.map(({ id, label, help, remaining }) => (
        <RuleItem
          key={id}
          label={label}
          help={help}
          remaining={remaining}
          color={color}
          onExpand={onExpand}
        />
      ))}
      <View aria-live="polite">
        {endedRule !== undefined && <EndedRule label={endedRule} color={color} />}
      </View>
    </View>
  )
}
