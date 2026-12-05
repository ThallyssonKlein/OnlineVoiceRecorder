import { render, screen } from '@testing-library/react'
import { PrivacyLink } from '@components/PrivacyLink'

describe('PrivacyLink', () => {
  it('should open the notice in a new tab so an unsaved recording is not lost', () => {
    render(<PrivacyLink />)

    const link = screen.getByRole('link', { name: 'Privacy notice (opens in a new tab)' })

    expect(link).toHaveAttribute('href', '/privacy')
    expect(link).toHaveAttribute('target', '_blank')
  })
})
