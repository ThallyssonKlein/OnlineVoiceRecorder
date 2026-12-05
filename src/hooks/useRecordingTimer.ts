import { useCallback, useEffect, useRef, useState } from 'react'

const TICK_MS = 200
const MS_PER_SECOND = 1_000

export function useRecordingTimer(isRunning: boolean) {
  const [seconds, setSeconds] = useState(0)
  const elapsedMsRef = useRef(0)

  useEffect(() => {
    if (!isRunning) return

    const startedAt = Date.now()
    const elapsedBeforeMs = elapsedMsRef.current
    const update = () => {
      elapsedMsRef.current = elapsedBeforeMs + Date.now() - startedAt
      setSeconds(Math.floor(elapsedMsRef.current / MS_PER_SECOND))
    }
    const intervalId = window.setInterval(update, TICK_MS)

    return () => {
      window.clearInterval(intervalId)
      update()
    }
  }, [isRunning])

  // Only call while the timer is not running: pausing records the elapsed time again.
  const resetTimer = useCallback(() => {
    elapsedMsRef.current = 0
    setSeconds(0)
  }, [])

  return { seconds, resetTimer }
}
