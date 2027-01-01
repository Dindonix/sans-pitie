import { useEffect, useState } from 'react'
import { useCountdown } from '../../../hooks/useCountdown'
import { useTexts } from '../../../i18n/TextsContext'
import { Button } from '../../atoms/Button/Button'

type CountdownProps = {
  seconds: number
  /** Stops the countdown, for instance while the options are open. */
  paused: boolean
  onStart: () => void
  onEnd: () => void
}

export function Countdown({ seconds, paused, onStart, onEnd }: CountdownProps) {
  const [started, setStarted] = useState(false)
  const texts = useTexts()
  const { remaining, start, stop } = useCountdown(seconds, onEnd)
  const running = remaining !== null

  useEffect(() => {
    if (paused && running) stop()
  })

  function handlePress() {
    if (running) return stop()
    setStarted(true)
    onStart()
    start()
  }

  const idleLabel = started ? texts.actions.restartTimer(seconds) : texts.actions.startTimer(seconds)
  return (
    <Button
      variant="dark"
      label={running ? texts.actions.stopTimer(remaining) : idleLabel}
      onPress={handlePress}
    />
  )
}
