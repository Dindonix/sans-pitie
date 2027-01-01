import { useRef, useState, type ReactNode } from 'react'
import { Text, View, type TextInputInstance } from 'react-native'
import { MIN_PLAYERS, validatePlayers, type PlayersError } from '../../../game/validatePlayers'
import { useTexts } from '../../../i18n/TextsContext'
import type { Player, PlayerEntry } from '../../../types/game'
import { Button } from '../../atoms/Button/Button'
import { PlayerField } from '../../molecules/PlayerField/PlayerField'
import { styles } from './PlayersForm.styles'

type Row = PlayerEntry & { key: number }

type PlayersFormProps = {
  /** Without players, the form starts with empty fields. */
  players?: Player[]
  submitLabel: string
  warning?: string
  /** Shown between the names and the buttons. */
  children?: ReactNode
  onSubmit: (entries: PlayerEntry[]) => void
  onCancel?: () => void
}

const emptyEntries: PlayerEntry[] = Array.from({ length: MIN_PLAYERS }, () => ({
  id: null,
  name: '',
}))

export function PlayersForm(props: PlayersFormProps) {
  const { players, submitLabel, warning, children, onSubmit, onCancel } = props
  const texts = useTexts()
  const [rows, setRows] = useState<Row[]>(() =>
    (players ?? emptyEntries).map((entry, key) => ({ ...entry, key })),
  )
  const [error, setError] = useState<PlayersError | null>(null)
  const nextKey = useRef(rows.length)
  const [addedKey, setAddedKey] = useState<number | null>(null)
  const inputs = useRef(new Map<number, TextInputInstance>())

  function rename(key: number, name: string) {
    setError(null)
    setRows(rows.map((row) => (row.key === key ? { ...row, name } : row)))
  }

  function add() {
    const key = nextKey.current++
    setRows([...rows, { id: null, name: '', key }])
    setAddedKey(key)
  }

  function submit() {
    const entries = rows
      .map(({ id, name }) => ({ id, name: name.trim() }))
      .filter(({ name }) => name !== '')
    const problem = validatePlayers(entries.map(({ name }) => name))
    if (problem) setError(problem)
    else onSubmit(entries)
  }

  /** The names can be typed one after the other, without leaving the keyboard. */
  function goToNextField(index: number) {
    const next = rows[index + 1]
    if (next) inputs.current.get(next.key)?.focus()
    else if (rows[index].name.trim() !== '') add()
    else submit()
  }

  return (
    <View>
      {rows.map(({ key, name }, index) => (
        <PlayerField
          key={key}
          position={index + 1}
          name={name}
          autoFocus={key === addedKey}
          removable={rows.length > MIN_PLAYERS}
          inputRef={(input) => {
            if (input) inputs.current.set(key, input)
            else inputs.current.delete(key)
          }}
          onChange={(value) => rename(key, value)}
          onRemove={() => setRows(rows.filter((row) => row.key !== key))}
          onSubmit={() => goToNextField(index)}
        />
      ))}
      <View style={styles.add}>
        <Button variant="side" label={`+ ${texts.players.add}`} onPress={add} />
      </View>
      {children}
      <View style={styles.actions}>
        <View aria-live="polite">
          {error && <Text style={styles.error}>{texts.players.errors[error]}</Text>}
        </View>
        {warning !== undefined && <Text style={styles.warning}>{warning}</Text>}
        <Button variant="primary" label={submitLabel} onPress={submit} />
        {onCancel && <Button label={texts.options.cancel} onPress={onCancel} />}
      </View>
    </View>
  )
}
