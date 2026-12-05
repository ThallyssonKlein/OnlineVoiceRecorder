import { render, screen } from '@testing-library/react'
import { HowItWorks } from './HowItWorks'

describe('HowItWorks', () => {
  it('should list the three steps to record and download', () => {
    render(<HowItWorks />)

    expect(screen.getByRole('heading', { level: 2, name: 'How it works' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('should state that the audio is not uploaded', () => {
    render(<HowItWorks />)

    expect(screen.getByText(/not uploaded to a server/)).toBeInTheDocument()
  })
})
