import { useEffect, useState } from 'react'
import { useBomb } from '../../../hooks/useBomb'
import { useLatest } from '../../../hooks/useLatest'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'

type BombProps = {
  onStart: () => void
  onLitChange: (lit: boolean) => void
  onExplode: () => void
}

export function Bomb({ onStart, onLitChange, onExplode }: BombProps) {
  const [used, setUsed] = useState(false)
  const texts = useTexts()
  const { lit, light } = useBomb(onExplode)
  const latestOnLitChange = useLatest(onLitChange)

  useEffect(() => {
    latestOnLitChange.current(lit)
  }, [lit, latestOnLitChange])

  function handlePress() {
    setUsed(true)
    onStart()
    light()
  }

  const idleLabel = used ? texts.actions.lightAgain : texts.actions.light
  return (
    <Button
      variant="dark"
      label={lit ? texts.actions.lit : idleLabel}
      disabled={lit}
      onPress={handlePress}
    />
  )
}
