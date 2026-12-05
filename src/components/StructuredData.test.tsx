import { render } from '@testing-library/react'
import { StructuredData } from './StructuredData'

describe('StructuredData', () => {
  it('should describe the site as a free web application without invented ratings', () => {
    const { container } = render(<StructuredData />)

    const script = container.querySelector('script[type="application/ld+json"]')
    const data: unknown = JSON.parse(script?.textContent ?? '')

    expect(data).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Online Voice Recorder',
      url: 'https://online-voice-recorder.app/',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0' },
    })
    expect(data).not.toHaveProperty('aggregateRating')
  })
})
