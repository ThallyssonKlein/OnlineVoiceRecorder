import { act, renderHook } from '@testing-library/react'
import { useRecordingTimer } from '@hooks/useRecordingTimer'

afterEach(() => jest.useRealTimers())

function renderTimer() {
  return renderHook(({ isRunning }) => useRecordingTimer(isRunning), { initialProps: { isRunning: true } })
}

describe('useRecordingTimer', () => {
  it('should keep fractions of a second across pauses and ignore paused time', () => {
    jest.useFakeTimers()
    const { result, rerender } = renderTimer()

    act(() => jest.advanceTimersByTime(1_600))
    rerender({ isRunning: false })
    act(() => jest.advanceTimersByTime(5_000))
    expect(result.current.seconds).toBe(1)
    rerender({ isRunning: true })
    act(() => jest.advanceTimersByTime(1_600))

    expect(result.current.seconds).toBe(3)
  })

  it('should start again from zero after a reset', () => {
    jest.useFakeTimers()
    const { result, rerender } = renderTimer()
    act(() => jest.advanceTimersByTime(3_000))
    rerender({ isRunning: false })

    act(() => result.current.resetTimer())
    expect(result.current.seconds).toBe(0)
    rerender({ isRunning: true })
    act(() => jest.advanceTimersByTime(2_000))

    expect(result.current.seconds).toBe(2)
  })
})
