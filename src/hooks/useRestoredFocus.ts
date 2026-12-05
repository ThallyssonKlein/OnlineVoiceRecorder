import { useEffect, useRef } from 'react'
import type { RecorderState } from '@hooks/useVoiceRecorder'

// Buttons are replaced between states, which drops focus on the body. While reviewing, the player takes it instead.
export function useRestoredFocus(state: RecorderState) {
  const rowRef = useRef<HTMLDivElement>(null)
  const previousStateRef = useRef(state)

  useEffect(() => {
    if (previousStateRef.current === state) return

    previousStateRef.current = state
    if (state === 'reviewing' || document.activeElement !== document.body) return

    rowRef.current?.querySelector('button')?.focus()
  }, [state])

  return rowRef
}
