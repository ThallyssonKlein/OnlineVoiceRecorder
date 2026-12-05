import type { ReactNode, Ref } from 'react'
import { IconButton } from '@components/IconButton'
import { MicrophoneIcon } from '@components/icons/MicrophoneIcon'
import { PauseIcon } from '@components/icons/PauseIcon'
import { PlayIcon } from '@components/icons/PlayIcon'
import { RepeatIcon } from '@components/icons/RepeatIcon'
import { StopIcon } from '@components/icons/StopIcon'
import { TrashIcon } from '@components/icons/TrashIcon'
import { useRestoredFocus } from '@hooks/useRestoredFocus'
import type { RecorderState } from '@hooks/useVoiceRecorder'

interface RecorderControlsProps {
  state: RecorderState
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onRestart: () => void
  onDelete: () => void
}

export function RecorderControls(props: RecorderControlsProps) {
  const { state, onStart, onPause, onResume, onStop, onRestart, onDelete } = props
  const rowRef = useRestoredFocus(state)

  if (state === 'idle') {
    return (
      <ControlsRow ref={rowRef}>
        <IconButton key="record" onClick={onStart} title="Record" variant="primary">
          <MicrophoneIcon />
        </IconButton>
      </ControlsRow>
    )
  }

  if (state === 'recording' || state === 'paused') {
    return (
      <ControlsRow ref={rowRef}>
        <PauseResumeButton isRecording={state === 'recording'} onPause={onPause} onResume={onResume} />
        <IconButton key="stop" onClick={onStop} title="Stop" variant="primary">
          <StopIcon />
        </IconButton>
      </ControlsRow>
    )
  }

  return (
    <ControlsRow ref={rowRef}>
      <IconButton key="restart" onClick={onRestart} title="Record again">
        <RepeatIcon />
      </IconButton>
      <IconButton key="delete" onClick={onDelete} title="Delete" variant="danger">
        <TrashIcon />
      </IconButton>
    </ControlsRow>
  )
}

function ControlsRow({ children, ref }: { children: ReactNode; ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="flex items-center gap-4 mt-2">
      {children}
    </div>
  )
}

interface PauseResumeButtonProps {
  isRecording: boolean
  onPause: () => void
  onResume: () => void
}

function PauseResumeButton({ isRecording, onPause, onResume }: PauseResumeButtonProps) {
  if (isRecording) {
    return (
      <IconButton onClick={onPause} title="Pause">
        <PauseIcon />
      </IconButton>
    )
  }

  return (
    <IconButton onClick={onResume} title="Resume">
      <PlayIcon />
    </IconButton>
  )
}
