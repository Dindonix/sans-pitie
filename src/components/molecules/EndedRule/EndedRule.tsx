import { Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Title } from '../../atoms/Title/Title'
import { styles } from './EndedRule.styles'

type EndedRuleProps = {
  label: string
  color: string
}

export function EndedRule({ label, color }: EndedRuleProps) {
  const texts = useTexts()
  return (
    <View>
      <Title size={20} color={color}>
        {texts.rule.ended}
      </Title>
      <Text style={[styles.label, { textDecorationColor: color }]}>{label}</Text>
    </View>
  )
}
