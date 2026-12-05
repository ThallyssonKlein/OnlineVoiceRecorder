import { act, renderHook } from '@testing-library/react'
import { useAudioLevels } from '@hooks/useAudioLevels'

afterEach(() => jest.useRealTimers())

const FRAME_MS = 16

describe('useAudioLevels', () => {
  it('should scroll new levels in while recording and flatten them when it stops', () => {
    jest.useFakeTimers()
    const readLevel = () => 0.8
    const { result, rerender } = renderHook(({ isRecording }) => useAudioLevels(readLevel, isRecording), {
      initialProps: { isRecording: true },
    })

    act(() => jest.advanceTimersByTime(FRAME_MS * 6))
    expect(result.current).toHaveLength(40)
    expect(result.current.at(-1)).toBe(0.8)
    rerender({ isRecording: false })

    expect(result.current.every(level => level === 0.15)).toBe(true)
  })

  it('should not read the microphone while not recording', () => {
    jest.useFakeTimers()
    const readLevel = jest.fn(() => 0.8)
    renderHook(() => useAudioLevels(readLevel, false))

    act(() => jest.advanceTimersByTime(FRAME_MS * 10))

    expect(readLevel).not.toHaveBeenCalled()
  })
})
