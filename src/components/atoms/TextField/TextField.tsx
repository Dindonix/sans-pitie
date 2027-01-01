import type { Ref } from 'react'
import { TextInput, type TextInputInstance, type TextInputProps } from 'react-native'
import { colors } from '../../../theme'
import { styles } from './TextField.styles'

type TextFieldProps = Omit<TextInputProps, 'style' | 'aria-label' | 'ref'> & {
  label: string
  ref?: Ref<TextInputInstance>
}

/** A field whose label is also its placeholder. */
export function TextField({ label, ...props }: TextFieldProps) {
  return (
    <TextInput
      style={styles.input}
      aria-label={label}
      placeholder={label}
      placeholderTextColor={colors.placeholder}
      autoComplete="off"
      autoCorrect={false}
      {...props}
    />
  )
}
