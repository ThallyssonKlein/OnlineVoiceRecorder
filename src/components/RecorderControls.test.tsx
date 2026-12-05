import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RecorderControls } from '@components/RecorderControls'
import type { RecorderState } from '@hooks/useVoiceRecorder'

function makeHandlers() {
  return {
    onStart: jest.fn(),
    onPause: jest.fn(),
    onResume: jest.fn(),
    onStop: jest.fn(),
    onRestart: jest.fn(),
    onDelete: jest.fn(),
  }
}

function renderControls(state: RecorderState, handlers = makeHandlers()) {
  render(<RecorderControls state={state} {...handlers} />)

  return handlers
}

describe('RecorderControls', () => {
  it('should start recording from the idle state', async () => {
    const user = userEvent.setup()
    const handlers = renderControls('idle')

    await user.click(screen.getByRole('button', { name: 'Record' }))

    expect(handlers.onStart).toHaveBeenCalledTimes(1)
  })

  it('should offer pause and stop while recording', async () => {
    const user = userEvent.setup()
    const handlers = renderControls('recording')

    await user.click(screen.getByRole('button', { name: 'Pause' }))
    await user.click(screen.getByRole('button', { name: 'Stop' }))

    expect(handlers.onPause).toHaveBeenCalledTimes(1)
    expect(handlers.onStop).toHaveBeenCalledTimes(1)
  })

  it('should offer resume and stop while paused', async () => {
    const user = userEvent.setup()
    const handlers = renderControls('paused')

    await user.click(screen.getByRole('button', { name: 'Resume' }))
    await user.click(screen.getByRole('button', { name: 'Stop' }))

    expect(handlers.onResume).toHaveBeenCalledTimes(1)
    expect(handlers.onStop).toHaveBeenCalledTimes(1)
  })

  it('should offer record again and delete while reviewing', async () => {
    const user = userEvent.setup()
    const handlers = renderControls('reviewing')

    await user.click(screen.getByRole('button', { name: 'Record again' }))
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    expect(handlers.onRestart).toHaveBeenCalledTimes(1)
    expect(handlers.onDelete).toHaveBeenCalledTimes(1)
  })

  it('should not turn the focused Stop button into Delete', () => {
    const handlers = makeHandlers()
    const { rerender } = render(<RecorderControls state="recording" {...handlers} />)
    screen.getByRole('button', { name: 'Stop' }).focus()

    rerender(<RecorderControls state="reviewing" {...handlers} />)

    expect(screen.getByRole('button', { name: 'Delete' })).not.toHaveFocus()
  })

  it.each<[RecorderState, RecorderState, string]>([
    ['idle', 'recording', 'Pause'],
    ['reviewing', 'idle', 'Record'],
    ['reviewing', 'recording', 'Pause'],
  ])('should move focus that was lost going from %s to %s onto %s', (from, to, name) => {
    const handlers = makeHandlers()
    const { rerender } = render(<RecorderControls state={from} {...handlers} />)

    rerender(<RecorderControls state={to} {...handlers} />)

    expect(screen.getByRole('button', { name })).toHaveFocus()
  })

  it('should not take focus on the first render or from another control', () => {
    const handlers = makeHandlers()
    const view = (state: RecorderState) => (
      <>
        <button type="button">Elsewhere</button>
        <RecorderControls state={state} {...handlers} />
      </>
    )
    const { rerender } = render(view('idle'))
    expect(document.body).toHaveFocus()
    screen.getByRole('button', { name: 'Elsewhere' }).focus()

    rerender(view('recording'))

    expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus()
  })
})
