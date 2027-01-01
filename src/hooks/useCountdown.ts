import { useEffect, useState } from 'react'
import { useLatest } from './useLatest'

const REFRESH_MS = 200

/** Counts down from `seconds`. `remaining` is null while stopped. */
export function useCountdown(seconds: number, onEnd: () => void) {
  const [endTime, setEndTime] = useState<number | null>(null)
  const [remaining, setRemaining] = useState<number | null>(null)
  const latestOnEnd = useLatest(onEnd)

  // The clock is read at each tick: a slowed down timer must not make the game longer.
  useEffect(() => {
    if (endTime === null) return
    const interval = setInterval(() => {
      const left = Math.ceil((endTime - Date.now()) / 1000)
      if (left > 0) {
        setRemaining(left)
        return
      }
      setEndTime(null)
      setRemaining(null)
      latestOnEnd.current()
    }, REFRESH_MS)
    return () => clearInterval(interval)
  }, [endTime, latestOnEnd])

  function start() {
    setRemaining(seconds)
    setEndTime(Date.now() + seconds * 1000)
  }

  function stop() {
    setRemaining(null)
    setEndTime(null)
  }

  return { remaining, start, stop }
}
