import { useEffect, useRef } from 'react'

/** A ref to the last rendered value, for callbacks that outlive the render they come from. */
export function useLatest<T>(value: T) {
  const ref = useRef(value)
  useEffect(() => {
    ref.current = value
  })
  return ref
}
