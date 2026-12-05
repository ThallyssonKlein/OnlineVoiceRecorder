import { render, screen, within } from '@testing-library/react'
import PrivacyPage from './page'

describe('PrivacyPage', () => {
  it.each([
    ['Online Voice Recorder privacy notice', /2 months/, /14 months/],
    ['Aviso de privacidade do Online Voice Recorder', /2 meses/, /14 meses/],
  ])('should identify the controller, contact and retention in "%s"', (title, eventRetention, userRetention) => {
    render(<PrivacyPage />)

    const notice = within(screen.getByRole('article', { name: title }))

    expect(notice.getByText(/Thallysson Klein Flor/)).toBeInTheDocument()
    const [contactLink] = notice.getAllByRole('link', { name: 'thallyssonklein@gmail.com' })
    expect(contactLink).toHaveAttribute('href', 'mailto:thallyssonklein@gmail.com')
    expect(notice.getByText(eventRetention)).toBeInTheDocument()
    expect(notice.getByText(userRetention)).toBeInTheDocument()
  })

  it('should link to each language and back to the recorder', () => {
    render(<PrivacyPage />)

    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('href', '#english')
    expect(screen.getByRole('link', { name: 'Português' })).toHaveAttribute('href', '#portugues')
    expect(screen.getByRole('link', { name: 'Back to the recorder' })).toHaveAttribute('href', '/')
  })
})
