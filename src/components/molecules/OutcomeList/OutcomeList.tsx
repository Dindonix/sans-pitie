import { Text, View } from 'react-native'
import { styles } from './OutcomeList.styles'

type OutcomeListProps = {
  outcomes: string[]
}

export function OutcomeList({ outcomes }: OutcomeListProps) {
  return (
    <View role="list">
      {outcomes.map((outcome) => (
        <View key={outcome} style={styles.item} role="listitem">
          <Text style={styles.text}>{outcome}</Text>
        </View>
      ))}
    </View>
  )
}
