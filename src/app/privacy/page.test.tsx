import { render, screen, within } from '@testing-library/react'
import PrivacyPage, { metadata } from './page'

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

  it('should declare its own canonical URL and description for search results and link previews', () => {
    const description = metadata.description

    expect(description).toMatch(/^Privacy notice/)
    expect(metadata.alternates?.canonical).toBe('/privacy')
    expect(metadata.openGraph).toMatchObject({
      type: 'website',
      url: '/privacy',
      description,
      images: [expect.objectContaining({ url: '/opengraph-image.png' })],
    })
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', description })
  })

  it('should link to each language and back to the recorder', () => {
    render(<PrivacyPage />)

    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('href', '#english')
    expect(screen.getByRole('link', { name: 'Português' })).toHaveAttribute('href', '#portugues')
    expect(screen.getByRole('link', { name: 'Back to the recorder' })).toHaveAttribute('href', '/')
  })
})
