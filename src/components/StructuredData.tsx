import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@constants/site'

const WEB_APPLICATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript and microphone access',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

// Escaping "<" keeps a string value from closing the script tag early.
const SERIALIZED_SCHEMA = JSON.stringify(WEB_APPLICATION_SCHEMA).replace(/</g, '\\u003c')

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SERIALIZED_SCHEMA }} />
}
