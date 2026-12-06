import { render, screen } from '@testing-library/react'
import NotFound, { metadata } from './not-found'

describe('NotFound', () => {
  it('should explain that the page does not exist and link back to the recorder', () => {
    render(<NotFound />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to the recorder' })).toHaveAttribute('href', '/')
  })

  it('should have its own title and claim no canonical URL', () => {
    expect(metadata.title).toBe('Page not found | Online Voice Recorder')
    expect(metadata.alternates).toBeUndefined()
  })
})
