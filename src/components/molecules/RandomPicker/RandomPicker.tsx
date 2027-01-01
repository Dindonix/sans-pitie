import { useRandomPick } from '../../../hooks/useRandomPick'
import { Button } from '../../atoms/Button/Button'

type RandomPickerProps = {
  label: string
  options: string[]
  onStart: () => void
  onPicked: () => void
}

/** A button that draws one of the options, and can be pressed again. */
export function RandomPicker({ label, options, onStart, onPicked }: RandomPickerProps) {
  const { value, spinning, spin } = useRandomPick(options, onPicked)

  function handlePress() {
    onStart()
    spin()
  }

  return (
    <Button
      variant={value !== null && !spinning ? 'result' : 'dark'}
      label={value ?? label}
      aria-live={spinning ? 'off' : 'polite'}
      onPress={handlePress}
    />
  )
}
