import { render, screen } from '@testing-library/react'
import { StatusLabel } from '@components/StatusLabel'
import type { RecorderState } from '@hooks/useVoiceRecorder'

const EXPECTED_LABELS: Record<RecorderState, string> = {
  idle: 'Ready',
  recording: 'Recording…',
  paused: 'Paused',
  reviewing: 'Recording complete',
}

describe('StatusLabel', () => {
  it.each(Object.entries(EXPECTED_LABELS))('should show the label for the %s state', (state, label) => {
    render(<StatusLabel state={state as RecorderState} />)

    expect(screen.getByText(label)).toBeInTheDocument()
  })
})
