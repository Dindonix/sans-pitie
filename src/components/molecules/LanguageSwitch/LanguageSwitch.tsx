import { Pressable, Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { LANGUAGES, type Language } from '../../../types/language'
import { styles } from './LanguageSwitch.styles'

// Each language is written in its own words, for those who do not read the current one.
const names: Record<Language, string> = { fr: 'Français', en: 'English' }

type LanguageSwitchProps = {
  language: Language
  onChange: (language: Language) => void
}

export function LanguageSwitch({ language, onChange }: LanguageSwitchProps) {
  const texts = useTexts()
  return (
    <View style={styles.group} role="radiogroup" aria-label={texts.options.language}>
      {LANGUAGES.map((option) => {
        const checked = option === language
        return (
          <Pressable
            key={option}
            style={[styles.option, checked && styles.checked]}
            role="radio"
            aria-checked={checked}
            aria-label={names[option]}
            onPress={() => onChange(option)}
          >
            <Text style={[styles.text, checked && styles.checkedText]}>{names[option]}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}
