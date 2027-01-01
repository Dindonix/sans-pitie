import { useEffect, useState } from 'react'
import { useLatest } from './useLatest'

const STEP_MS = 90
const MIN_STEPS = 14

type Pick = {
  index: number
  stepsLeft: number
}

/** Scrolls through the options like a wheel, then stops on a random one. */
export function useRandomPick(options: string[], onPicked: () => void) {
  const [pick, setPick] = useState<Pick | null>(null)
  const latestOnPicked = useLatest(onPicked)
  const count = options.length
  const spinning = pick !== null && pick.stepsLeft > 0

  useEffect(() => {
    if (!pick || pick.stepsLeft === 0) return
    const timeout = setTimeout(() => {
      const stepsLeft = pick.stepsLeft - 1
      setPick({ index: (pick.index + 1) % count, stepsLeft })
      if (stepsLeft === 0) latestOnPicked.current()
    }, STEP_MS)
    return () => clearTimeout(timeout)
  }, [pick, count, latestOnPicked])

  function spin() {
    if (spinning) return
    const random = () => Math.floor(Math.random() * count)
    setPick({ index: random(), stepsLeft: MIN_STEPS + random() })
  }

  return { value: pick && options[pick.index], spinning, spin }
}
