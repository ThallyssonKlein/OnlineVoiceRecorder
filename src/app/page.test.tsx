import { render, screen } from '@testing-library/react'
import Home, { metadata } from './page'

jest.mock('@components/VoiceRecorder', () => ({ VoiceRecorder: () => <div data-testid="voice-recorder" /> }))

describe('Home', () => {
  it('should compose the heading, the recorder and the usage steps inside the main landmark', () => {
    render(<Home />)

    const main = screen.getByRole('main')

    expect(main).toContainElement(screen.getByRole('heading', { level: 1, name: 'Online Voice Recorder' }))
    expect(main).toContainElement(screen.getByTestId('voice-recorder'))
    expect(main).toContainElement(screen.getByRole('heading', { level: 2, name: 'How it works' }))
  })

  it('should declare the home page as canonical and describe it for link previews', () => {
    expect(metadata.alternates?.canonical).toBe('/')
    expect(metadata.openGraph).toMatchObject({ type: 'website', url: '/', siteName: 'Online Voice Recorder' })
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' })
  })
})
