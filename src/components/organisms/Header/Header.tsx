import { Text, View } from 'react-native'
import { useTexts } from '../../../i18n/TextsContext'
import { MenuIcon } from '../../atoms/Icon/icons'
import { IconButton } from '../../atoms/IconButton/IconButton'
import { Title } from '../../atoms/Title/Title'
import { styles } from './Header.styles'

type HeaderProps = {
  reader: string
  locked: boolean
  onOpenMenu: () => void
}

export function Header({ reader, locked, onOpenMenu }: HeaderProps) {
  const texts = useTexts()
  return (
    <View style={styles.header}>
      <View style={styles.turn}>
        <Text style={styles.label}>{texts.game.phoneTo}</Text>
        <Title size={26} style={styles.reader} numberOfLines={1}>
          {reader}
        </Title>
      </View>
      {!locked && <IconButton label={texts.options.title} icon={<MenuIcon />} onPress={onOpenMenu} />}
    </View>
  )
}
