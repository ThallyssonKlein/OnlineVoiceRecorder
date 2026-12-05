import { render, screen } from '@testing-library/react'
import { PageIntro } from './PageIntro'

describe('PageIntro', () => {
  it('should name the tool in the main heading and say what it does', () => {
    render(<PageIntro />)

    expect(screen.getByRole('heading', { level: 1, name: 'Online Voice Recorder' })).toBeInTheDocument()
    expect(screen.getByText(/download it as an MP3/)).toBeInTheDocument()
  })
})
