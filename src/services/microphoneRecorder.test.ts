import { startMicrophoneRecorder } from '@services/microphoneRecorder'

type FakeRecorderState = 'inactive' | 'recording' | 'paused'

class FakeMediaRecorder {
  static instances: FakeMediaRecorder[] = []
  state: FakeRecorderState = 'inactive'
  mimeType = 'audio/mp4'
  ondataavailable: ((event: { data: Blob }) => void) | null = null
  onstop: (() => void) | null = null

  constructor() {
    FakeMediaRecorder.instances.push(this)
  }

  start() {
    this.state = 'recording'
  }

  pause() {
    this.state = 'paused'
  }

  resume() {
    this.state = 'recording'
  }

  stop() {
    this.state = 'inactive'
    this.ondataavailable?.({ data: new Blob(['audio']) })
    this.ondataavailable?.({ data: new Blob([]) })
    this.onstop?.()
  }
}

function installBrowserAudio(volume = 0) {
  const track = { stop: jest.fn() }
  const getUserMedia = jest.fn().mockResolvedValue({ getTracks: () => [track] })
  const close = jest.fn().mockResolvedValue(undefined)
  const analyser = {
    fftSize: 0,
    smoothingTimeConstant: 0,
    frequencyBinCount: 4,
    getByteFrequencyData: (samples: Uint8Array) => samples.fill(volume),
  }
  const audioContext = { createAnalyser: () => analyser, createMediaStreamSource: () => ({ connect: jest.fn() }), close }
  FakeMediaRecorder.instances = []
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia } })
  Object.assign(globalThis, { MediaRecorder: FakeMediaRecorder, AudioContext: jest.fn(() => audioContext) })

  return { track, getUserMedia, close }
}

describe('startMicrophoneRecorder', () => {
  it('should keep one stream and one recorder across pause and resume', async () => {
    const { getUserMedia } = installBrowserAudio()
    const recorder = await startMicrophoneRecorder({ onStop: jest.fn() })

    recorder.pause()
    expect(FakeMediaRecorder.instances[0].state).toBe('paused')
    recorder.resume()

    expect(FakeMediaRecorder.instances[0].state).toBe('recording')
    expect(FakeMediaRecorder.instances).toHaveLength(1)
    expect(getUserMedia).toHaveBeenCalledTimes(1)
  })

  it('should release the microphone and report the audio in the recorder format when stopped', async () => {
    const { track, close } = installBrowserAudio()
    const onStop = jest.fn()
    const recorder = await startMicrophoneRecorder({ onStop })

    recorder.stop()
    recorder.stop()

    expect(track.stop).toHaveBeenCalledTimes(1)
    expect(close).toHaveBeenCalledTimes(1)
    expect(onStop).toHaveBeenCalledTimes(1)
    expect(onStop.mock.calls[0][0]).toMatchObject({ type: 'audio/mp4', size: 5 })
  })

  it('should release the microphone without reporting audio when discarded', async () => {
    const { track } = installBrowserAudio()
    const onStop = jest.fn()
    const recorder = await startMicrophoneRecorder({ onStop })

    recorder.discard()

    expect(track.stop).toHaveBeenCalledTimes(1)
    expect(onStop).not.toHaveBeenCalled()
  })

  it('should ignore pause, resume and discard after the recording stopped', async () => {
    const { track } = installBrowserAudio()
    const recorder = await startMicrophoneRecorder({ onStop: jest.fn() })

    recorder.stop()
    recorder.pause()
    recorder.resume()
    recorder.discard()

    expect(FakeMediaRecorder.instances[0].state).toBe('inactive')
    expect(track.stop).toHaveBeenCalledTimes(1)
  })

  it.each([
    [0, 0.05],
    [51, 0.7],
    [255, 1],
  ])('should turn an average volume of %d into a level of %d', async (volume, level) => {
    installBrowserAudio(volume)
    const recorder = await startMicrophoneRecorder({ onStop: jest.fn() })

    expect(recorder.readLevel()).toBeCloseTo(level)
  })

  it('should reject as unsupported when the browser cannot record', async () => {
    installBrowserAudio()
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: undefined })

    await expect(startMicrophoneRecorder({ onStop: jest.fn() })).rejects.toMatchObject({ name: 'NotSupportedError' })
  })

  it('should release the microphone when the recorder cannot be created', async () => {
    const { track } = installBrowserAudio()
    Object.assign(globalThis, {
      MediaRecorder: jest.fn(() => {
        throw new Error('no codec')
      }),
    })

    await expect(startMicrophoneRecorder({ onStop: jest.fn() })).rejects.toThrow('no codec')
    expect(track.stop).toHaveBeenCalledTimes(1)
  })
})
