import { Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { kindColors } from '../../../theme'
import type { CardKind } from '../../../types/card'
import { Button } from '../../atoms/Button/Button'
import { Title } from '../../atoms/Title/Title'
import { styles } from './GuidePanel.styles'

const kinds = Object.keys(kindColors) as CardKind[]

type GuidePanelProps = {
  onClose: () => void
}

export function GuidePanel({ onClose }: GuidePanelProps) {
  const texts = useTexts()
  const { steps, vocabularyTitle, vocabulary, alcoholFree, kindsTitle, close } = texts.guide

  return (
    <View style={styles.panel}>
      {steps.map((step, index) => (
        <View key={step} style={styles.row}>
          <Title size={24} style={styles.number}>
            {index + 1}
          </Title>
          <Text style={styles.text}>{step}</Text>
        </View>
      ))}

      <Title size={24} style={styles.heading} role="heading">
        {vocabularyTitle}
      </Title>
      {vocabulary.map(({ term, text }) => (
        <Text key={term} style={styles.text}>
          <Text style={styles.term}>{term}</Text>
          {`\n${text}`}
        </Text>
      ))}
      <Text style={styles.text}>{alcoholFree}</Text>

      <Title size={24} style={styles.heading} role="heading">
        {kindsTitle}
      </Title>
      {kinds.map((kind) => (
        <View key={kind} style={styles.row}>
          <View style={[styles.card, { backgroundColor: kindColors[kind] }]} />
          <Text style={styles.text}>
            <Text style={styles.term}>{texts.kinds[kind].label}</Text>
            {`\n${texts.kinds[kind].help}`}
          </Text>
        </View>
      ))}

      <View style={styles.close}>
        <Button variant="primary" label={close} onPress={onClose} />
      </View>
    </View>
  )
}
