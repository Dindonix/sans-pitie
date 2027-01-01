import { useEffect, useState } from 'react'
import { useLatest } from './useLatest'

const MIN_FUSE_MS = 8_000
const MAX_FUSE_MS = 25_000

/** A bomb that explodes after a random time, unknown to the players. */
export function useBomb(onExplode: () => void) {
  const [fuse, setFuse] = useState<number | null>(null)
  const latestOnExplode = useLatest(onExplode)

  useEffect(() => {
    if (fuse === null) return
    const timeout = setTimeout(() => {
      setFuse(null)
      latestOnExplode.current()
    }, fuse)
    return () => clearTimeout(timeout)
  }, [fuse, latestOnExplode])

  function light() {
    setFuse(MIN_FUSE_MS + Math.random() * (MAX_FUSE_MS - MIN_FUSE_MS))
  }

  return { lit: fuse !== null, light }
}
