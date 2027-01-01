import { useState } from 'react'
import { Text } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'
import { styles } from './AnswerReveal.styles'

type AnswerRevealProps = {
  answer: string
}

export function AnswerReveal({ answer }: AnswerRevealProps) {
  const [revealed, setRevealed] = useState(false)
  const texts = useTexts()

  if (revealed) return <Text style={styles.answer}>{answer}</Text>
  return <Button variant="dark" label={texts.actions.reveal} onPress={() => setRevealed(true)} />
}
