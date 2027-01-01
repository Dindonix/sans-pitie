import { useEffect, useState } from 'react'
import type { SavedState } from '../game/savedState'
import { loadState, saveState } from '../utils/storage'

/** The state kept on the device. It is null until it has been read. */
export function useSavedState() {
  const [state, setState] = useState<SavedState | null>(null)

  useEffect(() => {
    let active = true
    loadState().then((loaded) => {
      if (active) setState(loaded)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (state) saveState(state)
  }, [state])

  return [state, setState] as const
}
