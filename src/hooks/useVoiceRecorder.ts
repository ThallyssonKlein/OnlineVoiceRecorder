import { useCallback, useEffect, useRef, useState } from 'react'
import { useAudioLevels } from '@hooks/useAudioLevels'
import { useRecordingTimer } from '@hooks/useRecordingTimer'
import { logger } from '@services/logger'
import { startMicrophoneRecorder } from '@services/microphoneRecorder'
import type { MicrophoneRecorder } from '@services/microphoneRecorder'

const BLOCKED_MESSAGE = 'Microphone access is blocked. Allow it in your browser settings and try again.'
const START_ERROR_MESSAGES: Record<string, string> = {
  NotAllowedError: BLOCKED_MESSAGE,
  SecurityError: BLOCKED_MESSAGE,
  NotFoundError: 'No microphone was found. Connect one and try again.',
  NotSupportedError: 'This browser cannot record audio. Try a different browser.',
}
const START_FAILED_MESSAGE = 'We could not start recording. Please try again.'
const NO_AUDIO_MESSAGE = 'No audio was captured. Please try again.'

export type RecorderState = 'idle' | 'recording' | 'paused' | 'reviewing'

export function useVoiceRecorder() {
  const [state, setState] = useState<RecorderState>('idle')
  const [audioUrl, setAudioUrl] = useState<string | undefined>(undefined)
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined)
  const recorderRef = useRef<MicrophoneRecorder | undefined>(undefined)
  const isStartingRef = useRef(false)
  const isMountedRef = useRef(true)
  const { seconds, resetTimer } = useRecordingTimer(state === 'recording')
  const readLevel = useCallback(() => recorderRef.current?.readLevel() ?? 0, [])
  const levels = useAudioLevels(readLevel, state === 'recording')

  useEffect(() => {
    isMountedRef.current = true

    return () => {
      isMountedRef.current = false
      recorderRef.current?.discard()
    }
  }, [])

  // Revokes the previous recording whenever it is replaced, deleted or unmounted.
  useEffect(() => {
    if (!audioUrl) return

    return () => URL.revokeObjectURL(audioUrl)
  }, [audioUrl])

  const showRecording = (audio: Blob) => {
    recorderRef.current = undefined
    if (!audio.size) {
      setErrorMessage(NO_AUDIO_MESSAGE)
      setState('idle')
      return
    }

    setAudioUrl(URL.createObjectURL(audio))
    setState('reviewing')
  }

  // The previous recording is kept until the new one has actually started.
  const start = async () => {
    if (isStartingRef.current) return

    isStartingRef.current = true
    setErrorMessage(undefined)
    try {
      const recorder = await startMicrophoneRecorder({ onStop: showRecording })
      if (!isMountedRef.current) {
        recorder.discard()
        return
      }
      recorderRef.current = recorder
      setAudioUrl(undefined)
      resetTimer()
      setState('recording')
    } catch (err: unknown) {
      logger.error('[useVoiceRecorder] failed to start recording', err)
      setErrorMessage(toStartErrorMessage(err))
    } finally {
      isStartingRef.current = false
    }
  }

  const handlePause = () => {
    if (!recorderRef.current) return

    recorderRef.current.pause()
    setState('paused')
  }

  const handleResume = () => {
    if (!recorderRef.current) return

    recorderRef.current.resume()
    setState('recording')
  }

  // Forgotten before stopping: the audio arrives later, and pause or resume must not act in between.
  const handleStop = () => {
    const recorder = recorderRef.current
    recorderRef.current = undefined
    recorder?.stop()
  }

  const handleDelete = () => {
    setAudioUrl(undefined)
    setErrorMessage(undefined)
    resetTimer()
    setState('idle')
  }

  return { state, seconds, levels, audioUrl, errorMessage, start, handlePause, handleResume, handleStop, handleDelete }
}

function toStartErrorMessage(err: unknown): string {
  const name = typeof err === 'object' && err !== null && 'name' in err ? String(err.name) : ''

  return START_ERROR_MESSAGES[name] ?? START_FAILED_MESSAGE
}
