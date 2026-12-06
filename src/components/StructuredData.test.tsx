import { render } from '@testing-library/react'
import { StructuredData } from './StructuredData'

function renderSchemas(): unknown[] {
  const { container } = render(<StructuredData />)
  const scripts = [...container.querySelectorAll('script[type="application/ld+json"]')]

  return scripts.map(script => JSON.parse(script.textContent ?? ''))
}

describe('StructuredData', () => {
  it('should describe the site as a free web application without invented ratings', () => {
    const [application] = renderSchemas()

    expect(application).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Online Voice Recorder',
      url: 'https://online-voice-recorder.app/',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0' },
    })
    expect(application).not.toHaveProperty('aggregateRating')
  })

  it('should name the website and give its domain as the alternate name', () => {
    const [, website] = renderSchemas()

    expect(website).toEqual({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Online Voice Recorder',
      alternateName: 'online-voice-recorder.app',
      url: 'https://online-voice-recorder.app/',
    })
  })

  it('should identify the organization behind the site by name, address and logo only', () => {
    const [, , organization] = renderSchemas()

    expect(organization).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Online Voice Recorder',
      url: 'https://online-voice-recorder.app/',
      logo: 'https://online-voice-recorder.app/apple-icon.png',
    })
  })
})
