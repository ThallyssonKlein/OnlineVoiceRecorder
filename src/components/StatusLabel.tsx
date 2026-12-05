import type { RecorderState } from '@hooks/useVoiceRecorder'

interface StatusLabelProps {
  state: RecorderState
}

const STATUS_TEXT: Record<RecorderState, string> = {
  idle: 'Ready',
  recording: 'Recording…',
  paused: 'Paused',
  reviewing: 'Recording complete',
}

export function StatusLabel({ state }: StatusLabelProps) {
  return <span className="text-sm text-gray-600 uppercase tracking-widest h-4">{STATUS_TEXT[state]}</span>
}
