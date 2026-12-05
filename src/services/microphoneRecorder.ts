const ANALYSER_FFT_SIZE = 512
const ANALYSER_SMOOTHING = 0.6
const MAX_FREQUENCY_VALUE = 255
const LEVEL_GAIN = 3.5
const MIN_LEVEL = 0.05

export interface MicrophoneRecorder {
  pause: () => void
  resume: () => void
  stop: () => void
  discard: () => void
  readLevel: () => number
}

interface MicrophoneRecorderParams {
  onStop: (audio: Blob) => void
}

export async function startMicrophoneRecorder({ onStop }: MicrophoneRecorderParams): Promise<MicrophoneRecorder> {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    throw new DOMException('[startMicrophoneRecorder] this browser cannot record audio', 'NotSupportedError')
  }

  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  try {
    return recordStream(stream, onStop)
  } catch (err: unknown) {
    releaseStream(stream)
    throw err
  }
}

// A single recorder lives through every pause: separate recordings cannot be joined into one playable file.
function recordStream(stream: MediaStream, onStop: (audio: Blob) => void): MicrophoneRecorder {
  const recorder = new MediaRecorder(stream)
  const meter = createLevelMeter(stream)
  const chunks: Blob[] = []
  const release = () => {
    releaseStream(stream)
    meter.close()
  }

  recorder.ondataavailable = event => {
    if (event.data.size > 0) chunks.push(event.data)
  }
  // Also runs when the browser ends the recording itself, for example when the microphone is unplugged.
  recorder.onstop = () => {
    release()
    onStop(new Blob(chunks, { type: recorder.mimeType }))
  }
  recorder.start()

  return {
    pause: () => {
      if (recorder.state === 'recording') recorder.pause()
    },
    resume: () => {
      if (recorder.state === 'paused') recorder.resume()
    },
    stop: () => {
      if (recorder.state !== 'inactive') recorder.stop()
    },
    discard: () => {
      if (recorder.state === 'inactive') return

      recorder.onstop = null
      recorder.stop()
      release()
    },
    readLevel: meter.read,
  }
}

function createLevelMeter(stream: MediaStream) {
  const audioContext = new AudioContext()
  const analyser = audioContext.createAnalyser()
  analyser.fftSize = ANALYSER_FFT_SIZE
  analyser.smoothingTimeConstant = ANALYSER_SMOOTHING
  audioContext.createMediaStreamSource(stream).connect(analyser)
  const samples = new Uint8Array(analyser.frequencyBinCount)

  return {
    read: () => {
      analyser.getByteFrequencyData(samples)
      const average = samples.reduce((sum, sample) => sum + sample, 0) / samples.length

      return Math.min(1, Math.max(MIN_LEVEL, (average / MAX_FREQUENCY_VALUE) * LEVEL_GAIN))
    },
    close: () => {
      void audioContext.close()
    },
  }
}

function releaseStream(stream: MediaStream): void {
  stream.getTracks().forEach(track => track.stop())
}
