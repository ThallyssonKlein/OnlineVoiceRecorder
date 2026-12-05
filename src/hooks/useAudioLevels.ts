import { useEffect, useState } from 'react'

const BAR_COUNT = 40
const IDLE_LEVEL = 0.15
const FRAMES_PER_BAR = 5
const IDLE_LEVELS: number[] = Array.from({ length: BAR_COUNT }, () => IDLE_LEVEL)

export function useAudioLevels(readLevel: () => number, isRecording: boolean): number[] {
  const [levels, setLevels] = useState(IDLE_LEVELS)

  useEffect(() => {
    if (!isRecording) return

    let frameCount = 0
    let frameId = 0
    const draw = () => {
      frameCount += 1
      if (frameCount % FRAMES_PER_BAR === 0) {
        const level = readLevel()
        setLevels(current => [...current.slice(1), level])
      }
      frameId = requestAnimationFrame(draw)
    }
    frameId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frameId)
      setLevels(IDLE_LEVELS)
    }
  }, [readLevel, isRecording])

  return levels
}
