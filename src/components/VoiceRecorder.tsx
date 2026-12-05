'use client'

import { RecorderControls } from '@components/RecorderControls'
import { RecordingPlayer } from '@components/RecordingPlayer'
import { StatusLabel } from '@components/StatusLabel'
import { Waveform } from '@components/Waveform'
import { useMp3Download } from '@hooks/useMp3Download'
import { useVoiceRecorder } from '@hooks/useVoiceRecorder'
import { formatTime } from '@utils/formatTime'

export function VoiceRecorder() {
  const { state, seconds, levels, audioUrl, errorMessage, start, handlePause, handleResume, handleStop, handleDelete } =
    useVoiceRecorder()
  const download = useMp3Download(audioUrl)

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col items-center gap-6 w-full max-w-sm px-6">
        <span className="text-4xl font-mono font-light text-gray-800 tabular-nums">{formatTime(seconds)}</span>
        <Waveform levels={levels} isActive={state === 'recording'} />
        <StatusLabel state={state} />
        <RecorderControls
          state={state}
          onStart={start}
          onPause={handlePause}
          onResume={handleResume}
          onStop={handleStop}
          onRestart={start}
          onDelete={handleDelete}
        />
        {errorMessage && (
          <p role="alert" className="text-sm text-red-600 text-center">
            {errorMessage}
          </p>
        )}
        {state === 'reviewing' && audioUrl && (
          <RecordingPlayer
            audioUrl={audioUrl}
            isDownloading={download.isDownloading}
            errorMessage={download.errorMessage}
            onDownload={download.handleDownload}
          />
        )}
      </div>
    </div>
  )
}
