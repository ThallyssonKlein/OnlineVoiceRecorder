import { act, renderHook } from '@testing-library/react'
import { useVoiceRecorder } from '@hooks/useVoiceRecorder'
import { startMicrophoneRecorder } from '@services/microphoneRecorder'
import type { MicrophoneRecorder } from '@services/microphoneRecorder'

jest.mock('@services/microphoneRecorder', () => ({ startMicrophoneRecorder: jest.fn() }))
jest.mock('@services/logger', () => ({ logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() } }))

afterEach(() => jest.clearAllMocks())

function installMicrophone(audio = new Blob(['audio'])) {
  const recorder: jest.Mocked<MicrophoneRecorder> = {
    pause: jest.fn(),
    resume: jest.fn(),
    stop: jest.fn(),
    discard: jest.fn(),
    readLevel: jest.fn(() => 0.5),
  }
  jest.mocked(startMicrophoneRecorder).mockImplementation(async ({ onStop }) => {
    recorder.stop.mockImplementation(() => onStop(audio))
    return recorder
  })
  let urlCount = 0
  const revokeObjectURL = jest.fn()
  Object.assign(URL, { createObjectURL: jest.fn(() => `blob:recording-${++urlCount}`), revokeObjectURL })

  return { recorder, revokeObjectURL }
}

async function renderRecording() {
  const view = renderHook(() => useVoiceRecorder())
  await act(() => view.result.current.start())

  return view
}

describe('useVoiceRecorder', () => {
  it('should go through recording, paused and reviewing with one recorder', async () => {
    const { recorder } = installMicrophone()
    const { result } = await renderRecording()
    expect(result.current.state).toBe('recording')

    act(() => result.current.handlePause())
    expect(result.current.state).toBe('paused')
    act(() => result.current.handleResume())
    expect(result.current.state).toBe('recording')
    act(() => result.current.handleStop())

    expect(result.current.state).toBe('reviewing')
    expect(result.current.audioUrl).toBe('blob:recording-1')
    expect(recorder.pause).toHaveBeenCalledTimes(1)
    expect(recorder.resume).toHaveBeenCalledTimes(1)
    expect(startMicrophoneRecorder).toHaveBeenCalledTimes(1)
  })

  it('should remove and revoke the recording when deleted', async () => {
    const { revokeObjectURL } = installMicrophone()
    const { result } = await renderRecording()
    act(() => result.current.handleStop())

    act(() => result.current.handleDelete())

    expect(result.current.state).toBe('idle')
    expect(result.current.audioUrl).toBeUndefined()
    expect(result.current.seconds).toBe(0)
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:recording-1')
  })

  it('should replace the previous recording once a new one starts', async () => {
    const { revokeObjectURL } = installMicrophone()
    const { result } = await renderRecording()
    act(() => result.current.handleStop())

    await act(() => result.current.start())

    expect(result.current.state).toBe('recording')
    expect(result.current.audioUrl).toBeUndefined()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:recording-1')
  })

  it.each([
    ['NotAllowedError', 'Microphone access is blocked. Allow it in your browser settings and try again.'],
    ['SecurityError', 'Microphone access is blocked. Allow it in your browser settings and try again.'],
    ['NotFoundError', 'No microphone was found. Connect one and try again.'],
    ['NotSupportedError', 'This browser cannot record audio. Try a different browser.'],
    ['AbortError', 'We could not start recording. Please try again.'],
  ])('should explain a %s in friendly words and stay idle', async (name, message) => {
    jest.mocked(startMicrophoneRecorder).mockRejectedValue(Object.assign(new Error('raw'), { name }))
    const { result } = await renderRecording()

    expect(result.current.errorMessage).toBe(message)
    expect(result.current.state).toBe('idle')
  })

  it('should keep the previous recording when a new one cannot start, then clear the error on delete', async () => {
    installMicrophone()
    const { result } = await renderRecording()
    act(() => result.current.handleStop())
    jest.mocked(startMicrophoneRecorder).mockRejectedValueOnce('not an error object')

    await act(() => result.current.start())

    expect(result.current.audioUrl).toBe('blob:recording-1')
    expect(result.current.errorMessage).toBe('We could not start recording. Please try again.')
    act(() => result.current.handleDelete())
    expect(result.current.errorMessage).toBeUndefined()
  })

  it('should say so when nothing was captured', async () => {
    installMicrophone(new Blob([]))
    const { result } = await renderRecording()

    act(() => result.current.handleStop())

    expect(result.current.state).toBe('idle')
    expect(result.current.errorMessage).toBe('No audio was captured. Please try again.')
  })

  it('should request the microphone only once while the first request is pending', async () => {
    installMicrophone()
    const { result } = renderHook(() => useVoiceRecorder())

    await act(async () => {
      await Promise.all([result.current.start(), result.current.start()])
    })

    expect(startMicrophoneRecorder).toHaveBeenCalledTimes(1)
  })

  it('should release the microphone when unmounted while recording', async () => {
    const { recorder } = installMicrophone()
    const { unmount } = await renderRecording()

    unmount()

    expect(recorder.discard).toHaveBeenCalledTimes(1)
  })

  it('should release a microphone that is granted after unmounting', async () => {
    const { recorder } = installMicrophone()
    const { result, unmount } = renderHook(() => useVoiceRecorder())
    const pendingStart = result.current.start()

    unmount()
    await pendingStart

    expect(recorder.discard).toHaveBeenCalledTimes(1)
  })

  it('should ignore pause, resume and stop when nothing is being recorded', () => {
    const { result } = renderHook(() => useVoiceRecorder())

    act(() => {
      result.current.handlePause()
      result.current.handleResume()
      result.current.handleStop()
    })

    expect(result.current.state).toBe('idle')
  })

  it('should ignore pause and resume while the stopped audio is still on its way', async () => {
    const { recorder } = installMicrophone()
    const { result } = await renderRecording()
    recorder.stop.mockImplementation(() => undefined)
    act(() => result.current.handleStop())

    act(() => {
      result.current.handlePause()
      result.current.handleResume()
    })

    expect(result.current.state).toBe('recording')
    expect(recorder.pause).not.toHaveBeenCalled()
    expect(recorder.resume).not.toHaveBeenCalled()
  })
})
